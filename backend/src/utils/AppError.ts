/**
 * Application-specific error type for controlled failures.
 * Using a custom error class allows the error middleware to distinguish operational errors from programming bugs.
 */

export class AppError extends Error {
  public readonly statusCode: number;
  public readonly isOperational: boolean;

  /**
   * Creates a new AppError with an HTTP status code and message.
   * The `isOperational` flag lets us decide how much detail to expose to clients.
   */
  constructor(message: string, statusCode = 500, isOperational = true) {
    super(message);
    this.statusCode = statusCode;
    this.isOperational = isOperational;
    Object.setPrototypeOf(this, new.target.prototype);
    Error.captureStackTrace(this, this.constructor);
  }
}

