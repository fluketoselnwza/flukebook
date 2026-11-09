"use client";
import { createContext, useState, useEffect, type ReactNode } from "react";
import { Check } from "lucide-react";

type State = {
  saved: string[];
  owned: string[];
  cart: string[];
  progress: Record<string, number>;
  member: string;
  name: string;
  bookmarks: string[];
  notifications: boolean;
};
const initial: State = {
  saved: [],
  owned: ["the-art-of-slow-living", "midnight-library"],
  cart: [],
  progress: { "the-art-of-slow-living": 36, "midnight-library": 12 },
  member: "Free",
  name: "Fluke Reader",
  bookmarks: [],
  notifications: true,
};
export const Context = createContext<{
  state: State;
  ready: boolean;
  update: (s: Partial<State>) => void;
  toast: (s: string) => void;
}>({ state: initial, ready: false, update: () => {}, toast: () => {} });
export function AppProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState(initial);
  const [ready, setReady] = useState(false);
  const [notice, setNotice] = useState("");
  useEffect(() => {
    try {
      const raw = localStorage.getItem("flukebook-v1");
      if (raw) setState({ ...initial, ...JSON.parse(raw) });
    } catch {}
    setReady(true);
  }, []);
  useEffect(() => {
    if (ready) {
      try {
        localStorage.setItem("flukebook-v1", JSON.stringify(state));
      } catch {}
    }
  }, [state, ready]);
  useEffect(() => {
    if (notice) {
      const t = setTimeout(() => setNotice(""), 3500);
      return () => clearTimeout(t);
    }
  }, [notice]);
  return (
    <Context.Provider
      value={{
        state,
        ready,
        update: (s) => setState((v) => ({ ...v, ...s })),
        toast: setNotice,
      }}
    >
      {children}
      <div className={`toast ${notice ? "visible" : ""}`} role="status">
        <Check size={18} />
        {notice}
      </div>
    </Context.Provider>
  );
}
