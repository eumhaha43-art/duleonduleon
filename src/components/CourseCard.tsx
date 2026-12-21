import Link from "next/link";
import { paths } from "@/routes/paths";
import { Clock3, Route, MapPin } from "lucide-react";
import type { Course } from "@/types/walk";
import BookmarkButton from "@/components/BookmarkButton";
export default function CourseCard({
  course,
  featured = false,
}: {
  course: Course;
  featured?: boolean;
}) {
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
        <BookmarkButton course={course} />
        <Link
          className="course-link"
          href={{ pathname: paths.home, query: { course: course.id } }}
        >
          {!featured && <small>{course.area}</small>}
          <h3>{course.name}</h3>
          <div className="meta">
            <Route />
            {course.km}km <Clock3 />
            {course.minutes}분 <em>{course.category}</em>
          </div>
        </Link>
      </div>
    </article>
  );
}
