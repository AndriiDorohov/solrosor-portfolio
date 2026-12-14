import { StrictMode, useEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import { decodeNotices, type Locale, type Notice } from "./contract";
import "./style.css";

const copy = {
  uk: {
    heading: "Новини спільноти", demo: "Демонстрація портфоліо · вигадані дані",
    loading: "Завантаження…", error: "Не вдалося завантажити новини.",
    empty: "Новин поки немає.", language: "Мова", retry: "Спробувати ще раз",
  },
  sv: {
    heading: "Nyheter från gemenskapen", demo: "Portföljdemo · fiktiva uppgifter",
    loading: "Laddar…", error: "Det gick inte att ladda nyheterna.",
    empty: "Inga nyheter ännu.", language: "Språk", retry: "Försök igen",
  },
} as const;

type LoadState =
  | { kind: "loading" }
  | { kind: "error" }
  | { kind: "ready"; items: Notice[] };

function Notices({ locale, onRetry }: { locale: Locale; onRetry: () => void }) {
  const [state, setState] = useState<LoadState>({ kind: "loading" });
  const [attempt, setAttempt] = useState(0);
  const t = copy[locale];
  useEffect(() => {
    const controller = new AbortController();
    setState({ kind: "loading" });
    async function load() {
      try {
        const response = await fetch(`/api/notices/${locale}/`, {
          signal: controller.signal, headers: { Accept: "application/json" },
        });
        if (!response.ok) throw new Error("Request failed");
        const items = decodeNotices(await response.json(), locale);
        if (!controller.signal.aborted) setState({ kind: "ready", items });
      } catch {
        if (!controller.signal.aborted) setState({ kind: "error" });
      }
    }
    void load();
    return () => controller.abort();
  }, [locale, attempt]);

  if (state.kind === "loading") return <p role="status">{t.loading}</p>;
  if (state.kind === "error") return (
    <div>
      <p role="alert">{t.error}</p>
      <button onClick={() => {
        onRetry();
        setAttempt(n => n + 1);
      }}>{t.retry}</button>
    </div>
  );
  if (!state.items.length) return <p role="status">{t.empty}</p>;
  return <ul className="notices">{state.items.map(item => (
    <li key={item.slug}><article><h2>{item.title}</h2><p>{item.summary}</p></article></li>
  ))}</ul>;
}

function App() {
  const heading = useRef<HTMLHeadingElement>(null);
  const [locale, setLocale] = useState<Locale>("uk");
  const t = copy[locale];
  useEffect(() => { document.documentElement.lang = locale; }, [locale]);
  return <main lang={locale}>
    <header>
      <p className="eyebrow">SOLROSOR</p>
      <p>{t.demo}</p>
      <div role="group" aria-label={t.language} className="languages">
        <button lang="uk" aria-pressed={locale === "uk"} onClick={() => setLocale("uk")}>Українська</button>
        <button lang="sv" aria-pressed={locale === "sv"} onClick={() => setLocale("sv")}>Svenska</button>
      </div>
      <h1 ref={heading} tabIndex={-1}>{t.heading}</h1>
    </header>
    <Notices key={locale} locale={locale} onRetry={() => heading.current?.focus()} />
  </main>;
}

const root = document.getElementById("root");
if (!root) throw new Error("Missing root");
createRoot(root).render(<StrictMode><App /></StrictMode>);
