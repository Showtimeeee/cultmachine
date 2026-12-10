/* =========================================================
   CULTMACHINE — video archive page
   ========================================================= */

window.CM = window.CM || {};

document.addEventListener("DOMContentLoaded", async () => {
  try {
    await CM.Store.init();
  } catch {
    // store сам отработает на content.js
  }

  const params = new URLSearchParams(location.search);
  const section = document.body.dataset.section || "warhammer";
  const state = {
    topic: params.get("topic") || "all",
    query: "",
    favOnly: params.get("fav") === "1"
  };

  const topics = CM.Store.listTopics({ section });
  const filters = document.getElementById("topicFilters");
  const grid = document.getElementById("videoGrid");
  const counter = document.getElementById("resultCount");
  const search = document.getElementById("videoSearch");

  function syncUrl() {
    const url = new URL(location.href);
    if (state.topic === "all") url.searchParams.delete("topic");
    else url.searchParams.set("topic", state.topic);
    if (state.favOnly) url.searchParams.set("fav", "1");
    else url.searchParams.delete("fav");
    if (state.query) url.searchParams.set("q", state.query);
    else url.searchParams.delete("q");
    url.searchParams.delete("v");
    history.replaceState(null, "", url);
  }

  function renderFilters() {
    if (!filters) return;
    const all = [{ slug: "all", title: "Все разделы" }, ...topics];
    const favActive = state.favOnly;
    filters.innerHTML = all
      .map(
        (topic) => `<button class="filter ${!favActive && state.topic === topic.slug ? "is-active" : ""}" type="button" data-topic-filter="${CM.util.escapeHtml(topic.slug)}">
          ${CM.util.escapeHtml(topic.title)}
        </button>`
      )
      .join("") +
      `<button class="filter filter--fav ${favActive ? "is-active" : ""}" type="button" data-fav-filter="1" aria-pressed="${favActive ? "true" : "false"}">★ Избранное</button>`;

    filters.querySelectorAll("[data-topic-filter]").forEach((button) => {
      button.addEventListener("click", () => {
        state.topic = button.getAttribute("data-topic-filter");
        state.favOnly = false;
        syncUrl();
        renderFilters();
        render();
      });
    });

    const favBtn = filters.querySelector("[data-fav-filter]");
    if (favBtn) {
      favBtn.addEventListener("click", () => {
        state.favOnly = !state.favOnly;
        syncUrl();
        renderFilters();
        render();
      });
    }
  }

  function matches(video) {
    const topic = CM.Store.getTopic(video.topicId);
    if (state.favOnly && !(CM.favorites && CM.favorites.has("video", video.id))) return false;
    if (!state.favOnly && state.topic !== "all" && topic?.slug !== state.topic) return false;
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
          <h3>${state.favOnly ? "В избранном пока пусто" : (section === "other" ? "Здесь пока пусто" : "Ничего не найдено")}</h3>
          <p>${
            state.favOnly
              ? "Нажми звёздочку на видео, и оно появится здесь."
              : (section === "other"
                ? "Добавь видео в assets/js/content.js в раздел «Другое» — и оно появится на этой странице."
                : "Попробуй другой запрос или сбрось фильтр. Всё, что уже снято, лежит в разделе ниже.")
          }</p>
          ${section === "other" && !state.favOnly ? `<a class="btn btn--ghost btn--small" href="video.html">Смотреть основной архив</a>` : ""}
        </div>`;

    counter.textContent = `${videos.length} ${CM.ui.plural(videos.length, "сюжет", "сюжета", "сюжетов")} ${section === "other" ? "вне архива" : "в архиве"}`;
    CM.ui.observeReveals(grid);
    syncUrl();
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

  function pickRandom() {
    const pool = CM.Store.listVideos({ section }).filter(matches);
    const list = pool.length ? pool : CM.Store.listVideos({ section });
    if (!list.length) return;
    const pick = list[Math.floor(Math.random() * list.length)];
    CM.ui.openVideoModal(pick);
  }

  const toolbar = document.querySelector(".toolbar");
  if (toolbar) {
    const randomBtn = document.createElement("button");
    randomBtn.type = "button";
    randomBtn.className = "btn btn--ghost btn--small toolbar__random";
    randomBtn.innerHTML = '<span aria-hidden="true">↯</span> Случайное видео';
    randomBtn.addEventListener("click", pickRandom);
    toolbar.appendChild(randomBtn);
  }

  renderFilters();
  render();

  document.addEventListener("cm:favorites", () => {
    if (state.favOnly) render();
  });

  const deepLink = params.get("v");
  if (deepLink) {
    const video = CM.Store.getVideo(deepLink);
    if (video) {
      setTimeout(() => CM.ui.openVideoModal(video), 220);
    }
  }
});
