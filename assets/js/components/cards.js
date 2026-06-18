import { fallbackImage, formatDate, getCategoryLabel, getLocationLabel, getStatusLabel, getTypeLabel } from "../utils.js";

export function postCard(post, comments = []) {
  return `
    <article class="item-card">
      <a class="item-photo" href="post-detail.html?id=${post.id}" aria-label="View ${post.title}">
        <img src="${post.image || fallbackImage(post.category)}" alt="${post.title}" loading="lazy">
        <span class="status-badge ${post.type}">${getTypeLabel(post.type)}</span>
      </a>
      <div class="item-body">
        <div class="item-meta">
          <span>${getCategoryLabel(post.category)}</span>
          <span>${formatDate(post.date)}</span>
        </div>
        <h3><a href="post-detail.html?id=${post.id}">${post.title}</a></h3>
        <p>${post.description}</p>
        <div class="item-foot">
          <span>${getLocationLabel(post.location)}</span>
          <span>${comments.length} comments</span>
        </div>
      </div>
    </article>
  `;
}

export function compactPostRow(post) {
  return `
    <a class="compact-row" href="post-detail.html?id=${post.id}">
      <img src="${post.image || fallbackImage(post.category)}" alt="">
      <span>
        <strong>${post.title}</strong>
        <small>${getStatusLabel(post.status)} / ${getLocationLabel(post.location)}</small>
      </span>
    </a>
  `;
}
