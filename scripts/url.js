/* Lightweight URL/query helpers available as window.getQueryParam, window.setQueryParams, window.qs */
(function () {
  function getQueryParam(key) {
    try { return new URLSearchParams(location.search).get(key) || ""; }
    catch { return ""; }
  }

  function setQueryParams(obj, opts) {
    const { replace = false } = opts || {};
    const url = new URL(location.href);
    for (const [k, v] of Object.entries(obj || {})) {
      if (v === null || v === undefined || v === "") url.searchParams.delete(k);
      else url.searchParams.set(k, String(v));
    }
    const next = url.toString();
    if (replace && history.replaceState) history.replaceState({}, "", next);
    else if (history.pushState) history.pushState({}, "", next);
    else location.search = url.search; // very old fallback
  }

  const qs = {
    int(v, d = 0) {
      const n = Number(v);
      return Number.isFinite(n) ? n : d;
    },
    bool(v, d = false) {
      if (v === "1" || v === "true") return true;
      if (v === "0" || v === "false") return false;
      return d;
    },
    list(v) {
      if (!v) return [];
      return String(v).split(",").map(s => s.trim()).filter(Boolean);
    }
  };

  // expose
  window.getQueryParam = getQueryParam;
  window.setQueryParams = setQueryParams;
  window.qs = qs;
})();