// Input validation utilities

export function isValidEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

export function isStrongPassword(password) {
  if (!password) return false;
  return password.length >= 6;
}

export function validateUserInput(username, email, password) {
  if (!username || !email || !password) {
    return { valid: false, error: "All fields are required" };
  }

  if (!isValidEmail(email)) {
    return { valid: false, error: "Invalid email format" };
  }

  if (!isStrongPassword(password)) {
    return { valid: false, error: "Password must be at least 6 characters long" };
  }

  return { valid: true };
}
