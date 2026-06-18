const AUTH_KEYS = {
  admin: "findly_admin_session_v1",
  user: "findly_user_session_v1",
};

const ADMIN_CREDENTIALS = {
  email: "admin@findly.local",
  password: "admin123",
  name: "Findly Admin",
};

export function loginAdmin(email, password) {
  const normalized = email.trim().toLowerCase();
  if (normalized !== ADMIN_CREDENTIALS.email || password !== ADMIN_CREDENTIALS.password) {
    return { ok: false, message: "Invalid admin credentials" };
  }

  const session = {
    email: ADMIN_CREDENTIALS.email,
    name: ADMIN_CREDENTIALS.name,
    role: "admin",
    createdAt: new Date().toISOString(),
  };
  localStorage.setItem(AUTH_KEYS.admin, JSON.stringify(session));
  return { ok: true, session };
}

export function getAdminSession() {
  return JSON.parse(localStorage.getItem(AUTH_KEYS.admin) || "null");
}

export function requireAdminSession() {
  const session = getAdminSession();
  if (!session) {
    window.location.href = "admin-login.html";
    return null;
  }
  return session;
}

export function logoutAdmin() {
  localStorage.removeItem(AUTH_KEYS.admin);
  window.location.href = "admin-login.html";
}

export function loginUser({ name, email, password }) {
  const trimmedName = name.trim();
  const normalizedEmail = email.trim().toLowerCase();
  if (!trimmedName || !normalizedEmail || password.length < 4) {
    return { ok: false, message: "Enter name, email, and a 4+ character password" };
  }

  const session = {
    name: trimmedName,
    email: normalizedEmail,
    role: "user",
    createdAt: new Date().toISOString(),
  };
  localStorage.setItem(AUTH_KEYS.user, JSON.stringify(session));
  return { ok: true, session };
}

export function getUserSession() {
  return JSON.parse(localStorage.getItem(AUTH_KEYS.user) || "null");
}

export function requireUserSession() {
  const session = getUserSession();
  if (!session) {
    window.location.href = "user-login.html";
    return null;
  }
  return session;
}

export function logoutUser() {
  localStorage.removeItem(AUTH_KEYS.user);
  window.location.href = "user-login.html";
}
