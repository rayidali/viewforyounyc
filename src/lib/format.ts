/** Small text helpers that are safe to use in the browser too. */

/** "Chloe" stays "Chloe", "anthara" becomes "Anthara". */
export function displayName(name: string): string {
  return name.charAt(0).toUpperCase() + name.slice(1);
}
