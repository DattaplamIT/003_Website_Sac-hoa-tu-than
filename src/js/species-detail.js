// Trang chi tiết loài hoa: đọc loài từ địa chỉ trang rồi điền nội dung từ dữ liệu local.
const detailRootPath = "../../";
const speciesId = new URLSearchParams(location.search).get("species") || "lily-of-the-valley";
fetch(detailRootPath + "src/data/species-detail.json")
  .then((response) => response.json())
  .then((details) => {
    const item = details.find((entry) => entry.id === speciesId) || details[0];
    document.title = item.name + " — Sắc Hoa Tử Thần";
    document.querySelector("#species-name").textContent = item.name;
    document.querySelector("#species-latin").textContent = item.latinName;
    document.querySelector("#species-tagline").textContent = item.tagline;
    document.querySelector("#species-hero-image").src = detailRootPath + item.heroImage;
    document.querySelector("#species-intro-image").src = detailRootPath + item.introImage;
    document.querySelector("#species-classification").textContent = item.classification;
    document.querySelector("#species-biology").textContent = item.biology;
    document.querySelector("#species-toxicity").textContent = item.toxicityBrief;
    document.querySelector("#species-culture").textContent = item.culture;
    document.querySelector("#species-culture-image").src = detailRootPath + item.cultureImage;
    document.querySelector("#species-other-names").textContent = item.otherNames;
  });

// Thẻ mục đang chọn đổi theo mục được bấm.
document.querySelectorAll(".detail-tabs a").forEach((tab) => {
  tab.addEventListener("click", () => {
    document.querySelectorAll(".detail-tabs a").forEach((item) => item.classList.remove("is-active"));
    tab.classList.add("is-active");
  });
});
