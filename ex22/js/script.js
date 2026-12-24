const nutDoiCheDo = document.getElementById("nut-doi-che-do");
const trangThai = document.getElementById("trang-thai");

nutDoiCheDo.addEventListener("click", function () {
    const dangToi = document.body.classList.toggle("toi");

    nutDoiCheDo.setAttribute("aria-checked", String(dangToi));

    if (dangToi) {
        trangThai.textContent = "Đây là giao diện ở chế độ Tối (Dark).";
    } else {
        trangThai.textContent = "Đây là giao diện ở chế độ Sáng (Light).";
    }
});