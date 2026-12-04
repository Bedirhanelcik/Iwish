"use client";

import { useEffect, useId, useRef, useState } from "react";
import { Check, ChevronDown, Globe } from "lucide-react";
import { LOCALES, LOCALE_NAMES, type Locale } from "@/lib/i18n/config";
import { useI18n } from "@/lib/i18n/client";
import { supabase } from "@/lib/supabase";

/** Short badge per language (script-appropriate, never a flag: languages aren't countries). */
const BADGE: Record<Locale, string> = { en: "EN", tr: "TR", es: "ES", ar: "ع", fr: "FR", hi: "हि", "zh-Hant": "繁" };
/** English name under the native one, so anyone can find their language. */
const ENGLISH: Record<Locale, string> = { en: "English", tr: "Turkish", es: "Spanish", ar: "Arabic", fr: "French", hi: "Hindi", "zh-Hant": "Chinese (Traditional)" };

export default function LanguageSwitcher({
  compact = false,
  className = "",
  wrapperClassName = "",
  placement = "down",
  align = "end",
}: {
  /** header: globe + code only */
  compact?: boolean;
  /** classes for the trigger button */
  className?: string;
  /** classes for the outer wrapper (e.g. responsive visibility) */
  wrapperClassName?: string;
  placement?: "down" | "up";
  align?: "start" | "end";
}) {
  const { locale, setLocale, t } = useI18n();
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const box = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const id = useId();

  useEffect(() => {
    if (!open) return;
    const close = (e: MouseEvent) => !box.current?.contains(e.target as Node) && setOpen(false);
    document.addEventListener("mousedown", close);
    listRef.current?.focus();
    return () => document.removeEventListener("mousedown", close);
  }, [open]);

  async function choose(next: Locale) {
    setOpen(false);
    if (next === locale) return;
    setLocale(next);
    const { data } = await supabase.auth.getUser();
    if (data.user) await supabase.from("profiles").update({ locale: next }).eq("id", data.user.id);
  }

  function onListKey(e: React.KeyboardEvent) {
    if (e.key === "Escape") {
      e.preventDefault();
      setOpen(false);
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((a) => (a + 1) % LOCALES.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((a) => (a - 1 + LOCALES.length) % LOCALES.length);
    } else if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      choose(LOCALES[active]);
    } else if (e.key === "Tab") setOpen(false);
  }

  return (
    <div ref={box} className={`relative inline-flex ${wrapperClassName}`}>
      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={id}
        aria-label={t("common.language")}
        onClick={() => {
          setActive(Math.max(0, LOCALES.indexOf(locale)));
          setOpen((o) => !o);
        }}
        className={`inline-flex items-center gap-1.5 rounded-full text-[13px] font-semibold text-ink-2 transition hover:bg-surface-2 hover:text-ink ${open ? "bg-surface-2 text-ink" : ""} ${className}`}
      >
        <Globe size={16} aria-hidden />
        <span>{compact ? BADGE[locale] : LOCALE_NAMES[locale]}</span>
        <ChevronDown size={14} className={`text-ink-3 transition ${open ? "rotate-180" : ""}`} aria-hidden />
      </button>

      {open && (
        <ul
          id={id}
          ref={listRef}
          role="listbox"
          tabIndex={-1}
          aria-label={t("common.language")}
          aria-activedescendant={`${id}-${LOCALES[active]}`}
          onKeyDown={onListKey}
          className={`absolute z-[900] w-[240px] overflow-hidden rounded-2xl border border-line bg-surface p-1.5 shadow-[0_24px_60px_-20px_rgba(12,19,34,0.35)] outline-none ${
            placement === "up" ? "bottom-full mb-2" : "top-full mt-2"
          } ${align === "end" ? "end-0" : "start-0"}`}
          style={{ animation: "fadeIn .14s ease-out" }}
        >
          {LOCALES.map((l, i) => {
            const selected = l === locale;
            return (
              <li
                key={l}
                id={`${id}-${l}`}
                role="option"
                aria-selected={selected}
                lang={l}
                onMouseEnter={() => setActive(i)}
                onClick={() => choose(l)}
                className={`flex cursor-pointer items-center gap-3 rounded-xl px-2.5 py-2 transition ${i === active ? "bg-surface-2" : ""}`}
              >
                <span
                  className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-[12px] font-bold ${
                    selected ? "bg-brand text-white" : "bg-surface-2 text-ink-2 ring-1 ring-line"
                  }`}
                >
                  {BADGE[l]}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-[14px] font-semibold text-ink">{LOCALE_NAMES[l]}</span>
                  <span lang="en" className="block truncate text-[11.5px] text-ink-3">
                    {ENGLISH[l]}
                  </span>
                </span>
                {selected && <Check size={16} className="shrink-0 text-brand" aria-hidden />}
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
