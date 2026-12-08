/* =========================================================
   CULTMACHINE — тексты на странице «Другое»
   ========================================================= */

window.CM = window.CM || {};

document.addEventListener("DOMContentLoaded", async () => {
  try {
    await CM.Store.init();
  } catch {
    // store сам отработает на content.js
  }

  const allTexts = CM.Store.listTexts();
  const grid = document.getElementById("textGrid");
  if (!grid) return;

  const params = new URLSearchParams(location.search);
  const state = { favOnly: params.get("favTexts") === "1" };

  function renderFilter() {
    let bar = document.getElementById("textFilters");
    if (!bar && grid.parentNode) {
      bar = document.createElement("div");
      bar.id = "textFilters";
      bar.className = "filters text-filters";
      grid.parentNode.insertBefore(bar, grid);
    }
    if (!bar) return;
    bar.innerHTML = `
      <button class="filter ${!state.favOnly ? "is-active" : ""}" type="button" data-text-filter="all">Все тексты</button>
      <button class="filter filter--fav ${state.favOnly ? "is-active" : ""}" type="button" data-text-filter="fav" aria-pressed="${state.favOnly ? "true" : "false"}">★ Избранное</button>
    `;
    bar.querySelectorAll("[data-text-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.favOnly = btn.getAttribute("data-text-filter") === "fav";
        const url = new URL(location.href);
        if (state.favOnly) url.searchParams.set("favTexts", "1");
        else url.searchParams.delete("favTexts");
        history.replaceState(null, "", url);
        render();
      });
    });
  }

  function render() {
    const texts = allTexts.filter((t) => !state.favOnly || (CM.favorites && CM.favorites.has("text", t.id)));
    grid.innerHTML = texts.length
      ? texts.map((text, index) => CM.ui.textCard(text, index)).join("")
      : `<div class="empty" style="grid-column:1/-1">
          <h3>${state.favOnly ? "В избранном пока пусто" : "Текстов пока нет"}</h3>
          <p>${state.favOnly ? "Нажми звёздочку у текста, и он появится здесь." : "Добавь запись в массив texts в assets/js/content.js."}</p>
        </div>`;
    renderFilter();
    CM.ui.observeReveals(document);
  }

  render();

  document.addEventListener("cm:favorites", () => {
    if (state.favOnly) render();
  });
});
