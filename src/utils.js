// Authentication utilities

export function validateCredentials(username, password) {
  if (!username || !password) {
    return { valid: false, error: "Username and password are required" };
  }

  if (password.length < 6) {
    return { valid: false, error: "Password must be at least 6 characters long" };
  }

  return { valid: true };
}

export function login(username, password) {
  const validation = validateCredentials(username, password);

  if (!validation.valid) {
    throw new Error(validation.error);
  }

  // Simulated authentication logic
  if (username === "admin" && password === "password123") {
    return { success: true, token: "fake-jwt-token" };
  }

  throw new Error("Invalid username or password");
}
