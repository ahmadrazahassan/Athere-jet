export type ClassValue = string | false | null | undefined;

/** Tiny className joiner — keeps conditional classes readable. */
export function cn(...classes: ClassValue[]): string {
  return classes.filter(Boolean).join(" ");
}
