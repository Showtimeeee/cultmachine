/* =========================================================
   CULTMACHINE — небольшие утилиты
   ========================================================= */

window.CM = window.CM || {};

CM.util = (() => {
  function escapeHtml(value) {
    return String(value ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function formatDate(iso) {
    if (!iso) return "";
    const date = new Date(iso);
    if (Number.isNaN(date.getTime())) return "";
    return new Intl.DateTimeFormat("ru-RU", {
      day: "numeric",
      month: "long",
      year: "numeric"
    }).format(date);
  }

  const translit = {
    а: "a", б: "b", в: "v", г: "g", д: "d", е: "e", ё: "e", ж: "zh",
    з: "z", и: "i", й: "y", к: "k", л: "l", м: "m", н: "n", о: "o",
    п: "p", р: "r", с: "s", т: "t", у: "u", ф: "f", х: "h", ц: "c",
    ч: "ch", ш: "sh", щ: "sch", ъ: "", ы: "y", ь: "", э: "e", ю: "yu", я: "ya"
  };

  function slugify(value) {
    return String(value ?? "")
      .toLowerCase()
      .split("")
      .map((char) => (translit[char] !== undefined ? translit[char] : char))
      .join("")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 80);
  }

  function youtubeId(url) {
    if (!url) return "";
    const value = String(url).trim();
    if (/^[\w-]{11}$/.test(value)) return value;

    let parsed;
    try {
      parsed = new URL(value);
    } catch {
      return "";
    }

    const host = parsed.hostname.replace(/^www\./, "");
    if (host === "youtu.be") {
      return (parsed.pathname.split("/").filter(Boolean)[0] || "").slice(0, 11);
    }
    if (host.endsWith("youtube.com") || host.endsWith("youtube-nocookie.com")) {
      if (parsed.searchParams.get("v")) {
        return parsed.searchParams.get("v").slice(0, 11);
      }
      const parts = parsed.pathname.split("/").filter(Boolean);
      if (["embed", "shorts", "live", "v"].includes(parts[0]) && parts[1]) {
        return parts[1].slice(0, 11);
      }
    }
    return "";
  }

  function youtubeThumb(url) {
    const id = youtubeId(url);
    return id ? `https://i.ytimg.com/vi/${id}/hqdefault.jpg` : "";
  }

  function isShorts(url) {
    if (!url) return false;
    try {
      const parsed = new URL(url);
      return parsed.hostname.endsWith("youtube.com") && parsed.pathname.startsWith("/shorts/");
    } catch {
      return /youtube\.com\/shorts\//.test(String(url));
    }
  }

  function debounce(fn, wait = 250) {
    let timer;
    return (...args) => {
      clearTimeout(timer);
      timer = setTimeout(() => fn(...args), wait);
    };
  }

  function truncate(value, length = 140) {
    const text = String(value ?? "").replace(/\s+/g, " ").trim();
    return text.length > length ? `${text.slice(0, length - 1)}…` : text;
  }

  function parseDate(value) {
    const time = new Date(value || 0).getTime();
    return Number.isNaN(time) ? 0 : time;
  }

  function sortByDate(list) {
    return [...list].sort((a, b) => parseDate(b.createdAt) - parseDate(a.createdAt));
  }

  return {
    escapeHtml,
    formatDate,
    slugify,
    youtubeId,
    youtubeThumb,
    isShorts,
    debounce,
    truncate,
    parseDate,
    sortByDate
  };
})();
