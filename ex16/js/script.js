const formViec = document.getElementById("form-viec");
const inputViec = document.getElementById("input-viec");
const danhSachViec = document.getElementById("danh-sach-viec");
const chanTrang = document.getElementById("chan-trang");

let danhSach = [
  { id: 1, ten: "Đọc chương HTML5 cơ bản", done: true },
  { id: 2, ten: "Làm bài tập CSS Grid", done: false },
  { id: 3, ten: "Quay video OBS nộp bài", done: false }
];

function capNhatThongKe() {
  const conLai = danhSach.filter((item) => !item.done).length;
  chanTrang.textContent = `Còn ${conLai} việc chưa hoàn thành`;
}

function renderDanhSach() {
  danhSachViec.innerHTML = "";
  const fragment = document.createDocumentFragment();

  danhSach.forEach((item) => {
    const li = document.createElement("li");
    li.dataset.id = String(item.id);
    if (item.done) {
      li.classList.add("done");
    }

    const oKiem = document.createElement("span");
    oKiem.className = "o-kiem";
    oKiem.setAttribute("aria-hidden", "true");

    const tenViec = document.createElement("span");
    tenViec.className = "ten-viec";
    tenViec.textContent = item.ten;

    const nutXoa = document.createElement("button");
    nutXoa.type = "button";
    nutXoa.className = "nut-xoa";
    nutXoa.textContent = "Xoá";

    li.appendChild(oKiem);
    li.appendChild(tenViec);
    li.appendChild(nutXoa);
    fragment.appendChild(li);
  });

  danhSachViec.appendChild(fragment);
  capNhatThongKe();
}

formViec.addEventListener("submit", (event) => {
  event.preventDefault();
  const tenMoi = inputViec.value.trim();
  if (!tenMoi) return;

  danhSach.push({
    id: Date.now(),
    ten: tenMoi,
    done: false
  });

  inputViec.value = "";
  inputViec.focus();
  renderDanhSach();
});

danhSachViec.addEventListener("click", (event) => {
  const li = event.target.closest("li");
  if (!li) return;

  const id = Number(li.dataset.id);

  if (event.target.closest(".nut-xoa")) {
    danhSach = danhSach.filter((item) => item.id !== id);
    renderDanhSach();
    return;
  }

  danhSach = danhSach.map((item) =>
    item.id === id ? { ...item, done: !item.done } : item
  );
  renderDanhSach();
});

renderDanhSach();
