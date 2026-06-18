import { addComment, getComments, getPostById, incrementPostViews } from "../storage.js";
import { compactPostRow } from "../components/cards.js";
import { initUi } from "../components/ui.js";
import {
  createToast,
  escapeHtml,
  fallbackImage,
  formatDate,
  formatTime,
  getCategoryLabel,
  getLocationLabel,
  getQueryParam,
  getStatusLabel,
  getTypeLabel,
  makeId,
} from "../utils.js";
import { getPosts } from "../storage.js";

const id = getQueryParam("id");
const post = getPostById(id);
const page = document.querySelector("[data-detail-page]");

if (!post) {
  page.innerHTML = `
    <section class="empty-page">
      <h1>Report not found</h1>
      <p>The post may have been removed or the link is incomplete.</p>
      <a class="btn primary" href="posts.html">Browse reports</a>
    </section>
  `;
} else {
  incrementPostViews(post.id);
  const comments = getComments(post.id);
  const related = getPosts()
    .filter((item) => item.id !== post.id && item.category === post.category)
    .slice(0, 3);

  document.title = `${post.title} | Findly`;
  page.innerHTML = `
    <section class="detail-layout">
      <article class="detail-main">
        <div class="detail-image">
          <img src="${post.image || fallbackImage(post.category)}" alt="${post.title}">
          <span class="status-badge ${post.type}">${getTypeLabel(post.type)}</span>
        </div>
        <div class="detail-content">
          <div class="item-meta">
            <span>${getCategoryLabel(post.category)}</span>
            <span>${getStatusLabel(post.status)}</span>
            <span>${formatDate(post.date)}</span>
          </div>
          <h1>${post.title}</h1>
          <p>${post.description}</p>
          <div class="tag-list">${post.tags.map((tag) => `<span>${tag}</span>`).join("")}</div>
        </div>
        <section class="comments-panel">
          <div class="section-head compact">
            <span>
              <small>Discussion</small>
              <h2>Comments</h2>
            </span>
            <strong data-comment-count>${comments.length}</strong>
          </div>
          <div data-comment-list>${renderComments(comments)}</div>
          <form class="comment-form" data-comment-form>
            <div class="field">
              <label for="author">Name</label>
              <input id="author" name="author" type="text" required placeholder="Your name">
            </div>
            <div class="field">
              <label for="message">Comment</label>
              <textarea id="message" name="message" required rows="3" placeholder="Ask a question or add helpful information"></textarea>
            </div>
            <button class="btn primary" type="submit">Add comment</button>
          </form>
        </section>
      </article>

      <aside class="detail-side">
        <div class="info-panel">
          <h2>Contact</h2>
          <dl>
            <div><dt>Reporter</dt><dd>${post.ownerName}</dd></div>
            <div><dt>Preferred</dt><dd>${post.contactPreference}</dd></div>
            <div><dt>Contact</dt><dd>${post.contact}</dd></div>
            <div><dt>Location</dt><dd>${getLocationLabel(post.location)}</dd></div>
            <div><dt>Condition</dt><dd>${post.condition}</dd></div>
          </dl>
        </div>
        <div class="info-panel">
          <h2>Share</h2>
          <div class="share-grid">
            <button class="btn secondary" type="button" data-share>Share post</button>
            <button class="btn secondary" type="button" data-copy-link="${window.location.href}">Copy link</button>
            <a class="btn secondary" href="mailto:?subject=${encodeURIComponent(post.title)}&body=${encodeURIComponent(window.location.href)}">Email</a>
            <a class="btn secondary" href="https://wa.me/?text=${encodeURIComponent(`${post.title} ${window.location.href}`)}" target="_blank" rel="noopener">WhatsApp</a>
          </div>
        </div>
        <div class="info-panel">
          <h2>Related</h2>
          <div class="compact-list">${related.length ? related.map(compactPostRow).join("") : "<p>No similar reports yet.</p>"}</div>
        </div>
      </aside>
    </section>
  `;

  const commentForm = document.querySelector("[data-comment-form]");
  const list = document.querySelector("[data-comment-list]");
  const count = document.querySelector("[data-comment-count]");

  commentForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const data = new FormData(commentForm);
    const comment = addComment(post.id, {
      id: makeId("comment"),
      author: data.get("author").trim(),
      message: data.get("message").trim(),
      createdAt: new Date().toISOString(),
    });
    const updated = getComments(post.id);
    list.innerHTML = renderComments(updated);
    count.textContent = updated.length;
    commentForm.reset();
    createToast("Comment added");
  });

  document.querySelector("[data-share]").addEventListener("click", async () => {
    const shareData = {
      title: post.title,
      text: post.description,
      url: window.location.href,
    };
    if (navigator.share) {
      await navigator.share(shareData);
    } else {
      await navigator.clipboard.writeText(window.location.href);
      createToast("Link copied");
    }
  });
}

function renderComments(comments) {
  if (!comments.length) {
    return `<p class="muted">No comments yet. Be the first to add helpful information.</p>`;
  }

  return comments
    .map(
      (comment) => `
        <article class="comment">
          <div>
            <strong>${escapeHtml(comment.author)}</strong>
            <span>${formatTime(comment.createdAt)}</span>
          </div>
          <p>${escapeHtml(comment.message)}</p>
        </article>
      `
    )
    .join("");
}

initUi();
