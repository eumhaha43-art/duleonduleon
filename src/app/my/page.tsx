"use client";
import { courses, user } from "@/data/common/walk";
import { useSaved } from "@/state/Saved";
import CourseCard from "@/components/CourseCard";
export default function MyPage() {
  const { ids } = useSaved();
  return (
    <>
      <h1>마이페이지</h1>
      <h3>{user}님</h3>
      <p>체험용 프로필</p>
      <section>
        <h2>저장한 코스 {ids.length}개</h2>
        {ids.length === 0 && <p>홈이나 탐색에서 북마크를 눌러 보세요.</p>}
        {courses
          .filter((c) => ids.includes(c.id))
          .map((course) => (
            <CourseCard key={course.id} course={course} />
          ))}
      </section>
    </>
  );
}
