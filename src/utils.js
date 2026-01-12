// Error handling utilities

export class AppError extends Error {
  constructor(message, code) {
    super(message);
    this.name = "AppError";
    this.code = code;
  }
}

export function handleError(error) {
  if (error instanceof AppError) {
    return {
      success: false,
      message: error.message,
      code: error.code
    };
  }

  return {
    success: false,
    message: "Unexpected error occurred",
    code: "UNKNOWN_ERROR"
  };
}

export function safeExecute(fn) {
  try {
    return fn();
  } catch (error) {
    return handleError(error);
  }
}
