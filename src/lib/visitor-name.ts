export function normalizeVisitorName(value: string): string | null {
  const name = value.trim().replace(/\s+/g, " ");
  return name.length >= 2 && name.length <= 60 ? name : null;
}
