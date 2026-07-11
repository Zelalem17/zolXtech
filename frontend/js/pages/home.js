(async function loadHome() {
  const videosEl = document.getElementById("home-videos");
  const articlesEl = document.getElementById("home-articles");
  videosEl.innerHTML = skeletonGridHtml(3);
  articlesEl.innerHTML = skeletonGridHtml(4);

  let videos = MockData.videos.slice(0, 3);
  try {
    const res = await Api.getVideos({ limit: 3 });
    if (res.data && res.data.length) videos = res.data;
  } catch (e) { /* keep mock fallback */ }
  videosEl.innerHTML = videos.map(videoCardHtml).join("");

  let articles = MockData.articles.slice(0, 4);
  try {
    const res = await Api.getArticles({ limit: 4 });
    if (res.data && res.data.length) articles = res.data;
  } catch (e) { /* keep mock fallback */ }
  articlesEl.innerHTML = articles.map((a) => articleCardHtml(a)).join("");
})();
