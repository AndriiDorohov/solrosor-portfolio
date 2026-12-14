"""Standalone illustration of locale-aware public content resolution."""

from dataclasses import dataclass
import json
import sys


@dataclass(frozen=True)
class Page:
    locale: str
    slug: str
    title: str
    published: bool


PAGES = (
    Page("uk", "about", "Про проєкт", True),
    Page("sv", "about", "Om projektet", True),
    Page("uk", "draft", "Чернетка", False),
    Page("sv", "guide", "Exempelguide", True),
)


def resolve(locale: str, slug: str) -> dict[str, object] | None:
    """Return only a matching published page; never fall back across locales."""
    if locale not in {"uk", "sv"}:
        return None
    for page in PAGES:
        if page.locale == locale and page.slug == slug and page.published:
            return {"locale": page.locale, "slug": page.slug, "title": page.title}
    return None


def main(args: list[str]) -> int:
    if len(args) != 2:
        print("Usage: python3 content.py <uk|sv> <slug>", file=sys.stderr)
        return 2
    result = resolve(*args)
    print(json.dumps(result, ensure_ascii=False))
    return 0 if result is not None else 1


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
