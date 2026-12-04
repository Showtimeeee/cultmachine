/* =========================================================
   CULTMACHINE — music page
   ========================================================= */

window.CM = window.CM || {};

document.addEventListener("DOMContentLoaded", async () => {
  try {
    await CM.Store.init();
  } catch {
    // остаёмся на демо-контенте
  }

  const tracks = CM.Store.listTracks();
  const list = document.getElementById("trackList");
  const count = document.getElementById("musicCount");

  if (count) {
    count.textContent = `${tracks.length} ${CM.ui.plural(tracks.length, "композиция", "композиции", "композиций")} в архиве`;
  }

  if (list) {
    list.innerHTML = tracks.length
      ? tracks.map((track, index) => CM.ui.trackCard(track, index)).join("")
      : `<div class="empty">
          <h3>В архиве тишина</h3>
          <p>Треки ещё не добавлены. Добавьте первую композицию в assets/js/content.js.</p>
        </div>`;
  }

  CM.ui.observeReveals(document);
});
