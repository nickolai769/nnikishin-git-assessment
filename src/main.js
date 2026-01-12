// Main application entry point

import { login } from './utils.js';

function runApp() {
  const username = "admin";
  const password = "password123";

  try {
    const result = login(username, password);
    console.log("Login successful!");
    console.log("Token:", result.token);
  } catch (error) {
    console.error("Login failed:", error.message);
  }
}

runApp();
