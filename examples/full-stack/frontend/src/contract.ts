export type Locale = "uk" | "sv";
export type Notice = Readonly<{
  slug: string;
  locale: Locale;
  title: string;
  summary: string;
}>;

export function decodeNotices(value: unknown, locale: Locale): Notice[] {
  if (!Array.isArray(value)) throw new Error("Invalid response");
  const seen = new Set<string>();
  return value.map((item: unknown) => {
    if (item === null || typeof item !== "object" || Array.isArray(item)) {
      throw new Error("Invalid notice");
    }
    const n = item as Record<string, unknown>;
    if (Object.keys(n).length !== 4 ||
        !["slug", "locale", "title", "summary"].every(key => Object.hasOwn(n, key)) ||
        n.locale !== locale || typeof n.slug !== "string" ||
        !/^[a-z0-9-]+$/.test(n.slug) || seen.has(n.slug) ||
        typeof n.title !== "string" || !n.title.trim() ||
        typeof n.summary !== "string" || !n.summary.trim()) {
      throw new Error("Invalid notice");
    }
    seen.add(n.slug);
    return { slug: n.slug, locale, title: n.title, summary: n.summary };
  });
}
