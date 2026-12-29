import Fuse from "fuse.js";
import { useEffect, useMemo, useState } from "react";
import type { SearchItem } from "../pages/search.json";

const MIN_LENGTH = 2;
const MAX_RESULTS = 12;
const SNIPPET_LENGTH = 160;
const EXAMPLES = ["timezone", "every weekday", "snooze", "permissions"];

/** Part of the text around the first word that was searched for */
function getSnippet(text: string, words: string[]) {
  const lower = text.toLowerCase();
  const positions = words.map(w => lower.indexOf(w)).filter(i => i >= 0);
  const position = positions.length > 0 ? Math.min(...positions) : 0;
  const start =
    position < 60 ? 0 : text.lastIndexOf(" ", position - 40) + 1 || 0;
  const end = start + SNIPPET_LENGTH;
  return `${start > 0 ? "…" : ""}${text.slice(start, end)}${end < text.length ? "…" : ""}`;
}

function Highlight({ text, words }: { text: string; words: string[] }) {
  if (words.length === 0) return text;
  const escaped = words.map(w => w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
  // Every second part is a match, because of the capturing group
  return text
    .split(new RegExp(`(${escaped.join("|")})`, "gi"))
    .map((part, i) =>
      i % 2 === 1 ? (
        <mark key={i} className="bg-transparent font-semibold text-accent">
          {part}
        </mark>
      ) : (
        part
      )
    );
}

export default function Search() {
  const [query, setQuery] = useState("");
  const [items, setItems] = useState<SearchItem[]>();
  const [hasFailed, setHasFailed] = useState(false);

  useEffect(() => {
    setQuery(new URLSearchParams(window.location.search).get("q") ?? "");
    fetch("/search.json")
      .then(response => {
        if (!response.ok) throw new Error(response.statusText);
        return response.json();
      })
      .then(setItems)
      .catch(() => setHasFailed(true));
  }, []);

  const fuse = useMemo(
    () =>
      new Fuse(items ?? [], {
        keys: [
          { name: "title", weight: 3 },
          { name: "heading", weight: 3 },
          { name: "text", weight: 1 },
        ],
        ignoreLocation: true,
        minMatchCharLength: MIN_LENGTH,
        threshold: 0.25,
      }),
    [items]
  );

  function handleChange(value: string) {
    setQuery(value);
    // Can be shared, but doesn't add every letter to the browser history
    const url = new URL(window.location.href);
    if (value) url.searchParams.set("q", value);
    else url.searchParams.delete("q");
    history.replaceState(history.state, "", url);
  }

  const search = query.trim();
  const isSearching = search.length >= MIN_LENGTH;
  const words = search
    .toLowerCase()
    .split(/\s+/)
    .filter(word => word.length >= MIN_LENGTH);
  const results = useMemo(
    () => (isSearching ? fuse.search(search, { limit: MAX_RESULTS }) : []),
    [fuse, search, isSearching]
  );

  let status = "";
  if (hasFailed)
    status = "The search couldn't be loaded. Try to reload the page.";
  else if (isSearching && !items) status = "Loading…";
  else if (isSearching && results.length === 0)
    status = `Nothing found for "${search}". Try fewer or different words.`;
  else if (isSearching)
    status = `${results.length}${results.length === MAX_RESULTS ? "+" : ""} result${results.length === 1 ? "" : "s"}`;

  return (
    <div role="search">
      <label className="sr-only" htmlFor="search-input">
        Search the wiki
      </label>
      <input
        id="search-input"
        type="search"
        className="block w-full rounded-lg border border-line bg-card px-4 py-3 text-base outline-none placeholder:text-muted focus:border-accent"
        placeholder="e.g. repeat every weekday"
        value={query}
        onChange={event => handleChange(event.currentTarget.value)}
        autoComplete="off"
        autoFocus
      />

      {!isSearching && !hasFailed && (
        <p className="mt-4 flex flex-wrap items-center gap-2 text-sm text-muted">
          Popular:
          {EXAMPLES.map(example => (
            <button
              key={example}
              type="button"
              className="rounded-lg border border-line px-3 py-1.5 text-ink hover:border-accent"
              onClick={() => handleChange(example)}
            >
              {example}
            </button>
          ))}
        </p>
      )}
      <p className="mt-4 text-sm text-muted empty:hidden" role="status">
        {status}
      </p>

      <ul className="mt-4 space-y-3">
        {results.map(({ item }) => (
          <li key={item.href}>
            <a
              href={item.href}
              className="block rounded-xl border border-line px-5 py-4 transition-colors hover:border-accent hover:bg-card"
            >
              <span className="font-semibold">
                {item.title}
                {item.heading && (
                  <>
                    <span className="text-muted"> › </span>
                    {item.heading}
                  </>
                )}
              </span>
              <span className="mt-1 block text-sm leading-relaxed break-words text-muted">
                <Highlight text={getSnippet(item.text, words)} words={words} />
              </span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
