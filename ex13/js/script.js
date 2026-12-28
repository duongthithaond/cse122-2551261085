const dongHo = document.getElementById("dong-ho");
const loiChao = document.getElementById("loi-chao");

const gioChuc = document.getElementById("gio-chuc");
const gioDonVi = document.getElementById("gio-don-vi");

const phutChuc = document.getElementById("phut-chuc");
const phutDonVi = document.getElementById("phut-don-vi");

const giayChuc = document.getElementById("giay-chuc");
const giayDonVi = document.getElementById("giay-don-vi");

function doiAnh(phanTu, chuSo) {
    const tenAnh = `0${chuSo}.gif`;

    if (phanTu.dataset.anh !== tenAnh) {
        phanTu.src = `images/${tenAnh}`;
        phanTu.dataset.anh = tenAnh;
    }
}

function hienThiHaiChuSo(giaTri, anhChuc, anhDonVi) {
    const hangChuc = Math.floor(giaTri / 10);
    const hangDonVi = giaTri % 10;

    doiAnh(anhChuc, hangChuc);
    doiAnh(anhDonVi, hangDonVi);
}

function capNhat() {
    const hienTai = new Date();

    const gio = hienTai.getHours();
    const phut = hienTai.getMinutes();
    const giay = hienTai.getSeconds();

    hienThiHaiChuSo(gio, gioChuc, gioDonVi);
    hienThiHaiChuSo(phut, phutChuc, phutDonVi);
    hienThiHaiChuSo(giay, giayChuc, giayDonVi);

    const thoiGian = [gio, phut, giay]
        .map(function (so) {
            return String(so).padStart(2, "0");
        })
        .join(":");

    dongHo.setAttribute("aria-label", `Thời gian hiện tại: ${thoiGian}`);

    let cauChao;

    if (gio < 12) {
        cauChao = "Chào buổi sáng";
    } else if (gio < 18) {
        cauChao = "Chào buổi chiều";
    } else {
        cauChao = "Chào buổi tối";
    }

    if (loiChao.textContent !== cauChao) {
        loiChao.textContent = cauChao;
    }
}

capNhat();
setInterval(capNhat, 1000);