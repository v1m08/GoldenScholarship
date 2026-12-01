"use client";

import Link, { useLinkStatus } from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useDeferredValue, useEffect, useId, useMemo, useRef, useState, useSyncExternalStore, Fragment } from "react";
import { BuddyStage, type Cue } from "@/components/Buddy";
import { ReportBox } from "@/components/Report";
import { SchoolJump } from "@/components/SchoolJump";
import { analyticsId, track } from "@/lib/analytics";
import { PAGE_SIZE } from "@/lib/config";
import { majorOf, suggestMajors, type MajorChoice } from "@/lib/majors";
import { daysBetween, localToday, pacificToday } from "@/lib/day";
import { useMediaQuery, useSaved } from "@/lib/hooks";
import {
  ABOUT,
  ABOUT_STORAGE_KEY,
  DUES,
  FIELDS,
  FRESH_FLAG_KEY,
  GPAS,
  GRADES,
  NO_FILTERS,
  LIST_STATE_KEY,
  SAVED_STORAGE_KEY,
  type ListState,
  SORTS,
  STATES,
  activeCount,
  defaultSort,
  filtersQuery,
  parseFilters,
  type Filters,
  type Sort,
  type Status,
} from "@/lib/profile";
import {
  decodeRows,
  filterRows,
  scholarshipPath,
  type Result,
  type Row,
  type Shown,
} from "@/lib/rows";

const STATUS_LABEL: Record<Status, string> = {
  open: "Open",
  undated: "No date listed",
  closed: "Closed",
};
const STATUS_ORDER: Status[] = ["open", "undated", "closed"];
const LOADING_LINES = [
  "Reading every listing…",
  "Checking who can apply…",
  "Sorting by deadline…",
];
const MIN_LOADING_MS = 2200;

// Nothing changes the date while a page is open, so there is nothing to listen for.
const never = () => () => {};
function shortDate(iso: string, withYear = false): string {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    ...(withYear ? { year: "numeric" } : {}),
    timeZone: "UTC",
  });
}
function money(s: Shown): string | null {
  const fmt = (n: number) => `$${Math.round(n).toLocaleString("en-US")}`;
  const per = s.perYear ? "/yr" : "";
  if (s.awardMin && s.awardMax && s.awardMin !== s.awardMax)
    return `${fmt(s.awardMin)}–${fmt(s.awardMax)}${per}`;
  const one = s.awardMax || s.awardMin;
  return one ? `${fmt(one)}${per}` : null;
}

// A dropdown styled as a pill. Filled blue when it is narrowing the list.
function Pick({
  label,
  value,
  options,
  onChange,
  plain = false,
}: {
  label: string;
  value: string;
  options: { v: string; label: string }[];
  onChange: (v: string) => void;
  // For controls that order the list instead of narrowing it.
  plain?: boolean;
}) {
  const lit = Boolean(value) && !plain;
  return (
    <span className={`relative inline-flex ${plain ? "" : "max-sm:flex"}`}>
      <select
        aria-label={label}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={`press min-h-11 cursor-pointer appearance-none rounded-full border py-2 pl-4 pr-8 text-sm font-medium outline-none focus-visible:ring-4 focus-visible:ring-blue/25 sm:min-h-0 ${plain ? "" : "max-sm:w-full"} ${
          lit
            ? "border-blue bg-blue text-white"
            : "border-hair bg-sheet hover:border-ink"
        }`}
      >
        {!plain && <option value="">{label}</option>}
        {options.map((o) => (
          <option key={o.v} value={o.v}>
            {o.label}
          </option>
        ))}
      </select>
      <svg
        viewBox="0 0 20 20"
        className={`pointer-events-none absolute right-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 ${lit ? "text-white" : ""}`}
        aria-hidden="true"
      >
        <path
          d="M5 7.5 10 12.5 15 7.5"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  );
}

/**
 * "Your major": a box to type in, in place of a long menu. Typing "ee" offers
 * electrical engineering, "cs" computer science; the broad fields are offered
 * too, for a student whose major is not listed or who wants the whole field.
 */
function MajorBox({ field, major, onPick }: { field: string; major: string; onPick: (field: string, major: string) => void }) {
  const listId = useId();
  const input = useRef<HTMLInputElement>(null);
  const picked = majorOf(major)?.label ?? FIELDS.find((f) => f.v === field)?.label ?? "";
  const [typed, setTyped] = useState<string | null>(null); // null = not editing
  const [at, setAt] = useState(0);
  const open = typed !== null;
  const choices = open ? suggestMajors(typed, FIELDS) : [];
  const lit = Boolean(picked) && !open;

  function choose(c: MajorChoice) {
    onPick(c.field, c.major);
    setTyped(null);
    input.current?.blur();
  }

  return (
    <span className="relative inline-flex max-sm:order-first max-sm:col-span-2 max-sm:flex">
      <input
        ref={input}
        type="text"
        role="combobox"
        aria-label="Your major"
        aria-expanded={open}
        aria-controls={listId}
        aria-autocomplete="list"
        aria-activedescendant={open && choices[at] ? `${listId}-${at}` : undefined}
        autoComplete="off"
        autoCapitalize="off"
        spellCheck={false}
        placeholder="Your major (try CS or EE)"
        value={open ? typed : picked}
        onFocus={() => {
          setTyped("");
          setAt(0);
        }}
        onChange={(e) => {
          setTyped(e.target.value);
          setAt(0);
        }}
        // Lets a tap on a choice land before the list closes.
        onBlur={() => window.setTimeout(() => setTyped(null), 120)}
        onKeyDown={(e) => {
          if (e.key === "ArrowDown") {
            e.preventDefault();
            setAt((i) => Math.min(i + 1, choices.length - 1));
          } else if (e.key === "ArrowUp") {
            e.preventDefault();
            setAt((i) => Math.max(i - 1, 0));
          } else if (e.key === "Enter") {
            e.preventDefault();
            if (choices[at]) choose(choices[at]);
          } else if (e.key === "Escape") {
            setTyped(null);
            input.current?.blur();
          }
        }}
        className={`min-h-11 w-full rounded-full border py-2 pl-4 text-sm font-medium outline-none placeholder:font-normal focus-visible:ring-4 focus-visible:ring-blue/25 sm:min-h-0 sm:w-60 ${
          lit ? "border-blue bg-blue pr-9 text-white" : "border-hair bg-sheet pr-4 placeholder:text-soft hover:border-ink focus:border-blue"
        }`}
      />
      {lit && (
        <button
          type="button"
          aria-label="Clear your major"
          onClick={() => onPick("", "")}
          className="absolute right-0 top-0 flex h-full w-9 items-center justify-center rounded-full text-white"
        >
          <svg viewBox="0 0 20 20" className="h-3.5 w-3.5" aria-hidden="true">
            <path d="M5 5l10 10M15 5L5 15" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
          </svg>
        </button>
      )}
      {open && (
        <ul
          id={listId}
          role="listbox"
          aria-label="Majors"
          className="absolute left-0 top-full z-30 mt-1.5 max-h-72 w-full min-w-64 overflow-auto rounded-2xl border border-hair bg-sheet py-1.5 shadow-lg"
        >
          {choices.map((c, i) => (
            <li
              key={`${c.field}-${c.major}`}
              id={`${listId}-${i}`}
              role="option"
              aria-selected={i === at}
              // Before the input's blur, so the tap is not lost.
              onMouseDown={(e) => {
                e.preventDefault();
                choose(c);
              }}
              onMouseEnter={() => setAt(i)}
              className={`flex cursor-pointer items-baseline justify-between gap-3 px-4 py-2.5 text-sm sm:py-2 ${i === at ? "bg-blue-soft" : ""}`}
            >
              <span className="font-medium">{c.label}</span>
              {c.broad && <span className="shrink-0 font-mono text-[11px] uppercase tracking-wider text-soft">whole field</span>}
            </li>
          ))}
          {choices.length === 0 && (
            <li className="px-4 py-2.5 text-sm text-soft">No major by that name yet. Try the broader field, like Engineering.</li>
          )}
        </ul>
      )}
    </span>
  );
}

function Toggle({
  on,
  onClick,
  children,
}: {
  on: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      aria-pressed={on}
      onClick={onClick}
      className={`press inline-flex min-h-11 items-center justify-center gap-1.5 rounded-full border px-4 py-2 text-sm font-medium sm:min-h-0 ${
        on
          ? "border-blue bg-blue text-white"
          : "border-hair bg-sheet hover:border-ink"
      }`}
    >
      {/* A tick, so "on" does not rest on colour alone. */}
      {on && (
        <svg viewBox="0 0 20 20" className="h-3.5 w-3.5 shrink-0" aria-hidden="true">
          <path d="M4.5 10.5 8.5 14.5 15.5 6" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )}
      {children}
    </button>
  );
}

// "About you": an optional checklist in a small panel. Choices stay out of the
// address and out of analytics ("ph-no-capture" covers session recordings);
// they are saved only alongside an email the student chooses to leave.
function About({
  value,
  only,
  onChange,
}: {
  value: string;
  only: boolean;
  onChange: (me: string, only: boolean) => void;
}) {
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const picked = value ? value.split(",") : [];

  useEffect(() => {
    if (!open) return;
    const away = (e: PointerEvent) => {
      if (!box.current?.contains(e.target as Node)) setOpen(false);
    };
    const esc = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("pointerdown", away);
    document.addEventListener("keydown", esc);
    return () => {
      document.removeEventListener("pointerdown", away);
      document.removeEventListener("keydown", esc);
    };
  }, [open]);

  const flip = (v: string) => {
    const next = ABOUT.filter((a) =>
      a.v === v ? !picked.includes(v) : picked.includes(a.v),
    ).map((a) => a.v);
    onChange(next.join(","), next.length > 0 && only);
  };
  const lit = picked.length > 0;

  return (
    <div ref={box} className="ph-no-capture relative z-20 inline-flex max-sm:flex">
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
        className={`press inline-flex min-h-11 items-center justify-between gap-2 rounded-full border py-2 pl-4 pr-3 text-sm font-medium outline-none focus-visible:ring-4 focus-visible:ring-blue/25 max-sm:w-full sm:min-h-0 ${
          lit
            ? "border-blue bg-blue text-white"
            : "border-hair bg-sheet hover:border-ink"
        }`}
      >
        About you{lit ? ` (${picked.length})` : ""}
        <svg viewBox="0 0 20 20" className="h-3.5 w-3.5" aria-hidden="true">
          <path
            d="M5 7.5 10 12.5 15 7.5"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>
      {open && (
        <div className="absolute left-0 top-full mt-2 w-72 max-w-[86vw] rounded-2xl border border-hair bg-sheet p-3 shadow-[0_12px_32px_-12px_rgba(13,19,38,0.35)]">
          <div className="flex flex-wrap gap-1.5">
            {ABOUT.map((a) => {
              const on = picked.includes(a.v);
              return (
                <button
                  key={a.v}
                  type="button"
                  aria-pressed={on}
                  onClick={() => flip(a.v)}
                  className={`press rounded-full border px-3 py-2 text-sm font-medium sm:py-1.5 ${
                    on
                      ? "border-blue bg-blue text-white"
                      : "border-hair hover:border-ink"
                  }`}
                >
                  {a.label}
                </button>
              );
            })}
          </div>
          {lit && (
            <label className="mt-3 flex cursor-pointer items-center gap-2 border-t border-hair px-1 pt-3 text-sm font-medium">
              <input
                type="checkbox"
                checked={only}
                onChange={(e) => onChange(value, e.target.checked)}
                className="h-4 w-4 accent-blue"
              />
              Only show ones made for me
            </label>
          )}
        </div>
      )}
    </div>
  );
}

// Shown inside a scholarship's link from the tap until its page arrives, so a
// tap is answered at once: a bar across the top of the screen and a spinner by the name.
function Opening() {
  const { pending } = useLinkStatus();
  if (!pending) return null;
  return (
    <>
      <span className="nav-bar fixed inset-x-0 top-0 z-50 h-1 origin-left bg-blue" aria-hidden="true" />
      <span role="status" className="ml-2 inline-block h-3.5 w-3.5 animate-spin rounded-full border-2 border-blue border-t-transparent align-[-1px]">
        <span className="sr-only">Opening…</span>
      </span>
    </>
  );
}

// The clock, read only from event handlers.
const nowMs = () => Date.now();

/**
 * A list of scholarships with filters on top.
 *
 * The page arrives with the first screen already rendered. This then loads
 * the list's full data file once and does all filtering, sorting and paging
 * in the browser, so every change is instant and nothing waits on a server.
 */
export function Explorer({
  unitid,
  school,
  sources,
  initial,
  initialStatus = "open",
  other,
  extra,
  fourYear,
  base: listBase,
}: {
  // The school's id, or 0 for the list that is open to students at any school.
  unitid: number;
  school: string;
  // Data files to load, first screen's file first.
  sources: string[];
  // The first screen, worked out on the server.
  initial: Result;
  // The tab the server chose because it is the first with anything in it.
  initialStatus?: Status;
  // The neighbouring list to offer: the any-school list from a school.
  other?: { href: string; label: string };
  // On a school's page: the data files of scholarships open to any school,
  // shown underneath the school's own.
  extra?: string[];
  // On a school's page: whether it is a four-year school.
  fourYear?: boolean;
  // Where this list lives, for links to each scholarship's own page.
  base: string;
}) {
  const params = useSearchParams();
  const router = useRouter();
  const uid = useId();
  const small = useMediaQuery("(max-width: 640px)");
  const { ids: savedIds, toggle: toggleSaved } = useSaved(SAVED_STORAGE_KEY);

  const [filters, setFilters] = useState<Filters>(() => {
    const f = parseFilters((k) => params.get(k));
    return params.get("status") ? f : { ...f, status: initialStatus };
  });
  // The visitor's own date, so "today" and "3d" match their calendar. The server
  // cannot know it, so the first paint uses US Pacific time and corrects itself.
  const today = useSyncExternalStore(never, localToday, pacificToday);
  // Everything loaded so far, and whether every file has arrived.
  const [rows, setRows] = useState<Row[] | null>(null);
  const [complete, setComplete] = useState(false);
  const [visible, setVisible] = useState(PAGE_SIZE);
  // Straight from the questions: play the loading screen once.
  const [loading, setLoading] = useState(() => {
    try {
      if (sessionStorage.getItem(FRESH_FLAG_KEY)) {
        sessionStorage.removeItem(FRESH_FLAG_KEY);
        return true;
      }
    } catch {
      // No session storage: skip the loading screen.
    }
    return false;
  });
  const [lineAt, setLineAt] = useState(0);
  const [cue, setCue] = useState<Cue>({
    id: 0,
    mood: "wave",
    say: "Filter away.",
  });
  const cueId = useRef(0);
  const mounted = useRef(0);
  const firstRun = useRef(true);
  const sentinel = useRef<HTMLDivElement>(null);
  // The one listing whose report form is open.
  const [reporting, setReporting] = useState<string | null>(null);
  // On a phone the filters stay folded behind one button until asked for.
  const [filtersOpen, setFiltersOpen] = useState(false);
  // The view last recorded in analytics, so the same one is never recorded twice.
  const tracked = useRef<string | null>(null);
  const resumed = useRef(false);

  // "About you" lives in this browser only, never in the address, so it is
  // picked up after the page has matched what the server sent.
  useEffect(() => {
    const t = setTimeout(() => {
      try {
        const stored = localStorage.getItem(ABOUT_STORAGE_KEY);
        const known = (stored ?? "").split(",");
        const me = ABOUT.filter((a) => known.includes(a.v)).map((a) => a.v).join(",");
        // Having answered at all, even with nothing picked, lets group-only scholarships be ruled out.
        if (stored !== null)
          setFilters((f) => ({ ...f, me, asked: true, sort: f.sort === defaultSort(f) ? defaultSort({ ...f, me }) : f.sort }));
      } catch {
        // No storage: start with nothing picked.
      }
    }, 0);
    return () => clearTimeout(t);
  }, []);

  // Coming back from a scholarship's page: pick up the list where it was left.
  const resumeAt = useRef<number | null>(null);
  useEffect(() => {
    const t = setTimeout(() => {
      try {
        const s = JSON.parse(sessionStorage.getItem(LIST_STATE_KEY) ?? "null") as ListState | null;
        if (!s || s.path !== window.location.pathname + window.location.search || Date.now() - s.t > 30 * 60_000) return;
        // Used once, so a later fresh visit starts at the top.
        sessionStorage.removeItem(LIST_STATE_KEY);
        // Back from a scholarship's page: the same view, already recorded.
        resumed.current = true;
        resumeAt.current = s.y;
        setVisible(Math.max(PAGE_SIZE, s.visible));
        if (s.loose || s.only) setFilters((f) => ({ ...f, loose: s.loose, only: s.only }));
      } catch {
        // No session storage: the list simply starts at the top.
      }
    }, 0);
    return () => clearTimeout(t);
  }, []);
  // The scroll waits for the full list, since the first screen is only 50 rows long.
  useEffect(() => {
    if (!rows || resumeAt.current === null) return;
    const y = resumeAt.current;
    // The list grows as it renders; keep trying until the page is tall enough to reach the spot.
    let tries = 0;
    const timer = setInterval(() => {
      tries += 1;
      window.scrollTo(0, y);
      if (Math.abs(window.scrollY - y) < 8 || tries >= 25) {
        resumeAt.current = null;
        clearInterval(timer);
      }
    }, 80);
    return () => clearInterval(timer);
  }, [rows, visible, complete]);

  function remember(id: string) {
    try {
      const state: ListState = {
        id,
        path: window.location.pathname + window.location.search,
        visible,
        y: window.scrollY,
        loose: filters.loose,
        only: filters.only,
        t: nowMs(),
      };
      sessionStorage.setItem(LIST_STATE_KEY, JSON.stringify(state));
    } catch {
      // Without it the back button returns to the top of the list.
    }
  }

  // Load the data files one after another, showing each as soon as it lands.
  const sourceKey = sources.join(",");
  const extraKey = (extra ?? []).join(",");
  useEffect(() => {
    let live = true;
    mounted.current = Date.now();
    (async () => {
      const all: Row[] = [];
      for (const url of sourceKey.split(",")) {
        try {
          const res = await fetch(url);
          if (res.ok) all.push(...decodeRows(await res.json()));
        } catch {
          // A missing file just means fewer rows; the first screen is already on the page.
        }
        if (!live) return;
        setRows([...all]);
      }
      for (const url of extraKey ? extraKey.split(",") : []) {
        try {
          const res = await fetch(url);
          if (res.ok) all.push(...decodeRows(await res.json()).map((r) => ({ ...r, any: true })));
        } catch {
          // The school's own list still stands.
        }
        if (!live) return;
        setRows([...all]);
      }
      if (live) setComplete(true);
    })();
    return () => {
      live = false;
    };
  }, [sourceKey, extraKey]);

  // Filters without the tab, then the tab only when it differs from the
  // server's default, so a plain visit keeps a clean address.
  const base = filtersQuery({ ...filters, status: "open" });
  const query = [
    base,
    filters.status === initialStatus ? "" : `status=${filters.status}`,
  ]
    .filter(Boolean)
    .join("&");
  const isDefault = query === "";

  // Typing in the search box stays smooth while a big list refilters.
  const deferred = useDeferredValue(filters);
  const data: Result = useMemo(() => {
    // Until the data file lands, the server's first screen stands in.
    if (!rows) return initial;
    return filterRows(rows, deferred, savedIds, today, visible, {
      school: unitid !== 0 ? school : undefined,
      fourYear,
      merge: unitid !== 0,
    });
  }, [rows, deferred, savedIds, today, visible, initial, unitid, school, fourYear]);
  // Filters are applied but the data to apply them to is still on its way.
  const waiting = !rows && (!isDefault || filters.me !== "");

  // Keep the address in step so a filtered view can be shared, and start each new view at the top of its list.
  useEffect(() => {
    if (firstRun.current) {
      firstRun.current = false;
      return;
    }
    window.history.replaceState(
      null,
      "",
      query ? `?${query}` : window.location.pathname,
    );
    const t = setTimeout(() => setVisible(PAGE_SIZE), 0);
    return () => clearTimeout(t);
  }, [query]);

  // The buddy reports the result once things settle, and the change is recorded.
  const total = data.total;
  useEffect(() => {
    // Wait for the count to catch up with the filters, so an in-between total is never reported.
    if (!rows || deferred !== filters || (isDefault && !filters.me && cueId.current === 0)) return;
    const t = setTimeout(() => {
      // Recorded once per change of filters: not for a return to the same list,
      // and not when only the count moved (a data file landing, a star).
      const view = `${query}|${filters.only}|${Boolean(filters.me)}`;
      if (resumed.current) {
        resumed.current = false;
        tracked.current = view;
      }
      if (tracked.current !== view) {
        tracked.current = view;
        track("list_filtered", {
          unitid,
          results: total,
          filters: query || "none",
        });
      }
      cueId.current += 1;
      setCue(
        total === 0
          ? {
              id: cueId.current,
              mood: "confused",
              say: "Nothing. Loosen a filter?",
            }
          : {
              id: cueId.current,
              mood: "happy",
              say: `${total.toLocaleString("en-US")} for you!`,
            },
      );
    }, 350);
    return () => clearTimeout(t);
    // Reports once per settled view, not on every keystroke's intermediate total.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [query, filters.me, filters.only, total, Boolean(rows), deferred === filters]);

  // The loading screen stays long enough to read, and never longer than the data takes plus that.
  useEffect(() => {
    if (!loading) return;
    const tick = setInterval(
      () => setLineAt((i) => (i + 1) % LOADING_LINES.length),
      750,
    );
    const done = rows
      ? setTimeout(
          () => setLoading(false),
          Math.max(0, MIN_LOADING_MS - (Date.now() - mounted.current)),
        )
      : undefined;
    const giveUp = setTimeout(() => setLoading(false), 8000);
    return () => {
      clearInterval(tick);
      clearTimeout(done);
      clearTimeout(giveUp);
    };
  }, [loading, rows]);

  // More rows appear as the reader nears the end of the list.
  const hasMore = Boolean(rows) && data.rows.length < data.total;
  useEffect(() => {
    const el = sentinel.current;
    if (!el || !hasMore) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting))
          setVisible((v) => v + PAGE_SIZE);
      },
      { rootMargin: "600px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [hasMore, data.rows.length]);

  const set = (patch: Partial<Filters>) => {
    if ("me" in patch) {
      try {
        localStorage.setItem(ABOUT_STORAGE_KEY, patch.me ?? "");
      } catch {
        // Not saved for next time; it still applies now.
      }
    }
    setFilters((f) => {
      const next = { ...f, ...patch, ...("me" in patch ? { asked: true } : {}) };
      // A major belongs to its field, so it goes when the field changes.
      if ("f" in patch && !("mj" in patch)) next.mj = "";
      // Moving between the automatic orders follows the filters, unless a sort was picked by hand.
      if (!("sort" in patch) && f.sort === defaultSort(f))
        next.sort = defaultSort(next);
      return next;
    });
  };

  function more() {
    setVisible((v) => v + PAGE_SIZE);
    track("list_more", { unitid, loaded: data.rows.length + PAGE_SIZE });
  }

  function star(id: string) {
    const nowSaved = toggleSaved(id);
    track("scholarship_saved", { scholarship_id: id, unitid, saved: nowSaved });
    cueId.current += 1;
    setCue({
      id: cueId.current,
      mood: nowSaved ? "happy" : "idle",
      say: nowSaved ? "Saved for later." : "Removed.",
    });
  }

  if (loading) {
    return (
      <div
        className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-paper px-5"
        role="status"
      >
        <p className="text-center font-display text-4xl font-bold tracking-tight sm:text-6xl">
          Digging through {school}
        </p>
        <p key={lineAt} className="step-in mt-4 font-mono text-sm text-soft">
          {LOADING_LINES[lineAt]}
        </p>
        <div className="mt-8 h-2 w-full max-w-md overflow-hidden rounded-full bg-hair">
          <div className="bar-fill h-full w-full rounded-full bg-blue" />
        </div>
        <BuddyStage
          cue={{ id: 1, mood: "run" }}
          size={small ? 120 : 160}
          className="mt-4"
        />
      </div>
    );
  }

  const active = activeCount(filters);
  const filtersId = `${uid}-filters`;
  // Everything they told us, in codes and in words, so an email can open with it.
  const emailContext = () => {
    const label = (options: { v: string; label: string }[], v: string) => options.find((o) => o.v === v)?.label ?? null;
    const picked = filters.me ? filters.me.split(",") : [];
    const about = ABOUT.filter((a) => picked.includes(a.v));
    const starred = (rows ?? []).filter((r) => savedIds.includes(r.id)).slice(0, 20);
    const labels = {
      year: label(GRADES, filters.g),
      field: majorOf(filters.mj)?.label ?? label(FIELDS, filters.f),
      gpa: label(GPAS, filters.gpa),
      need: filters.n === "y" ? "Has financial need" : filters.n === "n" ? "No financial need" : null,
      deadline: label(DUES, filters.due),
      about: about.map((a) => a.label),
      search: filters.q.trim() || null,
      only_with_amount: filters.amt,
      only_made_for_me: filters.only,
      tab: STATUS_LABEL[filters.status],
      sort: label(SORTS, filters.sort),
    };
    const summary = [
      labels.year,
      labels.field,
      labels.gpa ? `GPA ${labels.gpa}` : null,
      labels.need,
      filters.st ? (filters.st === "zz" ? "lives outside the US" : `lives in ${filters.st}`) : null,
      ...labels.about,
      labels.deadline,
      labels.search ? `searched "${labels.search}"` : null,
      unitid === 0 ? "browsing scholarships open to any school" : `at ${school}`,
      `${data.total.toLocaleString("en-US")} matches`,
      starred.length ? `saved ${savedIds.length}: ${starred.slice(0, 5).map((r) => r.name).join("; ")}` : null,
    ]
      .filter(Boolean)
      .join(" · ");
    return {
      list: unitid === 0 ? "any-school" : school,
      summary,
      labels,
      filters,
      about: about.map((a) => a.v),
      results: data.total,
      top_results: data.rows.slice(0, 5).map((r) => ({ id: r.id, name: r.name, deadline: r.deadline || null })),
      saved: savedIds.slice(0, 100),
      saved_scholarships: starred.map((r) => ({ id: r.id, name: r.name, deadline: r.deadline || null })),
      page: window.location.pathname + window.location.search,
      referrer: document.referrer || null,
      analytics_id: analyticsId(),
    };
  };
  const emailSaved = () => {
    cueId.current += 1;
    setCue({ id: cueId.current, mood: "happy", say: "You're on the list!" });
  };
  // On a phone the email box sits under this row.
  const emailAt = Math.min(5, data.rows.length - 1);

  return (
    <section className="pb-16">
      <div className="grid items-end gap-6 lg:grid-cols-12 lg:gap-10">
        <div className="flex items-center gap-3 sm:items-end sm:gap-4 lg:col-span-7">
          <BuddyStage cue={cue} size={small ? 56 : 104} quiet className="shrink-0" />
          <div className="min-w-0 sm:pb-3">
            {/* Announced when it changes, so a filter's effect is heard as well as seen. */}
            <h2 aria-live="polite" className="font-display text-[clamp(1.6rem,6vw,3.75rem)] font-extrabold leading-[0.95] tracking-[-0.03em]">
              <span className="nums text-blue">
                {data.total.toLocaleString("en-US")}
              </span>{" "}
              {filters.only
                ? "made for you"
                : filters.g ||
                    filters.gpa ||
                    filters.n ||
                    filters.f ||
                    filters.me
                  ? "match your answers"
                  : active > 0
                    ? "match"
                    : filters.status === "open"
                      ? "open now"
                      : STATUS_LABEL[filters.status].toLowerCase()}
            </h2>
            {active === 0 && unitid !== 0 && (
              <Link
                href={`/?s=${unitid}`}
                onClick={() => track("finder_started_from_school", { unitid })}
                className="mt-2 inline-block text-[15px] font-medium text-blue underline underline-offset-4"
              >
                Which fit me? 5 quick questions
              </Link>
            )}
          </div>
        </div>
        {/* On a phone this moves into the list, under the first few results. */}
        <div className="hidden pb-3 sm:block lg:col-span-5">
          <EmailBox unitid={unitid} context={emailContext} onSaved={emailSaved} />
        </div>
      </div>

      {other && (
        <p className="mt-5">
          <Link
            href={`${other.href}${base ? `?${filtersQuery({ ...filters, status: "open", saved: false })}` : ""}`}
            onClick={() => track("list_switched", { from: unitid })}
            className="press inline-flex items-center gap-2 rounded-full bg-blue-soft px-4 py-2 text-sm font-semibold text-blue hover:bg-blue hover:text-white"
          >
            {other.label} <span aria-hidden="true">→</span>
          </Link>
        </p>
      )}

      {/* Filters. Every control narrows the same list below. */}
      <div className="mt-4 flex flex-wrap items-center gap-2 sm:mt-6">
        <SchoolJump
          label={unitid === 0 ? "Find my school" : "Change school"}
          query={filtersQuery({ ...filters, status: "open", saved: false })}
        />
        {/* Phones only: one button in place of two screens of controls. */}
        <button
          type="button"
          aria-expanded={filtersOpen}
          aria-controls={filtersId}
          onClick={() => setFiltersOpen((o) => !o)}
          className={`press inline-flex min-h-11 items-center gap-2 rounded-full border py-2 pl-4 pr-3 text-sm font-semibold sm:hidden ${
            active > 0 ? "border-blue bg-blue text-white" : "border-hair bg-sheet"
          }`}
        >
          Filters{active > 0 ? ` (${active})` : ""}
          <svg viewBox="0 0 20 20" className={`h-3.5 w-3.5 transition-transform ${filtersOpen ? "rotate-180" : ""}`} aria-hidden="true">
            <path d="M5 7.5 10 12.5 15 7.5" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
        {/* From a tablet up these sit in the row above as before ("contents" removes this box). */}
        <div
          id={filtersId}
          className={`${filtersOpen ? "grid" : "hidden"} w-full grid-cols-2 items-center gap-2 max-[359px]:grid-cols-1 sm:contents`}
        >
        <Pick
          label="Any year"
          value={filters.g}
          options={GRADES}
          onChange={(g) => set({ g })}
        />
        <MajorBox field={filters.f} major={filters.mj} onPick={(f, mj) => set({ f, mj })} />
        <Pick
          label="Any GPA"
          value={filters.gpa}
          options={GPAS.filter((g) => g.v !== "x")}
          onChange={(gpa) => set({ gpa })}
        />
        <Pick
          label="Need: any"
          value={filters.n}
          options={[
            { v: "y", label: "I have financial need" },
            { v: "n", label: "No financial need" },
          ]}
          onChange={(n) => set({ n })}
        />
        <Pick
          label="Any state"
          value={filters.st}
          options={[...STATES.map(([v, label]) => ({ v, label })), { v: "zz", label: "Outside the US" }]}
          onChange={(st) => set({ st })}
        />
        <About
          value={filters.me}
          only={filters.only}
          onChange={(me, only) => set({ me, only })}
        />
        <Pick
          label="Any deadline"
          value={filters.due}
          options={DUES}
          onChange={(due) =>
            set({ due, status: due ? "open" : filters.status })
          }
        />
        <Toggle on={filters.amt} onClick={() => set({ amt: !filters.amt })}>
          Has a dollar amount
        </Toggle>
        <Toggle on={filters.strict} onClick={() => set({ strict: !filters.strict })}>
          No extra requirements
        </Toggle>
        <Toggle
          on={filters.saved}
          onClick={() => set({ saved: !filters.saved })}
        >
          Saved{savedIds.length > 0 ? ` (${savedIds.length})` : ""}
        </Toggle>
        {active > 0 && (
          <button
            type="button"
            onClick={() => {
              set({ me: "" });
              setFilters({ ...NO_FILTERS, status: filters.status });
            }}
            className="px-2 py-3 font-mono text-xs uppercase tracking-wider text-soft underline underline-offset-4 sm:py-1"
          >
            Clear
          </button>
        )}
        </div>
      </div>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-b border-hair pb-3 sm:mt-4 sm:gap-y-3">
        {/* Tabs wrap, so on a very narrow or large-text phone none runs off the edge. */}
        <div role="tablist" className="flex flex-wrap gap-1">
          {STATUS_ORDER.filter(
            (s) => data.counts[s] > 0 || s === filters.status,
          ).map((s) => (
            <button
              key={s}
              role="tab"
              aria-selected={s === filters.status}
              onClick={() => set({ status: s })}
              className={`press min-h-11 rounded-full px-2.5 py-1.5 font-mono text-xs uppercase tracking-wide sm:min-h-0 sm:px-3 sm:tracking-wider ${
                s === filters.status
                  ? "bg-ink text-white"
                  : "text-soft hover:text-ink"
              }`}
            >
              {/* The long label would push the third tab onto a second line on a phone. */}
              {s === "undated" ? (
                <>
                  No date<span className="max-sm:hidden"> listed</span>
                </>
              ) : (
                STATUS_LABEL[s]
              )}{" "}
              <span className="nums">{data.counts[s].toLocaleString("en-US")}</span>
            </button>
          ))}
        </div>
        {/* A fixed starting width, so on a narrow row this wraps below the tabs instead of being squashed. */}
        <div className="flex min-w-0 flex-1 basis-72 flex-wrap items-center justify-end gap-x-3 gap-y-2">
          <input
            type="search"
            value={filters.q}
            onChange={(e) => set({ q: e.target.value })}
            placeholder={
              unitid === 0 ? "Search a name, town or topic" : "Search names"
            }
            aria-label="Search scholarship names"
            className="min-h-11 min-w-0 flex-1 basis-36 rounded-full border border-hair bg-sheet px-4 py-2 text-sm outline-none placeholder:text-soft/60 focus:border-blue sm:min-h-0 sm:max-w-56"
          />
          <Pick
            plain
            label="Sort"
            value={filters.sort}
            options={SORTS}
            onChange={(sort) => set({ sort: sort as Sort })}
          />
        </div>
      </div>

      {rows && ((data.hidden ?? 0) > 0 || filters.loose) && (
        <p className="mt-4 text-sm text-soft">
          {filters.loose
            ? "Also showing the ones that require something you don\u2019t have, at the end."
            : `${(data.hidden ?? 0).toLocaleString("en-US")} hidden because they require something you don\u2019t have.`}{" "}
          <button
            type="button"
            onClick={() => set({ loose: !filters.loose })}
            className="-my-3 py-3 font-medium text-blue underline underline-offset-4"
          >
            {filters.loose ? "Hide them" : "Show them"}
          </button>
        </p>
      )}

      <ul
        className={`mt-4 overflow-hidden rounded-3xl border border-hair bg-sheet ${waiting ? "opacity-60" : ""}`}
      >
        {data.rows.map((s, i) => {
          const days = s.deadline ? daysBetween(today, s.deadline) : null;
          const isOpen = days !== null && days >= 0;
          const amount = money(s);
          const isSaved = savedIds.includes(s.id);
          // Where the school's own scholarships end and the any-school ones begin.
          const divides = Boolean(s.any) && !data.rows[i - 1]?.any;
          // Where the ones to apply to right away end and the ones with a requirement begin.
          const before = data.rows[i - 1];
          const catches =
            deferred.sort !== "amount" && s.needs.length > 0 && before !== undefined && before.needs.length === 0 && Boolean(before.any) === Boolean(s.any);
          return (
            <Fragment key={s.id}>
            {divides && (
              <li className="border-b border-hair bg-paper px-4 py-3 sm:px-5">
                <h3 className="font-display text-lg font-bold tracking-tight">
                  {i === 0 ? "Open to students at any school" : "More you can apply for, open to any school"}
                </h3>
                {i === 0 && unitid !== 0 && (
                  <p className="text-sm text-soft">Nothing at {school} fits these filters, but these are worth a look.</p>
                )}
              </li>
            )}
            {catches && (
              <li className="border-b border-hair bg-paper px-4 py-2.5 sm:px-5">
                <h3 className="font-mono text-xs uppercase tracking-wider text-soft">
                  {s.needs[0] === "does not fit your answers" ? "These do not fit your answers" : "More, each with a requirement to check first"}
                </h3>
              </li>
            )}
            <li
              className="row-hover flex flex-wrap gap-x-4 border-b border-hair px-4 py-3 last:border-b-0 sm:px-5 sm:py-4"
            >
              {/* On a phone: days left and the date on one line with the star, then the name at full
                  width underneath. From a tablet up: date column, name, buttons, side by side. */}
              <div className="nums order-1 flex min-w-0 flex-1 items-baseline gap-2 self-center font-mono text-sm sm:order-none sm:block sm:w-16 sm:flex-none sm:self-auto">
                {s.deadline ? (
                  <>
                    <span
                      className={`font-medium sm:block ${isOpen && days <= 14 ? "text-due" : ""}`}
                    >
                      {isOpen ? (days === 0 ? "today" : `${days}d`) : "closed"}
                    </span>
                    <span className="text-xs text-soft sm:block">
                      {shortDate(s.deadline, !isOpen)}
                    </span>
                  </>
                ) : (
                  <span className="text-xs text-soft sm:block">no date</span>
                )}
              </div>
              <div className="order-3 min-w-0 basis-full sm:order-none sm:flex-1 sm:basis-0">
                {/* The name opens this scholarship's own page; "Apply" goes straight to the official one. */}
                {/* The whole block is the link, not just the words, and it darkens the moment it is pressed.
                    The page is fetched as the finger lands, not for every row on screen. */}
                <Link
                  href={scholarshipPath(s.any ? "/scholarships" : listBase, s)}
                  prefetch={false}
                  onTouchStart={() => router.prefetch(scholarshipPath(s.any ? "/scholarships" : listBase, s))}
                  onClick={() => remember(s.id)}
                  className="group -mx-2 block rounded-xl px-2 py-1 transition-colors active:bg-blue-soft"
                >
                  <span className="text-[17px] font-semibold leading-snug underline decoration-hair decoration-2 underline-offset-4 group-hover:decoration-blue">
                    {s.name}
                  </span>
                  <Opening />
                  {s.provider && (
                    <span className="mt-0.5 block text-sm text-soft">{s.provider}</span>
                  )}
                </Link>
                {(amount || s.reasons.length > 0 || s.renewable || s.essay || s.url || (extra && !s.any)) && (
                  <p className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1.5">
                    {s.url && (
                      <a
                        href={s.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() =>
                          track("scholarship_link_clicked", {
                            scholarship_id: s.id,
                            unitid,
                            position: i + 1,
                            tab: filters.status,
                            days_left: days,
                          })
                        }
                        className="press relative rounded-full bg-ink px-3.5 py-1.5 text-xs font-semibold text-white before:absolute before:-inset-x-1 before:-inset-y-2 hover:bg-blue sm:px-3 sm:py-0.5"
                      >
                        Apply <span aria-hidden="true">↗</span>
                      </a>
                    )}
                    {extra && !s.any && (
                      <span className="rounded-full bg-[#ffe08a] px-2.5 py-0.5 text-xs font-semibold text-ink">
                        Only at {school}
                      </span>
                    )}
                    {amount && (
                      <span className="nums font-mono text-sm font-medium">
                        {amount}
                      </span>
                    )}
                    {s.reasons.map((r) => (
                      <span
                        key={r}
                        className="rounded-full bg-blue-soft px-2.5 py-0.5 text-xs font-medium text-blue"
                      >
                        {r}
                      </span>
                    ))}
                    {s.renewable && (
                      <span className="font-mono text-xs text-soft">
                        renewable
                      </span>
                    )}
                    {s.essay && (
                      <span className="font-mono text-xs text-soft">essay</span>
                    )}
                  </p>
                )}
                {s.needs.length > 0 && (
                  <p className="mt-1.5 flex flex-wrap gap-x-2 gap-y-1">
                    {s.needs.map((n) => (
                      <span key={n} title={n.length > 60 ? n : undefined} className="line-clamp-2 rounded-lg bg-[#fff1cf] px-2.5 py-0.5 text-xs font-medium text-[#6b4a00]">
                        {n === "does not fit your answers" ? n : n.startsWith("~") ? `M${n.slice(2)}` : `Requires: ${n}`}
                      </span>
                    ))}
                  </p>
                )}
              </div>
              <div className="order-2 -my-1 -mr-2 flex shrink-0 flex-col items-center self-start sm:order-none sm:my-0 sm:-mr-1">
                <button
                  type="button"
                  onClick={() => star(s.id)}
                  aria-pressed={isSaved}
                  aria-label={
                    isSaved ? `Remove ${s.name} from saved` : `Save ${s.name}`
                  }
                  className="press h-11 w-11 rounded-full hover:bg-blue-soft sm:h-9 sm:w-9"
                >
                  <svg
                    viewBox="0 0 24 24"
                    className="mx-auto h-5 w-5"
                    aria-hidden="true"
                  >
                    <path
                      d="M12 3.6l2.6 5.3 5.8.8-4.2 4.1 1 5.8-5.2-2.7-5.2 2.7 1-5.8-4.2-4.1 5.8-.8z"
                      fill={isSaved ? "#ffc93c" : "none"}
                      stroke={isSaved ? "#e0a800" : "currentColor"}
                      strokeWidth="1.8"
                      strokeLinejoin="round"
                    />
                  </svg>
                </button>
                <button
                  type="button"
                  onClick={() => setReporting(reporting === s.id ? null : s.id)}
                  aria-expanded={reporting === s.id}
                  aria-label={`Report a problem with ${s.name}`}
                  // Phones report from the scholarship's own page, which has the same button with a label.
                  title="Report a problem"
                  className={`press hidden h-8 w-9 rounded-full hover:bg-blue-soft sm:block ${reporting === s.id ? "text-due" : "text-soft/70 hover:text-ink"}`}
                >
                  <svg
                    viewBox="0 0 24 24"
                    className="mx-auto h-4 w-4"
                    aria-hidden="true"
                  >
                    <path
                      d="M6 21V4m0 1h11l-2.2 4L17 13H6"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </button>
              </div>
              {reporting === s.id && (
                <ReportBox
                  id={s.id}
                  name={s.name}
                  unitid={s.any ? 0 : unitid}
                  onClose={() => setReporting(null)}
                  onSent={() => {
                    cueId.current += 1;
                    setCue({
                      id: cueId.current,
                      mood: "happy",
                      say: "Thanks, I'll check it.",
                    });
                  }}
                />
              )}
            </li>
            {i === emailAt && (
              <li className="border-b border-hair bg-paper px-3 py-3 last:border-b-0 sm:hidden">
                <EmailBox unitid={unitid} context={emailContext} onSaved={emailSaved} />
              </li>
            )}
            </Fragment>
          );
        })}
        {data.rows.length === 0 && (
          <li className="px-5 py-10 text-center text-soft">
            {filters.saved && savedIds.length === 0
              ? "Nothing saved yet. Tap a star to keep one for later."
              : filters.q.trim()
                ? `Sorry, we couldn\u2019t find a scholarship for \u201c${filters.q.trim()}\u201d right now. Try a different word, or loosen a filter.`
                : "Sorry, nothing fits all of those at the moment. Try loosening a filter and more will show up."}
            {active > 0 && !(filters.saved && savedIds.length === 0) && (
              <span className="mt-3 block">
                <button
                  type="button"
                  onClick={() => {
                    set({ me: "" });
                    setFilters({ ...NO_FILTERS, status: filters.status });
                  }}
                  className="press rounded-full border border-hair bg-paper px-4 py-2 text-sm font-semibold text-ink hover:border-ink"
                >
                  Clear all filters
                </button>
              </span>
            )}
          </li>
        )}
      </ul>

      <div
        ref={sentinel}
        className="mt-4 flex flex-wrap items-center justify-between gap-3"
      >
        <p className="nums font-mono text-xs text-soft">
          {data.rows.length.toLocaleString("en-US")} of {data.total.toLocaleString("en-US")}
          {rows && !complete && " · loading the rest…"}
        </p>
        {hasMore && (
          <button
            type="button"
            onClick={more}
            className="press rounded-full border border-ink px-6 py-2.5 font-display font-bold hover:bg-ink hover:text-white"
          >
            Show more
          </button>
        )}
      </div>
    </section>
  );
}

// Optional, and offered only after the student has seen their list. One line:
// the placeholder says what it is for.
function EmailBox({
  unitid,
  context,
  onSaved,
}: {
  unitid: number;
  // Everything known about what this student is looking for, saved with the address.
  context: () => Record<string, unknown>;
  onSaved: () => void;
}) {
  // Two copies exist (one per screen size), so each needs its own id.
  const id = useId();
  const [email, setEmail] = useState("");
  const [website, setWebsite] = useState("");
  const [state, setState] = useState<
    "idle" | "busy" | "done" | "error" | "off"
  >("idle");

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setState("busy");
    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ email, unitid, website, context: context() }),
      });
      if (res.ok) {
        setState("done");
        track("email_subscribed", { unitid });
        onSaved();
      } else {
        // 503 means signups are not switched on yet; never pretend it saved.
        setState(res.status === 503 ? "off" : "error");
        track("email_subscribe_failed", { unitid, status: res.status });
      }
    } catch {
      setState("error");
    }
  }

  if (state === "done") {
    return (
      <p className="rounded-full bg-blue-soft px-5 py-3 text-center font-medium">
        You&rsquo;re in.
      </p>
    );
  }

  return (
    <form onSubmit={submit} noValidate>
      <div className="flex gap-2 rounded-full bg-blue-soft p-1.5">
        <label htmlFor={id} className="sr-only">
          Your email, for updates that fit you
        </label>
        <input
          id={id}
          type="email"
          inputMode="email"
          autoComplete="email"
          placeholder="Email for updates that fit you"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="min-h-11 min-w-0 flex-1 rounded-full border-2 border-transparent bg-sheet px-4 py-2 outline-none placeholder:text-soft/70 focus:border-blue"
        />
        <input
          type="text"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
          className="hidden"
        />
        <button
          type="submit"
          disabled={state === "busy"}
          className="press rounded-full bg-blue px-5 py-2 font-display font-bold text-white hover:bg-ink disabled:opacity-60"
        >
          {state === "busy" ? "…" : "Send"}
        </button>
      </div>
      {state === "error" && (
        <p className="mt-2 px-4 text-sm font-medium text-due">
          That didn&rsquo;t save. Check the address and try again.
        </p>
      )}
      {state === "off" && (
        <p className="mt-2 px-4 text-sm font-medium text-due">
          Not switched on yet. Nothing was saved.
        </p>
      )}
    </form>
  );
}
