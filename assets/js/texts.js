/* =========================================================
   CULTMACHINE — хроники на странице «Другое»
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

  function filteredTexts() {
    return allTexts.filter((t) => !state.favOnly || (CM.favorites && CM.favorites.has("text", t.id)));
  }

  function pickRandom() {
    const pool = filteredTexts();
    const source = pool.length ? pool : allTexts;
    if (!source.length) return;
    const pick = source[Math.floor(Math.random() * source.length)];
    CM.ui.openTextModal(pick);
  }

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
      <button class="filter ${!state.favOnly ? "is-active" : ""}" type="button" data-text-filter="all">Все хроники</button>
      <button class="filter filter--fav ${state.favOnly ? "is-active" : ""}" type="button" data-text-filter="fav" aria-pressed="${state.favOnly ? "true" : "false"}">★ Избранное</button>
      <button class="filter filter--random" type="button" data-text-random="1"><span aria-hidden="true">↯</span> Случайная хроника</button>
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
    const randomBtn = bar.querySelector("[data-text-random]");
    if (randomBtn) randomBtn.addEventListener("click", pickRandom);
  }

  function render() {
    const texts = filteredTexts();
    grid.innerHTML = texts.length
      ? texts.map((text, index) => CM.ui.textCard(text, index)).join("")
      : `<div class="empty" style="grid-column:1/-1">
          <h3>${state.favOnly ? "В избранном пока пусто" : "Хроник пока нет"}</h3>
          <p>${state.favOnly ? "Нажми звёздочку у хроники, и она появится здесь." : "Добавь запись в массив texts в assets/js/content.js."}</p>
        </div>`;
    renderFilter();
    CM.ui.observeReveals(document);
  }

  render();

  document.addEventListener("cm:favorites", () => {
    if (state.favOnly) render();
  });
});
