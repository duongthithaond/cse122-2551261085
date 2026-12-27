const form = document.getElementById("form-dang-ky");
const hoTenInput = document.getElementById("ho-ten");
const emailInput = document.getElementById("email");
const matKhauInput = document.getElementById("mat-khau");
const xacNhanInput = document.getElementById("xac-nhan-mat-khau");
const tbTong = document.getElementById("tb-tong");

const tbMap = {
  "ho-ten": document.getElementById("tb-ho-ten"),
  "email": document.getElementById("tb-email"),
  "mat-khau": document.getElementById("tb-mat-khau"),
  "xac-nhan-mat-khau": document.getElementById("tb-xac-nhan-mat-khau")
};

function datTrangThai(input, hopLe, thongDiep) {
  const tb = tbMap[input.id];
  input.classList.remove("loi", "ok");
  tb.classList.remove("loi", "ok");

  if (hopLe) {
    input.classList.add("ok");
    tb.classList.add("ok");
    tb.textContent = "✓ Hợp lệ";
  } else {
    input.classList.add("loi");
    tb.classList.add("loi");
    tb.textContent = `✗ ${thongDiep}`;
  }
}

function kiemTraHoTen() {
  const value = hoTenInput.value.trim();
  if (value.length < 2) {
    datTrangThai(hoTenInput, false, "Họ và tên phải có ít nhất 2 ký tự");
    return false;
  }
  datTrangThai(hoTenInput, true, "");
  return true;
}

function kiemTraEmail() {
  const value = emailInput.value.trim();
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  if (!value) {
    datTrangThai(emailInput, false, "Email không được để trống");
    return false;
  }
  if (!emailRegex.test(value)) {
    datTrangThai(emailInput, false, "Email không hợp lệ (ví dụ: an.nv@tlu.edu.vn)");
    return false;
  }
  datTrangThai(emailInput, true, "");
  return true;
}

function kiemTraMatKhau() {
  const value = matKhauInput.value;
  if (value.length < 6) {
    datTrangThai(matKhauInput, false, "Mật khẩu phải có ít nhất 6 ký tự");
    return false;
  }
  datTrangThai(matKhauInput, true, "");
  return true;
}

function kiemTraXacNhanMatKhau() {
  const value = xacNhanInput.value;
  if (!value) {
    datTrangThai(xacNhanInput, false, "Vui lòng xác nhận mật khẩu");
    return false;
  }
  if (value !== matKhauInput.value) {
    datTrangThai(xacNhanInput, false, "Mật khẩu xác nhận không khớp");
    return false;
  }
  datTrangThai(xacNhanInput, true, "");
  return true;
}

hoTenInput.addEventListener("input", kiemTraHoTen);
emailInput.addEventListener("input", kiemTraEmail);
matKhauInput.addEventListener("input", () => {
  kiemTraMatKhau();
  if (xacNhanInput.value.length > 0) {
    kiemTraXacNhanMatKhau();
  }
});
xacNhanInput.addEventListener("input", kiemTraXacNhanMatKhau);

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const hopLe =
    kiemTraHoTen() &
    kiemTraEmail() &
    kiemTraMatKhau() &
    kiemTraXacNhanMatKhau();

  if (hopLe) {
    tbTong.textContent = "Đăng ký thành công! Dữ liệu đã hợp lệ.";
  } else {
    tbTong.textContent = "";
  }
});
