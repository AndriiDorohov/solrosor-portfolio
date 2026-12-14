"""Synthetic, read-only community notices for the portfolio demo."""

from dataclasses import dataclass


@dataclass(frozen=True)
class Notice:
    slug: str
    locale: str
    title: str
    summary: str
    published: bool = True


NOTICES = (
    Notice("welcome", "uk", "Ласкаво просимо", "Демонстраційна новина спільноти."),
    Notice("welcome", "sv", "Välkommen", "Ett exempel på en föreningsnyhet."),
    Notice("meeting", "uk", "Зустріч спільноти", "Вигаданий приклад події."),
    Notice("meeting", "sv", "Gemenskapsträff", "Ett påhittat evenemang."),
    Notice("draft", "uk", "Чернетка", "Не для публікації.", False),
)


def published_notices(locale: str) -> list[Notice]:
    if locale not in {"uk", "sv"}:
        raise ValueError("Unsupported locale")
    return [notice for notice in NOTICES if notice.published and notice.locale == locale]
