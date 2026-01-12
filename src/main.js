// Main application entry point with error handling

import { AppError, safeExecute } from './utils.js';

function login(username, password) {
  if (!username || !password) {
    throw new AppError("User name and passssword are required1", "AUTH_MISSING_CREDENTIALS");
  }

  if (password.length < 6) {
    throw new AppError("Password must be at least 6 characters long", "AUTH_WEAK_PASSWORD");
  }

  if (username !== "admin" || password !== "password123") {
    throw new AppError("Invalid username or password", "AUTH_INVALID_CREDENTIALS");
  }

  return { token: "fake-jwt-token" };
}

function runApp() {
  const username = "admin";
  const password = "password123";

  const result = safeExecute(() => login(username, password));

  if (!result.success) {
    console.error("Login failed:", result.message, `(code: ${result.code})`);
    return;
  }

  console.log("Login successful!");
  console.log("Token:", result.token);
}

runApp();
