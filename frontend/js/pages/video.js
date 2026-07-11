(async function loadVideo() {
  const container = document.getElementById("video-content");
  const slug = new URLSearchParams(location.search).get("slug");

  let video, related = [];
  try {
    const res = await Api.getVideo(slug);
    video = res.data;
    related = res.related || [];
  } catch (e) {
    video = MockData.videos.find((v) => v.slug === slug);
    related = MockData.videos.filter((v) => v.slug !== slug).slice(0, 3);
  }

  if (!video) {
    container.innerHTML = `<div class="text-center py-20"><p class="section-eyebrow">404</p><h1 class="mt-3 font-display text-3xl font-bold text-navy-900">Video not found</h1><a href="/videos.html" class="btn-primary mt-8 inline-flex">Back to videos</a></div>`;
    document.title = "Video not found | ZolaXTech";
    return;
  }

  document.title = `${video.title} | ZolaXTech`;

  const categoriesHtml = (video.categories || [])
    .map((c) => `<a href="/videos.html?category=${c.slug}" class="rounded-full bg-slate-100 px-3 py-1 text-xs text-cyan-600">${c.name}</a>`)
    .join("");

  const relatedHtml = related.length
    ? `<div class="mt-16"><h2 class="mb-5 font-display text-xl font-semibold text-navy-900">Related videos</h2><div class="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">${related.map(videoCardHtml).join("")}</div></div>`
    : "";

  container.innerHTML = `
    <div class="aspect-video overflow-hidden rounded-2xl border border-slate-200">
      <iframe class="h-full w-full" src="https://www.youtube.com/embed/${video.youtubeId}" title="${escapeHtml(video.title)}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
    </div>
    <div class="mt-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
      <div>
        <h1 class="font-display text-2xl font-bold text-navy-900 sm:text-3xl">${escapeHtml(video.title)}</h1>
        <div class="mt-2 flex flex-wrap items-center gap-4 text-sm text-slate-500">
          <span>${video.views.toLocaleString()} views</span>
          <span>${new Date(video.publishedAt).toLocaleDateString()}</span>
        </div>
      </div>
      <div class="flex gap-2">
        <button class="btn-secondary !px-4 !py-2 text-sm">Like</button>
        <button class="btn-secondary !px-4 !py-2 text-sm">Share</button>
      </div>
    </div>
    <p class="mt-6 max-w-3xl text-slate-600">${escapeHtml(video.description)}</p>
    <div class="mt-6 flex flex-wrap gap-2">${categoriesHtml}</div>
    ${relatedHtml}
  `;
})();
