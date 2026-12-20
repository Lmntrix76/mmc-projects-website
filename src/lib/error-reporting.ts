// Reports uncaught render errors to the browser console.
// Wire this up to your own error-tracking service (Sentry, etc.) if desired.

export function reportAppError(error: unknown, context: Record<string, unknown> = {}) {
  if (typeof window === "undefined") return;
  console.error("Unhandled application error:", error, {
    route: window.location.pathname,
    ...context,
  });
}
