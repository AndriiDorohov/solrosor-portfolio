export type Locale = "uk" | "sv";
export type PublicPage = Readonly<{
  locale: Locale;
  slug: string;
  title: string;
}>;

export type ContentResult =
  | { kind: "found"; page: PublicPage }
  | { kind: "missing" }
  | { kind: "invalid" };

export function decodeContent(
  payload: unknown,
  locale: Locale,
  slug: string,
): ContentResult {
  if (payload === null) return { kind: "missing" };
  if (typeof payload !== "object" || Array.isArray(payload)) {
    return { kind: "invalid" };
  }
  const data = payload as Record<string, unknown>;
  if (
    !Object.hasOwn(data, "locale") ||
    !Object.hasOwn(data, "slug") ||
    !Object.hasOwn(data, "title") ||
    Object.keys(data).length !== 3 ||
    data.locale !== locale ||
    data.slug !== slug ||
    typeof data.title !== "string" ||
    data.title.trim().length === 0
  ) {
    return { kind: "invalid" };
  }
  return { kind: "found", page: { locale, slug, title: data.title } };
}
