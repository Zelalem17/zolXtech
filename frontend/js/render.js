// Shared HTML-rendering helpers for article/video cards, used across pages.

function escapeHtml(str = "") {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

const SECTION_LABEL = { article: "Article", productivity: "Productivity", research: "Research", tutorial: "Tutorial" };

function articleCardHtml(article, basePath = "/article.html") {
  const category = article.categories && article.categories[0];
  return `
    <a href="${basePath}?slug=${encodeURIComponent(article.slug)}" class="group glass-card flex flex-col overflow-hidden transition-transform duration-300 hover:-translate-y-1">
      <div class="relative flex h-40 items-center justify-center overflow-hidden bg-gradient-to-br from-slate-100 to-slate-200">
        <span class="hero-glow-bg opacity-70"></span>
        <span class="section-eyebrow relative z-10">${SECTION_LABEL[article.section] || "Article"}</span>
      </div>
      <div class="flex flex-1 flex-col gap-3 p-5">
        ${category ? `<span class="w-fit rounded-full bg-electric-500/10 px-2.5 py-1 text-xs font-medium text-electric-600">${escapeHtml(category.name)}</span>` : ""}
        <h3 class="font-display text-lg font-semibold text-navy-900 transition-colors group-hover:text-cyan-600">${escapeHtml(article.title)}</h3>
        <p class="line-clamp-2 flex-1 text-sm text-slate-500">${escapeHtml(article.excerpt)}</p>
        <div class="flex items-center gap-3 text-xs text-slate-400">
          <span>${article.readingTime} min read</span>
          <span>&middot;</span>
          <span>${escapeHtml(article.author?.name || "ZolaXTech")}</span>
        </div>
      </div>
    </a>`;
}

function videoCardHtml(video) {
  const thumb = video.thumbnail || `https://img.youtube.com/vi/${video.youtubeId}/hqdefault.jpg`;
  return `
    <a href="/video.html?slug=${encodeURIComponent(video.slug)}" class="group glass-card overflow-hidden transition-transform duration-300 hover:-translate-y-1">
      <div class="relative aspect-video overflow-hidden bg-slate-100">
        <img src="${thumb}" alt="${escapeHtml(video.title)}" class="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" loading="lazy" />
        <div class="absolute inset-0 flex items-center justify-center bg-navy-950/30 opacity-0 transition-opacity group-hover:opacity-100">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-14 w-14 text-white drop-shadow-lg" viewBox="0 0 24 24" fill="currentColor"><path fill-rule="evenodd" d="M2.25 12c0-5.385 4.365-9.75 9.75-9.75s9.75 4.365 9.75 9.75-4.365 9.75-9.75 9.75S2.25 17.385 2.25 12ZM15.75 12l-6-3.75v7.5l6-3.75Z" clip-rule="evenodd"/></svg>
        </div>
        ${video.isFeatured ? `<span class="absolute left-3 top-3 rounded-full bg-gradient-to-r from-electric-500 to-cyan-500 px-2.5 py-1 text-xs font-semibold text-white">Featured</span>` : ""}
      </div>
      <div class="p-4">
        <h3 class="line-clamp-2 font-display text-base font-semibold text-navy-900 transition-colors group-hover:text-cyan-600">${escapeHtml(video.title)}</h3>
        <div class="mt-2 flex items-center gap-1 text-xs text-slate-400">${video.views.toLocaleString()} views</div>
      </div>
    </a>`;
}

function skeletonGridHtml(count = 6) {
  return Array.from({ length: count }).map(() => `<div class="skeleton h-64"></div>`).join("");
}

async function loadArticlesBySection(section, elementId) {
  const el = document.getElementById(elementId);
  el.innerHTML = skeletonGridHtml(6);
  let articles = MockData.articles.filter((a) => a.section === section);
  try {
    const res = await Api.getArticles({ section, limit: 12 });
    if (res.data && res.data.length) articles = res.data;
  } catch (e) { /* keep mock fallback */ }
  el.innerHTML = articles.map((a) => articleCardHtml(a)).join("") || `<p class="text-slate-500">No content yet.</p>`;
}
