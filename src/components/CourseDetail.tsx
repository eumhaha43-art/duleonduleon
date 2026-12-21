import { MapPin, Clock3, Route, Sparkles, Flag } from "lucide-react";
import type { Course } from "@/types/walk";
import { details } from "@/data/common/courseDetails";
import BookmarkButton from "./BookmarkButton";
import WalkMap from "./WalkMap";
import s from "@/styles/home.module.css";

export default function CourseDetail({
  course,
  reason,
}: {
  course: Course;
  reason: string;
}) {
  const info = details[course.id];
  return (
    <div className={s.detail}>
      <div className={s.titleRow}>
        <div>
          <small>
            <MapPin size={14} />
            {course.area} · {course.category}
          </small>
          <h1>{course.name}</h1>
        </div>
        <BookmarkButton course={course} />
      </div>
      <div className={s.stats}>
        <span>
          <Clock3 />약 {course.minutes}분
        </span>
        <span>
          <Route />
          {course.km.toFixed(1)}km
        </span>
        <span>
          <Flag />
          발견 {info.highlights.length}곳
        </span>
      </div>
      <div className={s.detailMap}>
        <WalkMap />
        <small>예시 경로</small>
      </div>
      <h2>
        <Sparkles size={19} />
        {info.focus}
      </h2>
      <p>{info.description}</p>
      {reason && <p className={s.why}>{reason}</p>}
      <h3>길에서 만나는 발견 포인트</h3>
      <ol>
        {info.highlights.map((spot, i) => (
          <li key={spot}>
            <span>{i + 1}</span>
            {spot}
          </li>
        ))}
      </ol>
    </div>
  );
}
