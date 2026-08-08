export function reportError(error: unknown) {
  if (typeof window === "undefined") return;

  const message =
    error instanceof Error ? error.message : String(error ?? "Unknown error");
  const stack = error instanceof Error ? error.stack : undefined;

  console.error("Runtime error:", message, stack ? `\n${stack}` : "");
}
