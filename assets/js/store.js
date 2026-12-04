/* =========================================================
   CULTMACHINE — чтение контента
   ---------------------------------------------------------
   Контент лежит в assets/js/content.js и правится вручную.
   Этот модуль приводит данные к единому виду и отдаёт их
   страницам. Никакой базы, localStorage и авторизации.
   ========================================================= */

window.CM = window.CM || {};

CM.Store = (() => {
  let state = null;

  const clone = (value) => JSON.parse(JSON.stringify(value));

  function build() {
    const source = CM.content || {};
    const topics = (Array.isArray(source.topics) ? source.topics : []).map((topic) => ({
      id: topic.id || CM.util.slugify(topic.title || "topic"),
      title: topic.title || "Без названия",
      slug: topic.slug || CM.util.slugify(topic.title || "topic"),
      section: topic.section === "other" ? "other" : "warhammer",
      description: topic.description || "",
      cover: topic.cover || "",
      sort: Number(topic.sort) || 0,
      createdAt: topic.createdAt || new Date().toISOString()
    }));

    const videos = (Array.isArray(source.videos) ? source.videos : []).map((video) => ({
      id: video.id || CM.util.slugify(video.title || "video"),
      topicId: video.topicId || "",
      title: video.title || "Без названия",
      slug: video.slug || CM.util.slugify(video.title || "video"),
      youtubeUrl: video.youtubeUrl || "",
      description: video.description || "",
      cover: video.cover || "",
      gallery: Array.isArray(video.gallery) ? video.gallery.filter(Boolean) : [],
      tags: Array.isArray(video.tags) ? video.tags.filter(Boolean) : [],
      featured: Boolean(video.featured),
      published: video.published !== false,
      createdAt: video.createdAt || new Date().toISOString()
    }));

    const tracks = (Array.isArray(source.tracks) ? source.tracks : []).map((track) => ({
      id: track.id || CM.util.slugify(track.title || "track"),
      title: track.title || "Без названия",
      description: track.description || "",
      youtubeUrl: track.youtubeUrl || "",
      audioUrl: track.audioUrl || "",
      cover: track.cover || "",
      tags: Array.isArray(track.tags) ? track.tags.filter(Boolean) : [],
      published: track.published !== false,
      sort: Number(track.sort) || 0,
      createdAt: track.createdAt || new Date().toISOString()
    }));

    const texts = (Array.isArray(source.texts) ? source.texts : []).map((text) => ({
      id: text.id || CM.util.slugify(text.title || "text"),
      title: text.title || "Без названия",
      source: text.source || "Фанатский текст",
      tag: text.tag || "Текст",
      body: text.body || "",
      published: text.published !== false,
      createdAt: text.createdAt || new Date().toISOString()
    }));

    return { topics, videos, tracks, texts };
  }

  function ensure() {
    if (!state) state = build();
    return state;
  }

  function init() {
    return Promise.resolve(clone(ensure()));
  }

  function listTopics({ section = null } = {}) {
    return [...ensure().topics]
      .filter((topic) => !section || topic.section === section)
      .sort((a, b) => (a.sort ?? 0) - (b.sort ?? 0) || a.title.localeCompare(b.title, "ru"));
  }

  function listVideos({ all = false, section = null } = {}) {
    let items = ensure().videos.filter((video) => all || video.published);
    if (section) {
      items = items.filter((video) => getTopic(video.topicId)?.section === section);
    }
    return CM.util.sortByDate(items);
  }

  function listTracks({ all = false } = {}) {
    const items = ensure().tracks.filter((track) => all || track.published);
    return [...items].sort(
      (a, b) => (a.sort ?? 0) - (b.sort ?? 0) || CM.util.parseDate(b.createdAt) - CM.util.parseDate(a.createdAt)
    );
  }

  function listTexts() {
    return [...ensure().texts]
      .filter((text) => text.published)
      .sort((a, b) => CM.util.parseDate(b.createdAt) - CM.util.parseDate(a.createdAt));
  }

  function getText(id) {
    return ensure().texts.find((text) => text.id === id) || null;
  }

  function getVideo(idOrSlug) {
    return ensure().videos.find((video) => video.id === idOrSlug || video.slug === idOrSlug) || null;
  }

  function getTopic(id) {
    return ensure().topics.find((topic) => topic.id === id) || null;
  }

  function getTrack(id) {
    return ensure().tracks.find((track) => track.id === id) || null;
  }

  function topicVideoCount(topicId) {
    return ensure().videos.filter((video) => video.topicId === topicId && video.published).length;
  }

  function getLoadError() {
    return "";
  }

  return {
    init,
    listTopics,
    listVideos,
    listTracks,
    listTexts,
    getVideo,
    getTopic,
    getTrack,
    getText,
    topicVideoCount,
    getLoadError
  };
})();
