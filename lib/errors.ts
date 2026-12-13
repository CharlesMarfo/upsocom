/** Shared helpers for turning unknown throws into safe, user-facing messages. */

export class AppError extends Error {
  constructor(
    message: string,
    readonly status = 500,
    readonly cause?: unknown
  ) {
    super(message);
    this.name = "AppError";
  }
}

/** Log a server-side error without leaking internals to the client. */
export function logError(scope: string, error: unknown): void {
  const detail = error instanceof Error ? (error.stack ?? error.message) : String(error);
  console.error(`[${scope}] ${detail}`);
}

/** Best-effort message for an unexpected error. Never returns a stack trace. */
export function getErrorMessage(error: unknown): string {
  if (error instanceof AppError) return error.message;
  if (typeof error === "string" && error.trim()) return error;
  if (error instanceof Error && error.message) return error.message;
  return "Something went wrong. Please try again.";
}

/** True for Postgres “relation/table does not exist” errors (schema not pushed yet). */
export function isMissingRelationError(error: unknown): boolean {
  return typeof error === "object" && error !== null && "code" in error && error.code === "42P01";
}
