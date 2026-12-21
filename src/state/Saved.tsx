"use client";
import { createContext, useContext, useState } from "react";
import type { Memory } from "@/types/walk";
const Saved = createContext<{
  ids: string[];
  memories: Memory[];
  remember: (item: Memory) => void;
  toggle: (id: string) => void;
} | null>(null);
export function SavedProvider({ children }: { children: React.ReactNode }) {
  const [ids, setIds] = useState<string[]>([]);
  const [memories, setMemories] = useState<Memory[]>([]);
  function remember(item: Memory) {
    setMemories((prev) => [item, ...prev]);
  }
  function toggle(id: string) {
    setIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  }
  return (
    <Saved.Provider value={{ ids, toggle, memories, remember }}>
      {children}
    </Saved.Provider>
  );
}
export function useSaved() {
  const state = useContext(Saved);
  if (!state) throw new Error("SavedProvider required");
  return state;
}
