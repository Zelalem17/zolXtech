(async function loadArticle() {
  const container = document.getElementById("article-content");
  const slug = new URLSearchParams(location.search).get("slug");

  let article, related = [];
  try {
    const res = await Api.getArticle(slug);
    article = res.data;
    related = res.related || [];
  } catch (e) {
    article = MockData.articles.find((a) => a.slug === slug);
    related = MockData.articles.filter((a) => a.slug !== slug).slice(0, 3);
  }

  if (!article) {
    container.innerHTML = `<div class="text-center py-20"><p class="section-eyebrow">404</p><h1 class="mt-3 font-display text-3xl font-bold text-navy-900">Article not found</h1><a href="/articles.html" class="btn-primary mt-8 inline-flex">Back to articles</a></div>`;
    document.title = "Article not found | ZolaXTech";
    return;
  }

  document.title = `${article.title} | ZolaXTech`;

  const category = article.categories && article.categories[0];
  const isResearch = article.section === "research";

  const researchHtml =
    isResearch && ((article.references && article.references.length) || (article.downloadableFiles && article.downloadableFiles.length))
      ? `<div class="mt-10 glass-card p-6">
          <h2 class="font-display text-lg font-semibold text-navy-900">Research resources</h2>
          ${article.citationStyle && article.citationStyle !== "N/A" ? `<p class="mt-2 text-sm text-slate-500">Citation style: <span class="text-cyan-600">${article.citationStyle}</span></p>` : ""}
          ${(article.downloadableFiles || []).length ? `<ul class="mt-4 space-y-2">${article.downloadableFiles.map((f) => `<li><a href="${f.url}" class="text-sm text-cyan-600 hover:underline">${escapeHtml(f.name)}</a></li>`).join("")}</ul>` : ""}
          ${(article.references || []).length ? `<h3 class="mt-5 text-sm font-semibold text-navy-900">References</h3><ol class="mt-2 list-decimal space-y-1 pl-5 text-sm text-slate-500">${article.references.map((r) => `<li>${escapeHtml(r)}</li>`).join("")}</ol>` : ""}
        </div>`
      : "";

  const tagsHtml = (article.tags || []).map((t) => `<span class="rounded-full bg-slate-100 px-3 py-1 text-xs text-slate-500">#${escapeHtml(t)}</span>`).join("");

  const relatedHtml = related.length
    ? `<div class="mt-16 border-t border-slate-200 pt-10"><h2 class="mb-5 font-display text-xl font-semibold text-navy-900">Related</h2><div class="grid gap-6 sm:grid-cols-3">${related.map((a) => articleCardHtml(a)).join("")}</div></div>`
    : "";

  container.innerHTML = `
    ${category ? `<a href="/articles.html?category=${category.slug}" class="section-eyebrow">${escapeHtml(category.name)}</a>` : ""}
    <h1 class="mt-3 font-display text-3xl font-bold text-navy-900 sm:text-4xl">${escapeHtml(article.title)}</h1>
    <div class="mt-4 flex flex-wrap items-center gap-4 text-sm text-slate-500">
      <span>${escapeHtml(article.author?.name || "ZolaXTech")}</span>
      <span>${new Date(article.publishedAt).toLocaleDateString()}</span>
      <span>${article.readingTime} min read</span>
    </div>
    <div class="prose prose-slate mt-10 max-w-none">
      <p class="text-lg text-slate-600">${escapeHtml(article.excerpt)}</p>
      <p class="text-slate-600">${escapeHtml(article.content) || "Full article content renders here from the admin-authored Markdown/HTML."}</p>
    </div>
    ${researchHtml}
    <div class="mt-10 flex flex-wrap gap-2">${tagsHtml}</div>
    ${relatedHtml}
  `;
})();
