/* =========================================================
   CULTMACHINE — site bootstrap (all public pages)
   ========================================================= */

window.CM = window.CM || {};

(() => {
  function bindGlobalOpeners() {
    document.addEventListener("click", (event) => {
      const favBtn = event.target.closest("[data-fav-toggle]");
      if (favBtn) {
        event.preventDefault();
        event.stopPropagation();
        const raw = favBtn.getAttribute("data-fav-toggle") || "";
        const parts = raw.split(":");
        const type = parts.shift();
        const id = parts.join(":");
        if (CM.favorites && type && id) {
          const active = CM.favorites.toggle(type, id);
          CM.ui.syncFavButtons(document);
          if (CM.ui.toast) {
            CM.ui.toast(active ? "Добавлено в избранное" : "Убрано из избранного", "success", 1600);
          }
        }
        return;
      }

      const videoLink = event.target.closest("[data-video-open]");
      if (videoLink) {
        const slug = videoLink.getAttribute("data-video-open");
        const video = CM.Store.getVideo(slug);
        if (video) {
          event.preventDefault();
          CM.ui.openVideoModal(video);
          if (history.replaceState) {
            history.replaceState(null, "", `#video=${encodeURIComponent(video.slug)}`);
          }
          return;
        }
      }

      const trackButton = event.target.closest("[data-track-open]");
      if (trackButton) {
        const track = CM.Store.getTrack(trackButton.getAttribute("data-track-open"));
        if (track) {
          event.preventDefault();
          CM.ui.openTrackModal(track);
        }
      }

      const textButton = event.target.closest("[data-text-open]");
      if (textButton) {
        const text = CM.Store.getText(textButton.getAttribute("data-text-open"));
        if (text) {
          event.preventDefault();
          CM.ui.openTextModal(text);
        }
      }
    });
  }

  function hydratePage() {
    CM.ui.observeReveals(document);
  }

  document.addEventListener("DOMContentLoaded", async () => {
    CM.ui.mountChrome();
    bindGlobalOpeners();
    hydratePage();

    try {
      await CM.Store.init();
    } catch (error) {
      console.error("[Cultmachine] init:", error);
      CM.ui.toast(error.message || "Не удалось загрузить контент", "error", 7000);
    }

    if (CM.Store.getLoadError()) {
      CM.ui.toast(CM.Store.getLoadError(), "error", 9000);
    }

    document.body.classList.add("is-ready");
    CM.ui.observeReveals(document);

    const hashVideo = decodeURIComponent((location.hash.match(/^#video=(.+)$/) || [])[1] || "");
    if (hashVideo) {
      const video = CM.Store.getVideo(hashVideo);
      if (video) setTimeout(() => CM.ui.openVideoModal(video), 180);
    }

    document.dispatchEvent(new CustomEvent("cm:ready"));
  });
})();
