// Trang Độc tính: tạo thẻ hồ sơ độc tính từng loài từ dữ liệu local.
const toxicityRootPath = "../../";

fetch(toxicityRootPath + "src/data/toxicity.json")
  .then((response) => response.json())
  .then((data) => {
    document.querySelector("#scale-note").textContent = data.scaleNote;
    document.querySelector(".toxicity-list").innerHTML = data.species.map((item) => `
      <article class="toxicity-card" id="${item.id}">
        <div class="toxicity-card-media">
          <img src="${toxicityRootPath}${item.image}" alt="${item.name}" width="1000" height="667" decoding="async">
          <span class="level-badge level-${item.level}">Mức ${item.level}/5 · ${item.levelLabel}</span>
        </div>
        <div class="toxicity-card-body">
          <h2>${item.name}</h2>
          <p class="toxicity-latin">${item.latin}</p>
          <div class="level-meter" aria-hidden="true"><span class="level-${item.level}" style="width:${item.level * 20}%"></span></div>
          <dl class="toxicity-facts">
            <div><dt>Độc tố chính</dt><dd>${item.toxins}</dd></div>
            <div><dt>Bộ phận gây độc</dt><dd>${item.parts}</dd></div>
            <div><dt>Cơ quan đích</dt><dd>${item.target}</dd></div>
            <div><dt>Triệu chứng</dt><dd>${item.symptoms}</dd></div>
            <div><dt>Dễ nhầm lẫn</dt><dd>${item.confusion}</dd></div>
            <div><dt>Phòng tránh</dt><dd>${item.safety}</dd></div>
          </dl>
          <a class="toxicity-species-link" href="species-detail.html?species=${item.id}">Xem giới thiệu loài →</a>
        </div>
      </article>`).join("");
  });

