(async function loadVideos() {
  const allEl = document.getElementById("all-videos");
  const featuredWrap = document.getElementById("featured-wrap");
  const featuredEl = document.getElementById("featured-videos");
  allEl.innerHTML = skeletonGridHtml(6);

  const params = new URLSearchParams(location.search);
  const category = params.get("category") || undefined;

  let videos = MockData.videos;
  try {
    const res = await Api.getVideos({ limit: 24, category });
    if (res.data && res.data.length) videos = res.data;
  } catch (e) { /* keep mock fallback */ }

  const featured = videos.filter((v) => v.isFeatured);
  if (featured.length) {
    featuredWrap.classList.remove("hidden");
    featuredEl.innerHTML = featured.map(videoCardHtml).join("");
  }

  allEl.innerHTML = videos.map(videoCardHtml).join("") || `<p class="text-slate-500">No videos found.</p>`;
})();
