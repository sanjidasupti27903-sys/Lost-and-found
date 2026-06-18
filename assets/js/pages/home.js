import { getAllComments, getPosts } from "../storage.js";
import { byNewest, countComments } from "../utils.js";
import { postCard, compactPostRow } from "../components/cards.js";
import { initUi } from "../components/ui.js";

const posts = getPosts();
const comments = getAllComments();

const approvedPosts = posts.filter((post) => post.status === "approved" || post.status === "resolved");
const featuredPosts = approvedPosts.filter((post) => post.featured).slice(0, 3);
const recentPosts = [...approvedPosts].sort(byNewest).slice(0, 4);

document.querySelector("[data-total-posts]").textContent = approvedPosts.length;
document.querySelector("[data-total-comments]").textContent = countComments(comments);
document.querySelector("[data-pending-posts]").textContent = posts.filter((post) => post.status === "pending").length;
document.querySelector("[data-resolved-posts]").textContent = posts.filter((post) => post.status === "resolved").length;

document.querySelector("[data-featured-posts]").innerHTML = featuredPosts
  .map((post) => postCard(post, comments[post.id] || []))
  .join("");

document.querySelector("[data-recent-posts]").innerHTML = recentPosts.map(compactPostRow).join("");

document.querySelector("[data-home-search]").addEventListener("submit", (event) => {
  event.preventDefault();
  const form = new FormData(event.currentTarget);
  const query = new URLSearchParams();
  if (form.get("q")) query.set("q", form.get("q"));
  if (form.get("type")) query.set("type", form.get("type"));
  window.location.href = `posts.html?${query.toString()}`;
});

initUi();
