const phepTinhEl = document.getElementById("phep-tinh");
const ketQuaEl = document.getElementById("ket-qua");
const luoiPhimEl = document.getElementById("luoi-phim");

let bieuThuc = "";

function capNhatManHinh(ketQuaText = "0") {
  phepTinhEl.textContent = bieuThuc || "0";
  ketQuaEl.textContent = ketQuaText;
}

function tinhBieuThuc(rawExpr) {
  const expr = rawExpr
    .replace(/\s+/g, "")
    .replace(/(\d+(?:\.\d+)?|\))%/g, "($1/100)");

  if (!/^[0-9+\-*/().]+$/.test(expr)) {
    throw new Error("Biểu thức không hợp lệ");
  }

  let index = 0;

  function parseExpression() {
    let value = parseTerm();
    while (index < expr.length && (expr[index] === "+" || expr[index] === "-")) {
      const op = expr[index++];
      const right = parseTerm();
      value = op === "+" ? value + right : value - right;
    }
    return value;
  }

  function parseTerm() {
    let value = parseFactor();
    while (index < expr.length && (expr[index] === "*" || expr[index] === "/")) {
      const op = expr[index++];
      const right = parseFactor();
      if (op === "/" && right === 0) {
        throw new Error("Không thể chia cho 0");
      }
      value = op === "*" ? value * right : value / right;
    }
    return value;
  }

  function parseFactor() {
    if (expr[index] === "+") {
      index++;
      return parseFactor();
    }
    if (expr[index] === "-") {
      index++;
      return -parseFactor();
    }
    if (expr[index] === "(") {
      index++;
      const value = parseExpression();
      if (expr[index] !== ")") {
        throw new Error("Thiếu dấu ngoặc )");
      }
      index++;
      return value;
    }

    const start = index;
    while (index < expr.length && /[0-9.]/.test(expr[index])) {
      index++;
    }
    const numStr = expr.slice(start, index);
    if (!numStr || numStr === "." || (numStr.match(/\./g) || []).length > 1) {
      throw new Error("Số không hợp lệ");
    }
    return Number(numStr);
  }

  const result = parseExpression();
  if (index !== expr.length || !Number.isFinite(result)) {
    throw new Error("Biểu thức không hợp lệ");
  }
  return Number(result.toFixed(10));
}

function xuLyNut(target) {
  const action = target.dataset.action;
  const value = target.dataset.value;

  if (action === "clear") {
    bieuThuc = "";
    capNhatManHinh("0");
    return;
  }

  if (action === "backspace") {
    bieuThuc = bieuThuc.slice(0, -1);
    capNhatManHinh("0");
    return;
  }

  if (action === "sign") {
    if (!bieuThuc) return;
    bieuThuc = bieuThuc.startsWith("-") ? bieuThuc.slice(1) : `-${bieuThuc}`;
    capNhatManHinh(ketQuaEl.textContent);
    return;
  }

  if (action === "calculate") {
    if (!bieuThuc) return;
    try {
      const kq = tinhBieuThuc(bieuThuc);
      capNhatManHinh(String(kq));
      bieuThuc = String(kq);
    } catch (err) {
      capNhatManHinh("Lỗi");
    }
    return;
  }

  if (value) {
    bieuThuc += value;
    capNhatManHinh(ketQuaEl.textContent);
  }
}

luoiPhimEl.addEventListener("click", (event) => {
  const button = event.target.closest("button.nut");
  if (!button) return;
  xuLyNut(button);
});

document.addEventListener("keydown", (event) => {
  const key = event.key;
  if (/^[0-9+\-*/().%]$/.test(key)) {
    bieuThuc += key;
    capNhatManHinh(ketQuaEl.textContent);
  } else if (key === "Enter" || key === "=") {
    event.preventDefault();
    xuLyNut({ dataset: { action: "calculate" } });
  } else if (key === "Backspace") {
    xuLyNut({ dataset: { action: "backspace" } });
  } else if (key === "Escape" || key.toLowerCase() === "c") {
    xuLyNut({ dataset: { action: "clear" } });
  }
});
