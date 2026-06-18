import { logoutAdmin, requireAdminSession } from "../auth.js";
import { getAdminLog, getAllComments, getPosts, resetDemoData, updatePost } from "../storage.js";
import { countComments, createToast, formatDate, formatTime, getCategoryLabel, getStatusLabel } from "../utils.js";
import { initDropdowns, initUi } from "../components/ui.js";

const session = requireAdminSession();
const postsTable = document.querySelector("[data-admin-posts]");
const logList = document.querySelector("[data-admin-log]");
const statusFilter = document.querySelector("[data-admin-status]");
const resetButton = document.querySelector("[data-reset-demo]");
const logoutButton = document.querySelector("[data-admin-logout]");

if (session) {
  document.querySelector("[data-admin-email]").textContent = session.email;
}

function render() {
  const posts = getPosts({ includeHidden: true });
  const comments = getAllComments();
  const status = statusFilter.value;
  const filtered = posts.filter((post) => status === "all" || post.status === status);

  document.querySelector("[data-admin-total]").textContent = posts.length;
  document.querySelector("[data-admin-pending]").textContent = posts.filter((post) => post.status === "pending").length;
  document.querySelector("[data-admin-comments]").textContent = countComments(comments);
  document.querySelector("[data-admin-hidden]").textContent = posts.filter((post) => post.status === "hidden").length;

  postsTable.innerHTML = filtered
    .map(
      (post) => `
        <tr>
          <td>
            <div class="admin-item">
              <img src="${post.image}" alt="">
              <span>
                <strong>${post.title}</strong>
                <small>${getCategoryLabel(post.category)} / ${formatDate(post.date)}</small>
              </span>
            </div>
          </td>
          <td><span class="table-badge ${post.status}">${getStatusLabel(post.status)}</span></td>
          <td>${post.type}</td>
          <td>${post.priority}</td>
          <td>${comments[post.id]?.length || 0}</td>
          <td>
            <div class="row-actions action-menu" data-dropdown>
              <button class="icon-menu-button" type="button" data-dropdown-button aria-label="Open actions for ${post.title}">
                <span></span><span></span><span></span>
              </button>
              <div class="dropdown-menu action-dropdown">
                <button type="button" data-action="approved" data-id="${post.id}">
                  <strong>Approve</strong>
                  <span>Publish report</span>
                </button>
                <button type="button" data-action="resolved" data-id="${post.id}">
                  <strong>Resolve</strong>
                  <span>Mark returned</span>
                </button>
                <button type="button" data-feature data-id="${post.id}">
                  <strong>${post.featured ? "Unfeature" : "Feature"}</strong>
                  <span>${post.featured ? "Remove highlight" : "Highlight item"}</span>
                </button>
                <button type="button" data-action="hidden" data-id="${post.id}" class="danger">
                  <strong>Hide</strong>
                  <span>Remove from public list</span>
                </button>
              </div>
            </div>
          </td>
        </tr>
      `
    )
    .join("");
  initDropdowns(postsTable);

  const log = getAdminLog();
  logList.innerHTML = log.length
    ? log
        .map(
          (entry) => `
            <li>
              <strong>${entry.action}</strong>
              <span>${entry.postTitle || entry.postId}</span>
              <small>${formatTime(entry.createdAt)} by ${entry.actor}</small>
            </li>
          `
        )
        .join("")
    : "<li><span>No moderation activity yet.</span></li>";
}

postsTable.addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (!button) return;
  if (!button.dataset.action && button.dataset.feature === undefined) return;
  const id = button.dataset.id;

  if (button.dataset.feature !== undefined) {
    const post = getPosts({ includeHidden: true }).find((item) => item.id === id);
    updatePost(id, { featured: !post.featured }, "Admin");
    createToast(post.featured ? "Post removed from featured" : "Post featured");
  } else {
    updatePost(id, { status: button.dataset.action }, "Admin");
    createToast(`Post marked as ${button.dataset.action}`);
  }
  render();
});

statusFilter.addEventListener("change", render);
resetButton.addEventListener("click", () => {
  resetDemoData();
  createToast("Demo data restored");
  render();
});
logoutButton.addEventListener("click", logoutAdmin);

initUi();
if (session) render();
