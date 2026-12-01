"use client";

import { useId, useRef, useState } from "react";
import { majorOf, suggestMajors, type MajorChoice } from "@/lib/majors";
import { FIELDS } from "@/lib/profile";

// Offered last in the intake question, for a student with no major yet.
const UNDECIDED: MajorChoice = { field: "other", major: "", label: "Undecided or something else", broad: false };

/**
 * "Your major": a box to type in, in place of a long menu. Typing "ee" offers
 * electrical engineering, "cs" computer science; the broad fields are offered
 * too, for a student whose major is not listed or who wants the whole field.
 */
export function MajorBox({
  field,
  major,
  onPick,
  big = false,
}: {
  field: string;
  major: string;
  onPick: (field: string, major: string) => void;
  // The intake question: large, focused on arrival, its choices always in view,
  // and it offers "Undecided or something else".
  big?: boolean;
}) {
  const listId = useId();
  const input = useRef<HTMLInputElement>(null);
  const picked = majorOf(major)?.label ?? FIELDS.find((f) => f.v === field)?.label ?? "";
  const [typed, setTyped] = useState<string | null>(big ? "" : null); // null = not editing
  const [at, setAt] = useState(0);
  const open = typed !== null;
  const found = open ? suggestMajors(typed, FIELDS, big ? 6 : 7) : [];
  const choices = big ? [...found, UNDECIDED] : found;
  const lit = Boolean(picked) && !open;

  function choose(c: MajorChoice) {
    onPick(c.field, c.major);
    if (big) return;
    setTyped(null);
    input.current?.blur();
  }

  return (
    <span className={big ? "relative block text-left" : "relative inline-flex max-sm:order-first max-sm:col-span-2 max-sm:flex"}>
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
        autoFocus={big}
        placeholder={big ? "Type your major, like CS or nursing" : "Your major (try CS or EE)"}
        value={open ? typed : picked}
        onFocus={() => {
          if (big) return;
          setTyped("");
          setAt(0);
        }}
        onChange={(e) => {
          setTyped(e.target.value);
          setAt(0);
        }}
        // Lets a tap on a choice land before the list closes.
        onBlur={() => {
          if (!big) window.setTimeout(() => setTyped(null), 120);
        }}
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
          } else if (e.key === "Escape" && !big) {
            setTyped(null);
            input.current?.blur();
          }
        }}
        className={
          big
            ? "w-full rounded-2xl border-2 border-ink bg-sheet px-5 py-4 font-display text-2xl font-semibold outline-none placeholder:font-medium placeholder:text-soft/70 focus:border-blue focus:ring-4 focus:ring-blue/20"
            : `min-h-11 w-full rounded-full border py-2 pl-4 text-sm font-medium outline-none placeholder:font-normal focus-visible:ring-4 focus-visible:ring-blue/25 sm:min-h-0 sm:w-60 ${
                lit ? "border-blue bg-blue pr-9 text-white" : "border-hair bg-sheet pr-4 placeholder:text-soft hover:border-ink focus:border-blue"
              }`
        }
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
          className={
            big
              ? "mt-2 overflow-hidden rounded-2xl border border-hair bg-sheet py-1.5"
              : "absolute left-0 top-full z-30 mt-1.5 max-h-72 w-full min-w-64 overflow-auto rounded-2xl border border-hair bg-sheet py-1.5 shadow-lg"
          }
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
              className={`flex cursor-pointer items-baseline justify-between gap-3 px-4 ${big ? "py-3 text-lg" : "py-2.5 text-sm sm:py-2"} ${i === at ? "bg-blue-soft" : ""}`}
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
