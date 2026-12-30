import Fuse from "fuse.js";
import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent,
} from "react";
import type { SearchItem } from "../pages/search.json";

const MIN_LENGTH = 2;
const MAX_RESULTS = 12;
const SNIPPET_LENGTH = 160;
const EXAMPLES = ["timezone", "every weekday", "snooze", "permissions"];

/** Only for the page itself, not its sections. Commands are also found without the slash */
const getPageTitles = ({ title, heading }: SearchItem) =>
  heading ? [] : [title, title.replace(/^\//, "")];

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
  /** Result that is opened with enter */
  const [selected, setSelected] = useState(0);
  const input = useRef<HTMLInputElement>(null);
  const list = useRef<HTMLUListElement>(null);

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
          { name: "title", weight: 3, getFn: getPageTitles },
          { name: "heading", weight: 3 },
          // Sections still match the title of their page, but are listed below it
          {
            name: "page",
            weight: 0.5,
            getFn: ({ title, heading }) => (heading ? title : ""),
          },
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
    setSelected(0);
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

  /** The focus stays in the text field, so it's possible to keep typing */
  function handleKeyDown(event: KeyboardEvent) {
    // Enter and arrows are also used to pick characters, e.g. in Japanese
    if (event.nativeEvent.isComposing) return;
    // Phones: the search key only closes the keyboard, so the results can be read
    const isTouch = window.matchMedia("(pointer: coarse)").matches;
    if (event.key === "Enter" && isTouch && selected === 0) {
      input.current?.blur();
      return;
    }
    if (results.length === 0) return;
    const links = list.current?.querySelectorAll("a");
    if (event.key === "Enter") {
      event.preventDefault();
      links?.[selected]?.click();
      return;
    }
    const step = { ArrowDown: 1, ArrowUp: -1 }[event.key];
    if (!step) return;
    event.preventDefault();
    const next = (selected + step + results.length) % results.length;
    setSelected(next);
    links?.[next]?.scrollIntoView({ block: "nearest", behavior: "instant" });
  }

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
        ref={input}
        id="search-input"
        type="search"
        role="combobox"
        aria-autocomplete="list"
        aria-expanded={results.length > 0}
        aria-controls="search-results"
        aria-activedescendant={
          results.length > 0 ? `search-result-${selected}` : undefined
        }
        onKeyDown={handleKeyDown}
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
              onClick={() => {
                handleChange(example);
                input.current?.focus();
              }}
            >
              {example}
            </button>
          ))}
        </p>
      )}
      <div className="mt-4 flex justify-between gap-4 text-sm text-muted">
        <p role="status">{status}</p>
        {results.length > 0 && (
          <p className="hidden pointer-fine:block" aria-hidden="true">
            ↑ ↓ to select, Enter to open
          </p>
        )}
      </div>

      <ul
        ref={list}
        id="search-results"
        role="listbox"
        aria-label="Results"
        className="mt-4 space-y-3"
      >
        {results.map(({ item }, i) => (
          <li key={item.href} role="presentation">
            <a
              id={`search-result-${i}`}
              role="option"
              aria-selected={i === selected}
              href={item.href}
              onPointerMove={event => {
                // Scrolling with a finger doesn't select anything
                if (event.pointerType !== "touch") setSelected(i);
              }}
              onFocus={() => setSelected(i)}
              className="block scroll-mb-4 rounded-xl border border-line px-5 py-4 aria-selected:border-accent aria-selected:bg-card"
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
