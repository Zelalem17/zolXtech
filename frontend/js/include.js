// Loads the shared header/footer partials into any page that has
// <div id="header"></div> and <div id="footer"></div> placeholders.
// Requires the page to be served over http(s) — opening index.html
// directly via file:// will block these fetch() calls (browser CORS
// policy for local files). Run `npx serve .` or any static server.
(async function includePartials() {
  const header = document.getElementById("header");
  const footer = document.getElementById("footer");

  try {
    if (header) {
      const res = await fetch("/partials/header.html");
      header.innerHTML = await res.text();
      initNav();
    }
  } catch (e) {
    console.error("Could not load header partial. Serve this site over http:// (see README).", e);
  }

  try {
    if (footer) {
      const res = await fetch("/partials/footer.html");
      footer.innerHTML = await res.text();
      const yearEl = document.getElementById("footer-year");
      if (yearEl) yearEl.textContent = new Date().getFullYear();
    }
  } catch (e) {
    console.error("Could not load footer partial.", e);
  }
})();

function initNav() {
  const header = document.getElementById("site-header");
  const btn = document.getElementById("mobile-menu-btn");
  const menu = document.getElementById("mobile-menu");
  const iconOpen = document.getElementById("icon-open");
  const iconClose = document.getElementById("icon-close");

  // Highlight the active link
  const links = header.querySelectorAll(".nav-link");
  links.forEach((link) => {
    if (link.getAttribute("href") === "/" + location.pathname.split("/").pop()) {
      link.classList.add("text-cyan-600");
      link.classList.remove("text-slate-600");
    }
  });

  // Sticky shadow on scroll
  window.addEventListener("scroll", () => {
    if (window.scrollY > 12) {
      header.classList.add("border-slate-200", "shadow-sm");
      header.classList.remove("border-transparent");
    } else {
      header.classList.remove("border-slate-200", "shadow-sm");
      header.classList.add("border-transparent");
    }
  });

  // Mobile menu toggle
  if (btn) {
    btn.addEventListener("click", () => {
      const isOpen = !menu.classList.contains("hidden");
      menu.classList.toggle("hidden");
      iconOpen.classList.toggle("hidden", !isOpen);
      iconClose.classList.toggle("hidden", isOpen);
      btn.setAttribute("aria-expanded", String(!isOpen));
    });
  }
}
