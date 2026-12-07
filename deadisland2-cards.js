
document.addEventListener("DOMContentLoaded", () => {

  const tabs = document.querySelectorAll("[data-skill-tab]");
  const categories = document.querySelectorAll("[data-skill-category]");
  const cards = document.querySelectorAll(".di2-skill-card");

  const detail = document.querySelector("[data-skill-detail]");

  if (!tabs.length || !detail) return;

  // 카테고리 전환
  tabs.forEach(tab => {

    tab.addEventListener("click", () => {

      const selected = tab.dataset.skillTab;

      tabs.forEach(button => {
        button.classList.toggle("is-active", button === tab);
      });

      categories.forEach(category => {
        category.hidden =
          category.dataset.skillCategory !== selected;
      });

      detail.hidden = true;

    });

  });

  // 카드 선택
  cards.forEach(card => {

    card.addEventListener("click", () => {

      const image = detail.querySelector("[data-skill-large]");

      image.src = card.dataset.image;
      image.alt = card.dataset.name + " 카드 이미지";

      image.classList.remove("di2-img-missing");

      image.onerror = () => {
        image.classList.add("di2-img-missing");
      };

      detail.querySelector("[data-skill-title]").textContent =
        card.dataset.name;

      detail.querySelector("[data-skill-group]").textContent =
        card.dataset.group;

      detail.querySelector("[data-skill-description]").textContent =
        card.dataset.description;

      categories.forEach(category => {
        category.hidden = true;
      });

      detail.hidden = false;

      detail.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });

    });

  });

  // 카드 목록으로 돌아가기
  detail.querySelector("[data-skill-back]").addEventListener("click", () => {

    detail.hidden = true;

    const activeTab = document.querySelector(
      ".di2-skill-tab.is-active"
    );

    if (activeTab) {

      const category = document.querySelector(
        `[data-skill-category="${activeTab.dataset.skillTab}"]`
      );

      if (category) {
        category.hidden = false;
      }

    }

  });

});

// 이미지가 없을 때 처리
function di2SkillFallback(image) {
  image.classList.add("di2-img-missing");
}
