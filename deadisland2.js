/* Dead Island 2 공통 스크립트 */

function di2ImageFallback(img) {
  if (!img) return;
  img.style.display = "none";
  const placeholder = img.nextElementSibling;
  if (placeholder && placeholder.classList.contains("di2-card-placeholder")) {
    placeholder.style.display = "flex";
  }
}

document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".di2-catalog-page").forEach((catalog) => {
    const entries = catalog.querySelectorAll(".di2-entry");
    const details = catalog.querySelectorAll(".di2-detail");
    const empty = catalog.querySelector("[data-empty]");

    entries.forEach((entry) => {
      entry.addEventListener("click", () => {
        const selected = entry.dataset.entry;

        entries.forEach((button) => {
          const active = button === entry;
          button.setAttribute("aria-expanded", active ? "true" : "false");
          const arrow = button.querySelector(".di2-entry-arrow");
          if (arrow) arrow.textContent = active ? "−" : "＋";
        });

        details.forEach((detail) => {
          detail.hidden = detail.dataset.detail !== selected;
        });

        if (empty) empty.hidden = true;
      });
    });
  });

  // 메인 페이지의 현재 메뉴 표시
  const current = location.pathname.split("/").pop();
  document.querySelectorAll(".di2-nav a").forEach((link) => {
    if (link.getAttribute("href") === current) link.classList.add("active");
  });
});
