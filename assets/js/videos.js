/* =========================================================
   CULTMACHINE — video archive page
   ========================================================= */

window.CM = window.CM || {};

document.addEventListener("DOMContentLoaded", async () => {
  try {
    await CM.Store.init();
  } catch {
    // store уже отдал демо-контент при ошибке
  }

  const params = new URLSearchParams(location.search);
  const section = document.body.dataset.section || "warhammer";
  const state = {
    topic: params.get("topic") || "all",
    query: ""
  };

  const topics = CM.Store.listTopics({ section });
  const filters = document.getElementById("topicFilters");
  const grid = document.getElementById("videoGrid");
  const counter = document.getElementById("resultCount");
  const search = document.getElementById("videoSearch");

  function renderFilters() {
    if (!filters) return;
    const all = [{ slug: "all", title: "Все записи" }, ...topics];
    filters.innerHTML = all
      .map(
        (topic) => `<button class="filter ${state.topic === topic.slug ? "is-active" : ""}" type="button" data-topic-filter="${CM.util.escapeHtml(topic.slug)}">
          ${CM.util.escapeHtml(topic.title)}
        </button>`
      )
      .join("");

    filters.querySelectorAll("[data-topic-filter]").forEach((button) => {
      button.addEventListener("click", () => {
        state.topic = button.getAttribute("data-topic-filter");
        const url = new URL(location.href);
        if (state.topic === "all") url.searchParams.delete("topic");
        else url.searchParams.set("topic", state.topic);
        url.searchParams.delete("v");
        history.replaceState(null, "", url);
        renderFilters();
        render();
      });
    });
  }

  function matches(video) {
    const topic = CM.Store.getTopic(video.topicId);
    if (state.topic !== "all" && topic?.slug !== state.topic) return false;
    if (!state.query) return true;

    const haystack = [
      video.title,
      video.description,
      topic?.title || "",
      ...(video.tags || [])
    ]
      .join(" ")
      .toLowerCase();

    return haystack.includes(state.query.toLowerCase());
  }

  function render() {
    const videos = CM.Store.listVideos({ section }).filter(matches);
    grid.innerHTML = videos.length
      ? videos.map((video, index) => CM.ui.videoCard(video, index)).join("")
      : `<div class="empty archive__empty">
          <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="1" stroke="currentColor" stroke-width="1.2"/><path d="m4 18 5-5 4 4 3-3 4 4" stroke="currentColor" stroke-width="1.2"/></svg>
          <h3>${section === "other" ? "Здесь пока пусто" : "Ничего не найдено"}</h3>
          <p>${
            section === "other"
              ? "Добавьте тему в assets/js/content.js с разделом «Разное» — её видео появятся на этой странице."
              : "Попробуйте другую тему или запрос. Возможно, эта запись ещё сохнет в мастерской."
          }</p>
          ${section === "other" ? `<a class="btn btn--ghost btn--small" href="video.html">Смотреть основной архив</a>` : ""}
        </div>`;

    counter.textContent = `${videos.length} ${CM.ui.plural(videos.length, "запись", "записи", "записей")} ${section === "other" ? "вне канона" : "в архиве"}`;
    CM.ui.observeReveals(grid);

    if (state.query) {
      const url = new URL(location.href);
      url.searchParams.set("q", state.query);
      history.replaceState(null, "", url);
    } else {
      const url = new URL(location.href);
      if (url.searchParams.has("q")) {
        url.searchParams.delete("q");
        history.replaceState(null, "", url);
      }
    }
  }

  if (search) {
    search.value = params.get("q") || "";
    state.query = search.value.trim();
    search.addEventListener(
      "input",
      CM.util.debounce(() => {
        state.query = search.value.trim();
        render();
      }, 220)
    );
  }

  renderFilters();
  render();

  const deepLink = params.get("v");
  if (deepLink) {
    const video = CM.Store.getVideo(deepLink);
    if (video) {
      setTimeout(() => CM.ui.openVideoModal(video), 220);
    }
  }
});
