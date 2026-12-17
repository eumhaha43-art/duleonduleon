"use client";
import { useState } from "react";
import { courses } from "@/data/common/walk";
import CourseCard from "@/components/CourseCard";
const filters = ["전체", ...new Set(courses.map((c) => c.category))];
export default function Explore() {
  const [filter, setFilter] = useState("전체");
  return (
    <>
      <h1>산책 경로 탐색</h1>
      <div className="filters">
        {filters.map((f) => (
          <button
            key={f}
            aria-pressed={filter === f}
            onClick={() => setFilter(f)}
          >
            {f}
          </button>
        ))}
      </div>
      {courses
        .filter((c) => filter === "전체" || filter === c.category)
        .map((course) => (
          <CourseCard key={course.id} course={course} />
        ))}
    </>
  );
}
