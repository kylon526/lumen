export function canonicalize(code: string) {
  return code.replace(/\s+/g, " ").trim();
}
