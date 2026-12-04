/* =========================================================
   CULTMACHINE — тексты на странице «Разное»
   ========================================================= */

window.CM = window.CM || {};

document.addEventListener("DOMContentLoaded", async () => {
  try {
    await CM.Store.init();
  } catch {
    // store всё равно отдаст данные из content.js
  }

  const texts = CM.Store.listTexts();
  const grid = document.getElementById("textGrid");
  if (!grid) return;

  grid.innerHTML = texts.length
    ? texts.map((text, index) => CM.ui.textCard(text, index)).join("")
    : `<div class="empty" style="grid-column:1/-1">
        <h3>Текстов пока нет</h3>
        <p>Добавьте первую зарисовку в массив texts в assets/js/content.js.</p>
      </div>`;

  CM.ui.observeReveals(document);
});
