import { getAllComments, getPosts } from "../storage.js";
import { byNewest } from "../utils.js";
import { postCard } from "../components/cards.js";
import { initUi } from "../components/ui.js";

const posts = getPosts().filter((post) => post.status === "approved" || post.status === "resolved");
const comments = getAllComments();
const form = document.querySelector("[data-filter-form]");
const grid = document.querySelector("[data-post-grid]");
const count = document.querySelector("[data-result-count]");
const empty = document.querySelector("[data-empty-state]");

const params = new URLSearchParams(window.location.search);
form.q.value = params.get("q") || "";
form.type.value = params.get("type") || "all";

function filterPosts() {
  const data = new FormData(form);
  const query = String(data.get("q") || "").toLowerCase().trim();
  const type = data.get("type");
  const category = data.get("category");
  const location = data.get("location");
  const date = data.get("date");
  const sort = data.get("sort");

  let results = posts.filter((post) => {
    const searchable = `${post.title} ${post.description} ${post.tags.join(" ")}`.toLowerCase();
    return (
      (!query || searchable.includes(query)) &&
      (type === "all" || post.type === type) &&
      (category === "all" || post.category === category) &&
      (location === "all" || post.location === location) &&
      (!date || post.date === date)
    );
  });

  if (sort === "popular") {
    results = results.sort((a, b) => b.views - a.views);
  } else if (sort === "oldest") {
    results = results.sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));
  } else {
    results = results.sort(byNewest);
  }

  grid.innerHTML = results.map((post) => postCard(post, comments[post.id] || [])).join("");
  count.textContent = `${results.length} ${results.length === 1 ? "report" : "reports"} found`;
  empty.hidden = results.length > 0;
}

form.addEventListener("input", filterPosts);
form.addEventListener("change", filterPosts);
form.addEventListener("reset", () => window.setTimeout(filterPosts, 0));

initUi();
filterPosts();
