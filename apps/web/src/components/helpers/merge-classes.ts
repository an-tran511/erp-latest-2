/**
 * Joins class names, filtering out falsy values.
 * Reusable for building className strings from optional parts.
 */
export function mergeClasses(...parts: (string | undefined)[]): string {
  return parts.filter(Boolean).join(" ");
}
