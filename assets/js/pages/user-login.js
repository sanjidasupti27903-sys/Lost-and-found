import { getUserSession, loginUser } from "../auth.js";
import { createToast } from "../utils.js";
import { initUi } from "../components/ui.js";

if (getUserSession()) {
  window.location.href = "user-panel.html";
}

const form = document.querySelector("[data-user-login]");

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const data = new FormData(form);
  const result = loginUser({
    name: data.get("name"),
    email: data.get("email"),
    password: data.get("password"),
  });

  if (!result.ok) {
    createToast(result.message);
    return;
  }

  createToast("User signed in");
  window.setTimeout(() => {
    window.location.href = "user-panel.html";
  }, 350);
});

document.querySelector("[data-fill-user]").addEventListener("click", () => {
  form.name.value = "Arif Rahman";
  form.email.value = "arif.findly@example.com";
  form.password.value = "user123";
});

initUi();
