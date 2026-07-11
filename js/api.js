// Lightweight fetch-based API client — talks to the backend/ Express API.
// Set window.API_BASE_URL before this script loads to override, or edit
// the default below once you know your deployed backend URL.
const API_BASE_URL = window.API_BASE_URL || "http://localhost:5000/api";

async function apiRequest(path, { method = "GET", body, auth = false, params } = {}) {
  let url = `${API_BASE_URL}${path}`;
  if (params) {
    const qs = new URLSearchParams(
      Object.fromEntries(Object.entries(params).filter(([, v]) => v !== undefined && v !== ""))
    ).toString();
    if (qs) url += `?${qs}`;
  }

  const headers = { "Content-Type": "application/json" };
  if (auth) {
    const token = localStorage.getItem("zolaxtech_token");
    if (token) headers.Authorization = `Bearer ${token}`;
  }

  const res = await fetch(url, { method, headers, body: body ? JSON.stringify(body) : undefined });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.message || `Request failed (${res.status})`);
  return data;
}

const Api = {
  getArticles: (params) => apiRequest("/articles", { params }),
  getArticle: (slug) => apiRequest(`/articles/${slug}`),
  getVideos: (params) => apiRequest("/videos", { params }),
  getVideo: (slug) => apiRequest(`/videos/${slug}`),
  getCategories: (type) => apiRequest("/categories", { params: { type } }),
  subscribeNewsletter: (email) => apiRequest("/newsletter/subscribe", { method: "POST", body: { email, source: "website" } }),
  sendContactMessage: (payload) => apiRequest("/contact", { method: "POST", body: payload }),
  search: (q) => apiRequest("/search", { params: { q } }),
  getPublicStats: () => apiRequest("/stats"),
  login: (email, password) => apiRequest("/auth/login", { method: "POST", body: { email, password } }),
  getAdminStats: () => apiRequest("/stats/admin", { auth: true }),
};
