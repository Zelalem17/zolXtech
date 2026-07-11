document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("search-form");
  const input = document.getElementById("search-input");
  const status = document.getElementById("search-status");
  const results = document.getElementById("search-results");

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const q = input.value.trim();
    if (q.length < 2) return;

    status.textContent = "Searching…";
    results.innerHTML = "";

    try {
      const res = await Api.search(q);
      const { articles = [], videos = [] } = res.data || {};
      status.textContent = "";

      if (!articles.length && !videos.length) {
        results.innerHTML = `<p class="text-slate-500">No results for "${escapeHtml(q)}". Try a different term.</p>`;
        return;
      }

      let html = "";
      if (articles.length) {
        html += `<div><h2 class="mb-5 font-display text-xl font-semibold text-navy-900">Articles &amp; Research</h2><div class="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">${articles.map((a) => articleCardHtml(a)).join("")}</div></div>`;
      }
      if (videos.length) {
        html += `<div><h2 class="mb-5 font-display text-xl font-semibold text-navy-900">Videos</h2><div class="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">${videos.map(videoCardHtml).join("")}</div></div>`;
      }
      results.innerHTML = html;
    } catch (err) {
      status.textContent = "Search is temporarily unavailable — try again shortly.";
    }
  });
});
