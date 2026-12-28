const form = document.getElementById("form-lich");

const ngayInput = document.getElementById("ngay");
const thangInput = document.getElementById("thang");
const namInput = document.getElementById("nam");

const lichNam = document.getElementById("lich-nam");
const lichThang = document.getElementById("lich-thang");
const lichNgay = document.getElementById("lich-ngay");
const lichThu = document.getElementById("lich-thu");

const loiChao = document.getElementById("loi-chao");
const thongBaoLoi = document.getElementById("thong-bao-loi");

const dinhDangThu = new Intl.DateTimeFormat("vi-VN", {
    weekday: "long"
});

function capNhatLoiChao() {
    const gio = new Date().getHours();

    if (gio < 12) {
        loiChao.textContent = "Chào buổi sáng!";
    } else if (gio < 18) {
        loiChao.textContent = "Chào buổi chiều!";
    } else {
        loiChao.textContent = "Chào buổi tối!";
    }
}

function taoNgayHopLe(ngay, thang, nam) {
    if (
        !Number.isInteger(ngay) ||
        !Number.isInteger(thang) ||
        !Number.isInteger(nam) ||
        ngay < 1 ||
        ngay > 31 ||
        thang < 1 ||
        thang > 12 ||
        nam < 1 ||
        nam > 9999
    ) {
        return null;
    }

    const ngayMoi = new Date(2000, 0, 1, 12);
    ngayMoi.setFullYear(nam, thang - 1, ngay);

    if (
        ngayMoi.getFullYear() !== nam ||
        ngayMoi.getMonth() !== thang - 1 ||
        ngayMoi.getDate() !== ngay
    ) {
        return null;
    }

    return ngayMoi;
}

function hienThiLich(ngay) {
    lichNam.textContent = ngay.getFullYear();
    lichThang.textContent = `Tháng ${ngay.getMonth() + 1}`;
    lichNgay.textContent = ngay.getDate();
    lichThu.textContent = dinhDangThu.format(ngay);

    capNhatLoiChao();
}

form.addEventListener("submit", function (event) {
    event.preventDefault();

    thongBaoLoi.hidden = true;
    thongBaoLoi.textContent = "";

    const ngay = ngayInput.valueAsNumber;
    const thang = thangInput.valueAsNumber;
    const nam = namInput.valueAsNumber;

    const ngayMoi = taoNgayHopLe(ngay, thang, nam);

    if (!ngayMoi) {
        thongBaoLoi.textContent =
            "Ngày không hợp lệ. Vui lòng kiểm tra lại ngày, tháng và năm.";
        thongBaoLoi.hidden = false;
        ngayInput.focus();
        return;
    }

    hienThiLich(ngayMoi);
});

form.addEventListener("input", function () {
    thongBaoLoi.hidden = true;
    thongBaoLoi.textContent = "";
});

const homNay = new Date();

ngayInput.value = homNay.getDate();
thangInput.value = homNay.getMonth() + 1;
namInput.value = homNay.getFullYear();

hienThiLich(homNay);

setInterval(capNhatLoiChao, 60000);