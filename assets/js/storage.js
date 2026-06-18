import { STORAGE_KEYS, seedComments, seedPosts } from "./data.js";

const clone = (value) => JSON.parse(JSON.stringify(value));

export function ensureSeedData() {
  if (!localStorage.getItem(STORAGE_KEYS.posts)) {
    localStorage.setItem(STORAGE_KEYS.posts, JSON.stringify(seedPosts));
  }

  if (!localStorage.getItem(STORAGE_KEYS.comments)) {
    localStorage.setItem(STORAGE_KEYS.comments, JSON.stringify(seedComments));
  }

  if (!localStorage.getItem(STORAGE_KEYS.adminLog)) {
    localStorage.setItem(STORAGE_KEYS.adminLog, JSON.stringify([]));
  }
}

export function getPosts({ includeHidden = false } = {}) {
  ensureSeedData();
  const posts = JSON.parse(localStorage.getItem(STORAGE_KEYS.posts)) || [];
  return clone(posts).filter((post) => includeHidden || post.status !== "hidden");
}

export function getPostById(id, { includeHidden = true } = {}) {
  return getPosts({ includeHidden }).find((post) => post.id === id);
}

export function savePosts(posts) {
  localStorage.setItem(STORAGE_KEYS.posts, JSON.stringify(posts));
}

export function addPost(post) {
  const posts = getPosts({ includeHidden: true });
  posts.unshift(post);
  savePosts(posts);
  return post;
}

export function updatePost(id, changes, actor = "Admin") {
  const posts = getPosts({ includeHidden: true });
  const index = posts.findIndex((post) => post.id === id);
  if (index === -1) return null;

  posts[index] = { ...posts[index], ...changes };
  savePosts(posts);
  addAdminLog({
    action: Object.keys(changes).join(", "),
    postId: id,
    postTitle: posts[index].title,
    actor,
  });
  return posts[index];
}

export function incrementPostViews(id) {
  const posts = getPosts({ includeHidden: true });
  const index = posts.findIndex((post) => post.id === id);
  if (index === -1) return null;
  posts[index] = { ...posts[index], views: (posts[index].views || 0) + 1 };
  savePosts(posts);
  return posts[index];
}

export function getComments(postId) {
  ensureSeedData();
  const comments = JSON.parse(localStorage.getItem(STORAGE_KEYS.comments)) || {};
  return clone(comments[postId] || []);
}

export function getAllComments() {
  ensureSeedData();
  return clone(JSON.parse(localStorage.getItem(STORAGE_KEYS.comments)) || {});
}

export function addComment(postId, comment) {
  const comments = getAllComments();
  comments[postId] = comments[postId] || [];
  comments[postId].push(comment);
  localStorage.setItem(STORAGE_KEYS.comments, JSON.stringify(comments));
  return comment;
}

export function addAdminLog(entry) {
  const log = getAdminLog();
  log.unshift({
    id: `log-${Date.now()}`,
    createdAt: new Date().toISOString(),
    ...entry,
  });
  localStorage.setItem(STORAGE_KEYS.adminLog, JSON.stringify(log.slice(0, 40)));
}

export function getAdminLog() {
  ensureSeedData();
  return clone(JSON.parse(localStorage.getItem(STORAGE_KEYS.adminLog)) || []);
}

export function resetDemoData() {
  localStorage.removeItem(STORAGE_KEYS.posts);
  localStorage.removeItem(STORAGE_KEYS.comments);
  localStorage.removeItem(STORAGE_KEYS.adminLog);
  ensureSeedData();
}
