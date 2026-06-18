import { addPost } from "../storage.js";
import { fallbackImage, makeId } from "../utils.js";
import { createToast } from "../utils.js";
import { initUi } from "../components/ui.js";

const form = document.querySelector("[data-add-post-form]");
const preview = document.querySelector("[data-image-preview]");
const upload = document.querySelector("[data-image-upload]");
const urlInput = document.querySelector("[data-image-url]");

function setPreview(src) {
  preview.src = src || fallbackImage(form.category.value);
}

form.category.addEventListener("change", () => {
  if (!urlInput.value && !upload.files.length) setPreview(fallbackImage(form.category.value));
});

urlInput.addEventListener("input", () => {
  if (urlInput.value) setPreview(urlInput.value);
});

upload.addEventListener("change", () => {
  const file = upload.files?.[0];
  if (!file) return;
  const reader = new FileReader();
  reader.addEventListener("load", () => {
    urlInput.value = "";
    setPreview(reader.result);
  });
  reader.readAsDataURL(file);
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const data = new FormData(form);
  const post = {
    id: makeId("post"),
    title: data.get("title").trim(),
    category: data.get("category"),
    type: data.get("type"),
    status: "pending",
    priority: data.get("priority"),
    date: data.get("date"),
    location: data.get("location"),
    ownerName: data.get("ownerName").trim(),
    contact: data.get("contact").trim(),
    contactPreference: data.get("contactPreference"),
    condition: data.get("condition"),
    image: preview.src,
    description: data.get("description").trim(),
    tags: data
      .get("tags")
      .split(",")
      .map((tag) => tag.trim())
      .filter(Boolean),
    featured: false,
    views: 0,
    createdAt: new Date().toISOString(),
  };

  addPost(post);
  createToast("Report submitted for admin review");
  window.setTimeout(() => {
    window.location.href = `post-detail.html?id=${post.id}`;
  }, 700);
});

setPreview(fallbackImage("watch"));
initUi();
