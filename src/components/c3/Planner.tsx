"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { formats, networkById, type City, type MediaFormat, type NetworkId, type Region } from "@/content/site";

/* ------------------------------------------------------------------ Filter model */

export type Where = "all" | Region;
export type What = "all" | "bus" | "train" | "station" | "digital";

export const WHERE_OPTIONS: { id: Where; label: string }[] = [
  { id: "all", label: "Anywhere" },
  { id: "mumbai", label: "Mumbai & suburbs" },
  { id: "navi-mumbai", label: "Navi Mumbai & Thane" },
  { id: "nagpur", label: "Nagpur" },
  { id: "statewide", label: "Across the state" },
  { id: "surat-corridor", label: "Mumbai – Surat" },
];

export const WHAT_OPTIONS: { id: What; label: string }[] = [
  { id: "all", label: "Any media" },
  { id: "bus", label: "On buses" },
  { id: "train", label: "On trains" },
  { id: "station", label: "At stations" },
  { id: "digital", label: "Digital screens" },
];

function matchesWhat(f: MediaFormat, what: What) {
  if (what === "all") return true;
  if (what === "digital") return f.kind === "Digital";
  if (what === "station") return f.placement === "Station";
  const mode = networkById(f.network).mode;
  if (what === "bus") return mode === "Bus" && f.placement !== "Station";
  return mode === "Train" && f.placement !== "Station";
}

/** Statewide media (MSRTC) is present in every region, so it matches any "where". */
function matchesWhere(f: MediaFormat, where: Where) {
  if (where === "all") return true;
  if (where === "statewide") return f.regions.includes("statewide");
  return f.regions.includes(where) || f.regions.includes("statewide");
}

export type Filters = { where: Where; what: What; network: NetworkId | "all"; upcoming: boolean };

export function filterFormats({ where, what, network, upcoming }: Filters) {
  return formats.filter(
    (f) => (upcoming || f.status === "available") && (network === "all" || f.network === network) && matchesWhat(f, what) && matchesWhere(f, where),
  );
}

/** Which cities to light up on the map for a chosen region. */
export function cityInRegion(where: Where) {
  const sets: Record<Exclude<Where, "all" | "statewide">, string[]> = {
    mumbai: ["mumbai", "thane"],
    "navi-mumbai": ["navi-mumbai", "thane", "mumbai"],
    nagpur: ["nagpur"],
    "surat-corridor": ["mumbai"],
  };
  return (c: City) => where === "all" || where === "statewide" || sets[where].includes(c.id);
}

/* ------------------------------------------------------------------ Context */

type Ctx = {
  filters: Filters;
  setFilter: <K extends keyof Filters>(key: K, value: Filters[K]) => void;
  resetFilters: () => void;
  /** Format ids in the visitor's media plan. */
  plan: string[];
  inPlan: (id: string) => boolean;
  togglePlan: (id: string) => void;
  clearPlan: () => void;
};

const PlannerContext = createContext<Ctx | null>(null);
const DEFAULT: Filters = { where: "all", what: "all", network: "all", upcoming: true };
const STORAGE_KEY = "krish-media-plan";

export function usePlanner() {
  const ctx = useContext(PlannerContext);
  if (!ctx) throw new Error("usePlanner must be used inside <PlannerProvider>");
  return ctx;
}

/**
 * Holds the two pieces of state the whole concept shares: the catalogue filters
 * (set from the hero planner or the catalogue itself) and the visitor's media plan,
 * which is remembered in the browser between visits.
 */
export function PlannerProvider({ children }: { children: ReactNode }) {
  const [filters, setFilters] = useState<Filters>(DEFAULT);
  const [plan, setPlan] = useState<string[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "[]");
      // eslint-disable-next-line react-hooks/set-state-in-effect -- one-off restore of the saved plan after hydration
      if (Array.isArray(saved)) setPlan(saved.filter((id) => formats.some((f) => f.id === id && f.status === "available")));
    } catch {
      /* ignore unreadable storage */
    }
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (!loaded) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(plan));
    } catch {
      /* storage unavailable (private mode) — the plan still works for this visit */
    }
  }, [plan, loaded]);

  const setFilter = useCallback<Ctx["setFilter"]>((key, value) => setFilters((f) => ({ ...f, [key]: value })), []);
  const resetFilters = useCallback(() => setFilters(DEFAULT), []);
  const togglePlan = useCallback((id: string) => setPlan((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id])), []);
  const clearPlan = useCallback(() => setPlan([]), []);
  const inPlan = useCallback((id: string) => plan.includes(id), [plan]);

  const value = useMemo(
    () => ({ filters, setFilter, resetFilters, plan, inPlan, togglePlan, clearPlan }),
    [filters, setFilter, resetFilters, plan, inPlan, togglePlan, clearPlan],
  );
  return <PlannerContext.Provider value={value}>{children}</PlannerContext.Provider>;
}
