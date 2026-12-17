import Link from "next/link";
import { Footprints, ChevronRight, UserRound } from "lucide-react";
import { courses, user } from "@/data/common/walk";
import CourseCard from "@/components/CourseCard";
import Summary from "@/components/Summary";
import { paths } from "@/routes/paths";
export default function Home() {
  return (
    <>
      <header>
        <strong>
          <Footprints size={27} />
          두런두런
        </strong>
        <Link href={paths.my} aria-label="마이페이지">
          <UserRound size={21} />
        </Link>
      </header>
      <h1>
        {user}님, 오늘은
        <br />
        어디로 산책할까요?
      </h1>
      <section>
        <h2>
          오늘의 추천 코스
          <Link href={paths.explore}>
            전체 보기
            <ChevronRight />
          </Link>
        </h2>
        <CourseCard featured course={courses[0]} />
      </section>
      <section>
        <h2>
          이번 주 산책
          <Link href={paths.record}>
            기록 보기
            <ChevronRight />
          </Link>
        </h2>
        <Summary />
      </section>
    </>
  );
}
