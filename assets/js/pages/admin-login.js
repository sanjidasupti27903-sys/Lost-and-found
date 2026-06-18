import { getAdminSession, loginAdmin } from "../auth.js";
import { createToast } from "../utils.js";
import { initUi } from "../components/ui.js";

if (getAdminSession()) {
  window.location.href = "admin.html";
}

const form = document.querySelector("[data-admin-login]");

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const data = new FormData(form);
  const result = loginAdmin(data.get("email"), data.get("password"));

  if (!result.ok) {
    createToast(result.message);
    return;
  }

  createToast("Admin signed in");
  window.setTimeout(() => {
    window.location.href = "admin.html";
  }, 350);
});

document.querySelector("[data-fill-admin]").addEventListener("click", () => {
  form.email.value = "admin@findly.local";
  form.password.value = "admin123";
});

initUi();
