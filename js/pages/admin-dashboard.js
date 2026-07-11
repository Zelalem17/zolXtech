(async function initDashboard() {
  const token = localStorage.getItem("zolaxtech_token");
  if (!token) {
    window.location.href = "/admin/login.html";
    return;
  }

  document.addEventListener("DOMContentLoaded", () => {
    document.getElementById("admin-logout").addEventListener("click", () => {
      localStorage.removeItem("zolaxtech_token");
      localStorage.removeItem("zolaxtech_user");
      window.location.href = "/admin/login.html";
    });

    const tabs = document.querySelectorAll(".admin-tab");
    const overview = document.getElementById("admin-overview");
    const placeholder = document.getElementById("admin-placeholder");

    tabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        tabs.forEach((t) => {
          t.classList.remove("border-cyan-500", "text-navy-900");
          t.classList.add("border-transparent", "text-slate-500");
        });
        tab.classList.add("border-cyan-500", "text-navy-900");
        tab.classList.remove("border-transparent", "text-slate-500");

        const name = tab.dataset.tab;
        if (name === "Overview") {
          overview.classList.remove("hidden");
          placeholder.classList.add("hidden");
        } else {
          overview.classList.add("hidden");
          placeholder.classList.remove("hidden");
          placeholder.innerHTML = `<p>The <span class="text-navy-900">${name}</span> management panel connects to the corresponding REST endpoints (<code class="font-mono text-cyan-600">/api/${name.toLowerCase()}</code>) — wire up a table + create/edit form here using the same pattern as the Overview cards.</p>`;
        }
      });
    });
  });

  const cards = [
    { label: "Published Articles", key: "articleCount" },
    { label: "Drafts", key: "draftCount" },
    { label: "Videos", key: "videoCount" },
    { label: "Subscribers", key: "subscriberCount" },
    { label: "Pending Comments", key: "pendingComments" },
  ];

  let stats = { articleCount: "—", draftCount: "—", videoCount: "—", subscriberCount: "—", pendingComments: "—" };
  try {
    const res = await Api.getAdminStats();
    stats = res.data;
  } catch (e) { /* keep placeholders if API unreachable */ }

  document.addEventListener("DOMContentLoaded", () => {
    const overview = document.getElementById("admin-overview");
    overview.innerHTML = cards
      .map(
        (c) => `
      <div class="glass-card p-5">
        <p class="mt-2 font-display text-2xl font-bold text-navy-900">${stats[c.key]}</p>
        <p class="mt-1 text-xs text-slate-500">${c.label}</p>
      </div>`
      )
      .join("");
  });
})();
