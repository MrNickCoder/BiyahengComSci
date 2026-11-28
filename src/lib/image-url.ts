export function resolveContentImage(
  source: string | undefined,
  assetBaseUrl: string,
  repoRawBaseUrl: string,
): string | undefined {
  if (!source) return undefined;
  const value = source.trim();

  try {
    const resolved = value.startsWith("/")
      ? new URL(value.slice(1), `${repoRawBaseUrl}/`)
      : new URL(value, `${assetBaseUrl}/`);
    if (resolved.protocol === "https:" || resolved.protocol === "http:") return resolved.href;
  } catch {
    return undefined;
  }
  return undefined;
}
