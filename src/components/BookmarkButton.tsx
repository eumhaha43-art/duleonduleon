"use client";

import { Bookmark } from "lucide-react";
import { useSaved } from "@/state/Saved";
import type { Course } from "@/types/walk";

export default function BookmarkButton({ course }: { course: Course }) {
  const { ids, toggle } = useSaved();
  const saved = ids.includes(course.id);
  return (
    <button
      type="button"
      className="bookmark"
      aria-label={course.name + " 저장"}
      aria-pressed={saved}
      onClick={() => toggle(course.id)}
    >
      <Bookmark fill={saved ? "currentColor" : "none"} />
    </button>
  );
}
