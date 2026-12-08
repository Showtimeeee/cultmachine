/* =========================================================
   CULTMACHINE — favorites (localStorage)
   ========================================================= */

window.CM = window.CM || {};

CM.favorites = (() => {
  const KEY = "cm_favorites_v1";
  const EMPTY = { video: [], track: [], text: [] };

  function load() {
    try {
      const raw = localStorage.getItem(KEY);
      if (!raw) return { ...EMPTY, video: [], track: [], text: [] };
      const data = JSON.parse(raw);
      return {
        video: Array.isArray(data.video) ? data.video : [],
        track: Array.isArray(data.track) ? data.track : [],
        text: Array.isArray(data.text) ? data.text : []
      };
    } catch {
      return { video: [], track: [], text: [] };
    }
  }

  let state = load();

  function save() {
    try {
      localStorage.setItem(KEY, JSON.stringify(state));
    } catch {
      // ignore
    }
  }

  function has(type, id) {
    return Array.isArray(state[type]) && state[type].includes(id);
  }

  function toggle(type, id) {
    if (!type || !id) return false;
    if (!Array.isArray(state[type])) state[type] = [];
    const idx = state[type].indexOf(id);
    let active;
    if (idx >= 0) {
      state[type].splice(idx, 1);
      active = false;
    } else {
      state[type].push(id);
      active = true;
    }
    save();
    document.dispatchEvent(new CustomEvent("cm:favorites", { detail: { type, id, active } }));
    return active;
  }

  function list(type) {
    return Array.isArray(state[type]) ? [...state[type]] : [];
  }

  function count(type) {
    return Array.isArray(state[type]) ? state[type].length : 0;
  }

  return { has, toggle, list, count };
})();
