import { AppError, getErrorMessage } from "@/lib/errors";

/** Shared state returned by form server actions used with `useActionState`. */
export type ActionState = {
  status: "idle" | "success" | "error";
  message?: string;
};

export const initialActionState: ActionState = { status: "idle" };

export function actionSuccess(message: string): ActionState {
  return { status: "success", message };
}

export function actionFailure(error: unknown): ActionState {
  // Only validation strings and deliberate AppErrors reach the client; raw
  // database errors stay in the server logs.
  const message =
    typeof error === "string" || error instanceof AppError
      ? getErrorMessage(error)
      : "Something went wrong. Please try again.";
  return { status: "error", message };
}
