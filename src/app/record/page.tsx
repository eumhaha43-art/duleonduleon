import { walks } from "@/data/common/walk";
import Summary from "@/components/Summary";
export default function RecordPage() {
  return (
    <>
      <h1>산책 기록</h1>
      <h2>이번 주 산책</h2>
      <Summary />
      <section>
        <h2>최근 산책</h2>
        {walks.map(({ date, course }) => (
          <article className="card details" key={date}>
            <small>{date}</small>
            <h3>{course.name}</h3>
            <p>
              {course.km}km · {course.minutes}분
            </p>
          </article>
        ))}
      </section>
    </>
  );
}
