"use client";
import { createContext, useContext, useState } from "react";
const Saved = createContext<{
  ids: string[];
  toggle: (id: string) => void;
} | null>(null);
export function SavedProvider({ children }: { children: React.ReactNode }) {
  const [ids, setIds] = useState<string[]>([]);
  function toggle(id: string) {
    setIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  }
  return <Saved.Provider value={{ ids, toggle }}>{children}</Saved.Provider>;
}
export function useSaved() {
  const state = useContext(Saved);
  if (!state) throw new Error("SavedProvider required");
  return state;
}
