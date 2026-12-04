/* =========================================================
   CULTMACHINE — home page
   ========================================================= */

window.CM = window.CM || {};

document.addEventListener("DOMContentLoaded", async () => {
  try {
    await CM.Store.init();
  } catch {
    // сайт всё равно покажет то, что успел загрузить store
  }

  const videos = CM.Store.listVideos();
  const tracks = CM.Store.listTracks();
  const allTopics = CM.Store.listTopics();
  const topics = allTopics.filter((topic) => topic.section !== "other");

  const setStat = (key, value) => {
    document.querySelectorAll(`[data-stat="${key}"]`).forEach((node) => {
      node.textContent = String(value).padStart(2, "0");
    });
  };
  setStat("videos", videos.length);
  setStat("tracks", tracks.length);

  const featured = videos.filter((video) => video.featured);
  const latest = [...featured, ...videos.filter((video) => !video.featured)].slice(0, 3);

  const latestGrid = document.getElementById("latestVideos");
  if (latestGrid) {
    latestGrid.innerHTML = latest.length
      ? latest.map((video, index) => CM.ui.videoCard(video, index)).join("")
      : `<div class="empty archive__empty">
          <h3>Архив пуст</h3>
          <p>Пока нет опубликованных видео. Добавьте первую запись в assets/js/content.js.</p>
        </div>`;
  }

  const topicsGrid = document.getElementById("topicsGrid");
  if (topicsGrid) {
    topicsGrid.innerHTML = topics.length
      ? topics.map((topic, index) => CM.ui.topicCard(topic, index)).join("")
      : `<div class="empty archive__empty"><h3>Тем пока нет</h3><p>Добавьте темы в assets/js/content.js, чтобы разложить видео по направлениям.</p></div>`;
  }

  const trackList = document.getElementById("homeTracks");
  if (trackList) {
    trackList.innerHTML = tracks.length
      ? tracks.slice(0, 4).map((track, index) => CM.ui.trackCard(track, index)).join("")
      : `<div class="empty"><h3>Тишина</h3><p>Плейлист пуст. Добавьте треки в assets/js/content.js.</p></div>`;
  }

  CM.ui.observeReveals(document);
});
