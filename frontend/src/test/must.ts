/** A value a test needs to be there: throws, with no type assertion, when it is not. */
// @ts-nocheck

export function must<T>(value: T | null | undefined): T {
  if (value === null || value === undefined) throw new Error("expected a value, got none");
  return value;
}
