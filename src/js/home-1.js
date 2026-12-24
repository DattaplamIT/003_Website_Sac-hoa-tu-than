// Trang chủ: tạo thẻ loài hoa từ dữ liệu local.
fetch("src/data/species.json")
  .then((response) => response.json())
  .then((species) => {
    const speciesGrid = document.querySelector(".species-grid");
    if (!speciesGrid) return;
    speciesGrid.innerHTML = species.map((item) => `
      <article class="species-card">
        <div class="species-card-image"><img src="${item.image}" alt="${item.alt}"></div>
        <div class="species-card-body">
          <h3>${item.name}</h3>
          <p class="latin-name">${item.latinName}</p>
          <a class="species-card-link" href="src/pages/species-detail.html?species=${item.id}">Tìm hiểu thêm <span aria-hidden="true">→</span></a>
        </div>
      </article>`).join("");
  });
