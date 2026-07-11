// Shared page behavior: newsletter form + contact form submission handlers.
// Runs on every page; silently no-ops if the relevant form isn't present.

document.addEventListener("DOMContentLoaded", () => {
  const newsletterForm = document.getElementById("newsletter-form");
  if (newsletterForm) {
    newsletterForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const emailInput = document.getElementById("newsletter-email");
      const msgEl = document.getElementById("newsletter-message");
      const btn = newsletterForm.querySelector("button[type=submit]");
      btn.disabled = true;
      btn.textContent = "Subscribing…";
      try {
        const res = await Api.subscribeNewsletter(emailInput.value);
        msgEl.textContent = res.message || "You're in! Check your inbox.";
        msgEl.className = "mt-4 text-sm text-cyan-600";
        emailInput.value = "";
      } catch (err) {
        msgEl.textContent = err.message || "Something went wrong. Try again shortly.";
        msgEl.className = "mt-4 text-sm text-red-500";
      } finally {
        btn.disabled = false;
        btn.innerHTML = 'Subscribe <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path stroke-linecap="round" stroke-linejoin="round" d="M6 12 3.269 3.126A59.77 59.77 0 0 1 21.485 12 59.77 59.77 0 0 1 3.27 20.874L5.999 12Zm0 0h7.5" /></svg>';
      }
    });
  }

  const contactForm = document.getElementById("contact-form");
  if (contactForm) {
    contactForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const msgEl = document.getElementById("contact-message");
      const btn = contactForm.querySelector("button[type=submit]");
      const payload = {
        name: document.getElementById("contact-name").value,
        email: document.getElementById("contact-email").value,
        subject: document.getElementById("contact-subject").value,
        message: document.getElementById("contact-body").value,
      };
      btn.disabled = true;
      btn.textContent = "Sending…";
      try {
        const res = await Api.sendContactMessage(payload);
        msgEl.textContent = res.message || "Message sent — I'll get back to you soon.";
        msgEl.className = "text-sm text-cyan-600";
        contactForm.reset();
      } catch (err) {
        msgEl.textContent = err.message || "Something went wrong sending your message.";
        msgEl.className = "text-sm text-red-500";
      } finally {
        btn.disabled = false;
        btn.textContent = "Send message";
      }
    });
  }
});
