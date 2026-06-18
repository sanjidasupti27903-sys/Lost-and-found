import { logoutUser, requireUserSession } from "../auth.js";
import { getAllComments, getPosts } from "../storage.js";
import { compactPostRow } from "../components/cards.js";
import { initUi } from "../components/ui.js";
import { byNewest, countComments, formatTime, getStatusLabel } from "../utils.js";

const session = requireUserSession();

if (session) {
  const allPosts = getPosts({ includeHidden: true });
  const comments = getAllComments();
  const ownPosts = allPosts
    .filter((post) => {
      const contact = String(post.contact || "").toLowerCase();
      const owner = String(post.ownerName || "").toLowerCase();
      return contact === session.email || owner === session.name.toLowerCase();
    })
    .sort(byNewest);

  document.querySelector("[data-user-name]").textContent = session.name;
  document.querySelector("[data-user-email]").textContent = session.email;
  document.querySelector("[data-user-total]").textContent = ownPosts.length;
  document.querySelector("[data-user-pending]").textContent = ownPosts.filter((post) => post.status === "pending").length;
  document.querySelector("[data-user-resolved]").textContent = ownPosts.filter((post) => post.status === "resolved").length;
  document.querySelector("[data-user-comments]").textContent = countComments(
    Object.fromEntries(ownPosts.map((post) => [post.id, comments[post.id] || []]))
  );

  const list = document.querySelector("[data-user-posts]");
  list.innerHTML = ownPosts.length
    ? ownPosts
        .map(
          (post) => `
            <article class="user-report">
              ${compactPostRow(post)}
              <div class="user-report-meta">
                <span class="table-badge ${post.status}">${getStatusLabel(post.status)}</span>
                <span>${comments[post.id]?.length || 0} comments</span>
                <span>${formatTime(post.createdAt)}</span>
              </div>
            </article>
          `
        )
        .join("")
    : `
      <div class="empty-state compact-empty">
        <h2>No reports yet</h2>
        <p>Use this email or name when adding a report to track it here.</p>
        <a class="btn primary" href="add-post.html">Add report</a>
      </div>
    `;

  document.querySelector("[data-user-logout]").addEventListener("click", logoutUser);
}

initUi();
