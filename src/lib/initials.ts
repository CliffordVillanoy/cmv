/** Up to two capital letters from a provider name, for the missing-logo fallback. */
export const initials = (provider: string) =>
  provider
    .split(/\s+/)
    .filter((w) => /^[A-Za-z]/.test(w))
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join("");
