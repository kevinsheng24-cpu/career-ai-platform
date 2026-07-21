const STORAGE_KEY = "career-ai-user";
const USERS_KEY = "career-ai-users";

function readJson(key, fallback) {
  if (typeof window === "undefined") return fallback;

  try {
    const value = window.localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch {
    return fallback;
  }
}

function writeJson(key, value) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(key, JSON.stringify(value));
}

export function register(userData) {
  const users = readJson(USERS_KEY, []);
  const existingUser = users.find((user) => user.email.toLowerCase() === userData.email.toLowerCase());

  if (existingUser) {
    throw new Error("An account with this email already exists.");
  }

  const newUser = {
    id: Date.now().toString(),
    ...userData,
  };

  writeJson(USERS_KEY, [...users, newUser]);
  writeJson(STORAGE_KEY, newUser);

  return newUser;
}

export function login(email, password) {
  const users = readJson(USERS_KEY, []);
  const user = users.find(
    (item) => item.email.toLowerCase() === email.toLowerCase() && item.password === password,
  );

  if (!user) {
    throw new Error("Invalid email or password.");
  }

  writeJson(STORAGE_KEY, user);
  return user;
}

export function getCurrentUser() {
  return readJson(STORAGE_KEY, null);
}

export function logout() {
  if (typeof window === "undefined") return;
  window.localStorage.removeItem(STORAGE_KEY);
}
