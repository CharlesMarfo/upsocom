"use client";

/** A submit button that asks for confirmation before running its server action. */
export function ConfirmAction({
  action,
  confirmText,
  children,
  className,
}: {
  action: (formData: FormData) => void | Promise<void>;
  confirmText: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <button
      type="submit"
      formAction={action}
      onClick={(event) => {
        if (!window.confirm(confirmText)) {
          event.preventDefault();
        }
      }}
      className={className}
    >
      {children}
    </button>
  );
}
