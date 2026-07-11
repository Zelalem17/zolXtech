document.getElementById("admin-login-form").addEventListener("submit", async (e) => {
  e.preventDefault();
  const email = document.getElementById("admin-email").value;
  const password = document.getElementById("admin-password").value;
  const errorEl = document.getElementById("admin-login-error");
  const btn = e.target.querySelector("button[type=submit]");

  btn.disabled = true;
  btn.textContent = "Signing in…";
  errorEl.textContent = "";

  try {
    const res = await Api.login(email, password);
    localStorage.setItem("zolaxtech_token", res.data.token);
    localStorage.setItem("zolaxtech_user", JSON.stringify(res.data));
    window.location.href = "/admin/dashboard.html";
  } catch (err) {
    errorEl.textContent = err.message || "Invalid credentials";
    btn.disabled = false;
    btn.textContent = "Sign in";
  }
});
