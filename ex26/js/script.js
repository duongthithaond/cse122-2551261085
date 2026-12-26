const form = document.getElementById("frmClb");
const ketQua = document.getElementById("ketQua");

const hoTenInput = document.getElementById("hoten");
const maSVInput = document.getElementById("masv");

function kiemTraKhoangTrang(input) {
    if (input.value !== "" && input.value.trim() === "") {
        input.setCustomValidity("Vui lòng không chỉ nhập khoảng trắng.");
    } else {
        input.setCustomValidity("");
    }
}

[hoTenInput, maSVInput].forEach(function (input) {
    input.addEventListener("input", function () {
        kiemTraKhoangTrang(input);
    });
});

form.addEventListener("submit", function (event) {
    event.preventDefault();

    kiemTraKhoangTrang(hoTenInput);
    kiemTraKhoangTrang(maSVInput);

    if (!form.checkValidity()) {
        form.reportValidity();
        return;
    }

    const hoTen = hoTenInput.value.trim();
    const maSV = maSVInput.value.trim();
    const lop = document.getElementById("lop").value;
    const kyNang = form.querySelector('input[name="kn"]:checked').value;

    ketQua.textContent =
        `Đăng ký thành công: ${hoTen} (${maSV} - ${lop}) | Kỹ năng: ${kyNang}.`;

    ketQua.classList.remove("d-none");
});

form.addEventListener("reset", function () {
    ketQua.classList.add("d-none");
    ketQua.textContent = "";

    hoTenInput.setCustomValidity("");
    maSVInput.setCustomValidity("");
});