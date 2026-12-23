// Header/navbar và footer dùng chung: nạp từ src/components/, sửa một chỗ mọi trang cập nhật.
const rootPath = location.pathname.includes("/src/pages/") ? "../../" : "";

// Nạp một component dùng chung vào chỗ giữ sẵn trong trang.
async function includeComponent(name) {
  const slot = document.querySelector(`[data-include="${name}"]`);
  if (!slot) return;
  const response = await fetch(rootPath + "src/components/" + name + ".html");
  const html = (await response.text()).replaceAll("{{root}}", rootPath);
  slot.outerHTML = html;
}

// Đánh dấu mục navbar của trang hiện tại.
function markActiveNav() {
  const page = location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".nav-link").forEach((link) => {
    if (link.getAttribute("href")?.endsWith(page)) {
      link.classList.add("is-active");
      link.setAttribute("aria-current", "page");
    }
  });
}

// Dropdown Các loài hoa: chỉ ảnh tròn và tên loài.
async function loadSpeciesDropdown() {
  const dropdown = document.querySelector(".species-dropdown");
  if (!dropdown) return;
  const species = await (await fetch(rootPath + "src/data/species.json")).json();
  dropdown.innerHTML = species.map((item) => `
    <a href="${rootPath}src/pages/species-detail.html?species=${item.id}" role="menuitem">
      <img src="${rootPath}${item.image}" alt="">
      <span>${item.name}</span>
    </a>`).join("");
}

// Mở/đóng dropdown và menu màn hình nhỏ sau khi header đã nạp xong.
function bindNavbar() {
  const dropdownWrap = document.querySelector(".nav-dropdown");
  const dropdownButton = document.querySelector(".nav-dropdown-button");
  const setDropdown = (open) => {
    dropdownWrap?.classList.toggle("is-open", open);
    dropdownButton?.setAttribute("aria-expanded", String(open));
  };
  dropdownButton?.addEventListener("click", () => setDropdown(!dropdownWrap.classList.contains("is-open")));
  document.addEventListener("click", (event) => {
    if (!dropdownWrap?.contains(event.target)) setDropdown(false);
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") setDropdown(false);
  });
  const navToggle = document.querySelector(".nav-toggle");
  const navMenu = document.querySelector(".nav-menu");
  navToggle?.addEventListener("click", () => {
    const open = navMenu.classList.toggle("is-open");
    navToggle.setAttribute("aria-expanded", String(open));
    navToggle.setAttribute("aria-label", open ? "Đóng menu" : "Mở menu");
  });
}

(async () => {
  await Promise.all([includeComponent("header"), includeComponent("footer")]);
  markActiveNav();
  bindNavbar();
  loadSpeciesDropdown();
})();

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
