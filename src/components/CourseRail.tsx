"use client";

import { useRef, type ReactNode } from "react";
import s from "@/styles/home.module.css";

export default function CourseRail({ children }: { children: ReactNode }) {
  const drag = useRef<{ id: number; x: number; left: number } | null>(null);
  const moved = useRef(false);

  function release(rail: HTMLDivElement) {
    drag.current = null;
    delete rail.dataset.dragging;
  }

  return (
    <div
      className={s.rail}
      aria-label="추천 코스"
      role="group"
      onPointerDown={(event) => {
        if (!event.isPrimary || event.button !== 0) return;
        moved.current = false;
        // Touch screens use native scrolling and momentum.
        if (event.pointerType !== "mouse") return;
        drag.current = {
          id: event.pointerId,
          x: event.clientX,
          left: event.currentTarget.scrollLeft,
        };
        (event.target as Element).setPointerCapture(event.pointerId);
      }}
      onPointerMove={(event) => {
        const start = drag.current;
        if (!start || start.id !== event.pointerId) return;
        const dx = start.x - event.clientX;
        if (!moved.current && Math.abs(dx) < 6) return;
        moved.current = true;
        const rail = event.currentTarget;
        rail.dataset.dragging = "true";
        rail.scrollLeft =
          start.left +
          (dx * rail.offsetWidth) / rail.getBoundingClientRect().width;
      }}
      onLostPointerCapture={(event) => {
        if (drag.current?.id === event.pointerId) release(event.currentTarget);
      }}
      onClickCapture={(event) => {
        if (moved.current && event.detail > 0) {
          event.preventDefault();
          event.stopPropagation();
        }
      }}
    >
      {children}
    </div>
  );
}
