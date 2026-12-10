/* =========================================================
   CULTMACHINE — music page
   ========================================================= */

window.CM = window.CM || {};

document.addEventListener("DOMContentLoaded", async () => {
  try {
    await CM.Store.init();
  } catch {
    // Контент отрисуется из content.js
  }

  const allTracks = CM.Store.listTracks();
  const list = document.getElementById("trackList");
  const count = document.getElementById("musicCount");
  const params = new URLSearchParams(location.search);
  const state = { favOnly: params.get("fav") === "1" };

  function filteredTracks() {
    return allTracks.filter((t) => !state.favOnly || (CM.favorites && CM.favorites.has("track", t.id)));
  }

  function pickRandom() {
    const pool = filteredTracks();
    const source = pool.length ? pool : allTracks;
    if (!source.length) return;
    const pick = source[Math.floor(Math.random() * source.length)];
    CM.ui.openTrackModal(pick);
  }

  function renderFilter() {
    let bar = document.getElementById("musicFilters");
    if (!bar && list && list.parentNode) {
      bar = document.createElement("div");
      bar.id = "musicFilters";
      bar.className = "filters music-filters";
      list.parentNode.insertBefore(bar, list);
    }
    if (!bar) return;
    bar.innerHTML = `
      <button class="filter ${!state.favOnly ? "is-active" : ""}" type="button" data-music-filter="all">Все треки</button>
      <button class="filter filter--fav ${state.favOnly ? "is-active" : ""}" type="button" data-music-filter="fav" aria-pressed="${state.favOnly ? "true" : "false"}">★ Избранное</button>
      <button class="filter filter--random" type="button" data-music-random="1"><span aria-hidden="true">↯</span> Случайный трек</button>
    `;
    bar.querySelectorAll("[data-music-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.favOnly = btn.getAttribute("data-music-filter") === "fav";
        const url = new URL(location.href);
        if (state.favOnly) url.searchParams.set("fav", "1");
        else url.searchParams.delete("fav");
        history.replaceState(null, "", url);
        render();
      });
    });
    const randomBtn = bar.querySelector("[data-music-random]");
    if (randomBtn) randomBtn.addEventListener("click", pickRandom);
  }

  function render() {
    const tracks = filteredTracks();
    if (count) {
      count.textContent = `${tracks.length} ${CM.ui.plural(tracks.length, "композиция", "композиции", "композиций")} ${state.favOnly ? "в избранном" : "в архиве"}`;
    }
    if (list) {
      list.innerHTML = tracks.length
        ? tracks.map((track, index) => CM.ui.trackCard(track, index)).join("")
        : `<div class="empty">
            <h3>${state.favOnly ? "В избранном пока пусто" : "В архиве пусто"}</h3>
            <p>${state.favOnly ? "Нажми звёздочку у трека, и он появится здесь." : "Положи треки в архив. Добавь композиции в assets/js/content.js."}</p>
          </div>`;
    }
    renderFilter();
    CM.ui.observeReveals(document);
  }

  render();

  document.addEventListener("cm:favorites", () => {
    if (state.favOnly) render();
  });
});
