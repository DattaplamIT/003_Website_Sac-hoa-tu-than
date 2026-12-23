// Thanh điều hướng dùng chung: dropdown Các loài hoa và menu màn hình nhỏ.
const rootPath = location.pathname.includes("/src/pages/") ? "../../" : "";
fetch(rootPath + "src/data/species.json")
  .then((response) => response.json())
  .then((species) => {
    const dropdown = document.querySelector(".species-dropdown");
    if (!dropdown) return;
    dropdown.innerHTML = species.map((item) => `
      <a href="${rootPath}src/pages/species-detail.html?species=${item.id}" role="menuitem">
        <img src="${rootPath}${item.image}" alt="">
        <span>${item.name}</span>
      </a>`).join("");
  });

// Mở và đóng dropdown Các loài hoa.
const dropdownWrap = document.querySelector(".nav-dropdown");
const dropdownButton = document.querySelector(".nav-dropdown-button");
function setDropdown(open) {
  dropdownWrap?.classList.toggle("is-open", open);
  dropdownButton?.setAttribute("aria-expanded", String(open));
}
dropdownButton?.addEventListener("click", () => setDropdown(!dropdownWrap.classList.contains("is-open")));
document.addEventListener("click", (event) => {
  if (!dropdownWrap?.contains(event.target)) setDropdown(false);
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") setDropdown(false);
});

// Menu dành cho màn hình nhỏ.
const navToggle = document.querySelector(".nav-toggle");
const navMenu = document.querySelector(".nav-menu");
navToggle?.addEventListener("click", () => {
  const open = navMenu.classList.toggle("is-open");
  navToggle.setAttribute("aria-expanded", String(open));
  navToggle.setAttribute("aria-label", open ? "Đóng menu" : "Mở menu");
});

// Nút Quay lại dùng chung cho mọi trang: quay về trang trước và load lại trang đó,
// không khôi phục nguyên trạng từ bộ nhớ đệm như nút Back của trình duyệt.
// Kiểm tra cả khi trang được khôi phục từ bộ nhớ đệm quay lui (bfcache),
// vì lúc đó script không chạy lại từ đầu mà chỉ phát sự kiện pageshow.
function reloadIfReturnedByBackButton() {
  if (sessionStorage.getItem("reloadAfterBack") === "1") {
    sessionStorage.removeItem("reloadAfterBack");
    location.reload();
  }
}
reloadIfReturnedByBackButton();
window.addEventListener("pageshow", reloadIfReturnedByBackButton);
document.querySelectorAll(".back-button").forEach((button) => {
  button.addEventListener("click", () => {
    if (history.length > 1) {
      sessionStorage.setItem("reloadAfterBack", "1");
      history.back();
    } else {
      location.href = rootPath + "index.html";
    }
  });
});
