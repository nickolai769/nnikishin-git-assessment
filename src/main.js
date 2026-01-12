// Main application entry point with data validation

import { validateUserInput } from './utils.js';

function runApp() {
  const username = "admin";
  const email = "admin@example.com";
  const password = "password123";

  const validation = validateUserInput(username, email, password);

  if (!validation.valid) {
    console.error("Validation failed:", validation.error);
    return;
  }

  console.log("Validation successful!");
  console.log("User input is valid and ready for processing.");
}

runApp();
