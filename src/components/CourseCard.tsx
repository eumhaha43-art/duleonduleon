"use client";
import { Bookmark, Clock3, Route, MapPin } from "lucide-react";
import type { Course } from "@/types/walk";
import { useSaved } from "@/state/Saved";
export default function CourseCard({
  course,
  featured = false,
}: {
  course: Course;
  featured?: boolean;
}) {
  const { ids, toggle } = useSaved();
  const saved = ids.includes(course.id);
  return (
    <article className="card" id={course.id}>
      {featured && (
        <div className="landscape">
          <span>
            <MapPin size={15} />
            {course.area}
          </span>
        </div>
      )}
      <div className="details">
        <button
          aria-label={course.name + " 저장"}
          aria-pressed={saved}
          onClick={() => toggle(course.id)}
        >
          <Bookmark fill={saved ? "currentColor" : "none"} />
        </button>
        {!featured && <small>{course.area}</small>}
        <h3>{course.name}</h3>
        <div className="meta">
          <Route />
          {course.km}km <Clock3 />
          {course.minutes}분 <em>{course.category}</em>
        </div>
      </div>
    </article>
  );
}
