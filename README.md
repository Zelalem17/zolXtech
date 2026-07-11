# ZolaXTech — Full-Stack Website

```
zolaxtech/
├── backend/     Express + MongoDB API (auth, articles, videos, research, comments, newsletter, contact)
└── frontend/    Plain static site — real index.html, no build step
```

## Frontend structure (plain HTML/CSS/JS)

```
frontend/
├── index.html              Home
├── about.html
├── videos.html              Video list
├── video.html                Video detail (?slug=...)
├── articles.html            Article list
├── article.html              Article detail (?slug=...) — also renders Research fields
├── productivity.html
├── research.html
├── tutorials.html
├── resources.html
├── contact.html
├── search.html
├── privacy.html
├── terms.html
├── 404.html
├── admin/
│   ├── login.html
│   └── dashboard.html
├── partials/
│   ├── header.html          Shared nav, injected at runtime
│   └── footer.html          Shared footer, injected at runtime
├── css/
│   └── style.css            Design tokens + component classes (glass-card, btn-primary, etc.)
├── js/
│   ├── include.js           Loads partials/header.html + footer.html into every page
│   ├── api.js                Fetch-based client for the backend REST API
│   ├── mockData.js          Fallback content shown if the backend isn't running
│   ├── render.js             Shared card-rendering helpers (articleCardHtml, videoCardHtml, ...)
│   ├── main.js                Newsletter + contact form submit handlers
│   └── pages/                One small script per page that needs to fetch data
│       ├── home.js, videos.js, video.js, articles.js (inline), article.js,
│       ├── search.js, admin-login.js, admin-dashboard.js
└── images/                   Put your images/assets here
```

Styling uses the [Tailwind Play CDN](https://tailwindcss.com/docs/installation/play-cdn) (loaded via `<script src="https://cdn.tailwindcss.com">` in every page's `<head>`, with brand colors configured inline) plus `css/style.css` for custom component classes. There's no npm install or build step for the frontend — it's just files a browser can read directly.

## Running it locally

**Important:** `js/include.js` uses `fetch()` to load the shared header/footer from `partials/`. Browsers block `fetch()` on `file://` pages (CORS), so open this with a local server, not by double-clicking `index.html`:

```bash
cd frontend
npx serve .
# or: python3 -m http.server 3000
```

Then visit `http://localhost:3000` (or whatever port your server prints) → `index.html` loads automatically as the default document.

### Backend
```bash
cd backend
cp .env.example .env      # fill in MONGO_URI and JWT_SECRET
npm install
npm run seed               # creates admin user + sample content
npm run dev                 # http://localhost:5000
```

By default the frontend calls `http://localhost:5000/api`. To point it at a different backend, set `window.API_BASE_URL` before `js/api.js` loads — e.g. add this to a page's `<head>`:
```html
<script>window.API_BASE_URL = "https://your-api.onrender.com/api";</script>
```
Every page also works without the backend running — content falls back to `js/mockData.js`.

## What's scaffolded but not fully built out

- **Admin dashboard**: the Overview tab shows real stats from the API. The other tabs (Articles, Videos, Research, Comments, Newsletter, Messages) are placeholders — the backend routes already exist (see `backend/routes`), each tab just needs a table + form calling the matching endpoint.
- **Rich text/Markdown editor** for the admin: not included.
- **Image uploads**: article/video image fields are plain URL strings. Wire up Cloudinary or S3 + multer on the backend when ready.
- **Likes, bookmarks, reading progress bar**: `User.bookmarks` exists in the schema; UI hooks aren't built yet.
- **Infinite scroll**: list pages fetch a single page of results (`?page=&limit=`) — swap in a "load more" button or scroll listener calling `Api.getArticles({ page: n })` when needed.

## Deployment

- **Frontend**: any static host works — Vercel, Netlify, GitHub Pages, S3 + CloudFront. Point it at the `frontend/` folder; no build command needed (or use `serve` as the "build" if the host requires one).
- **Backend → Render or Railway**: import the `backend` folder, set `MONGO_URI`, `JWT_SECRET`, `CLIENT_URL` (your frontend domain), start command `npm start`.
- **Database → MongoDB Atlas**: create a free cluster, allow network access from your backend host, copy the connection string into `MONGO_URI`.

After deploying, run `npm run seed` once against your production `MONGO_URI` to create your real admin account — then change the password immediately. Also update `window.API_BASE_URL` in your deployed HTML (or add it via your host's HTML templating/edge config) to point at your live backend URL.
