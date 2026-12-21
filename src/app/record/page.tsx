"use client";
import { useSaved } from "@/state/Saved";
import Image from "next/image";
import { walks } from "@/data/common/walk";
import Summary from "@/components/Summary";
export default function RecordPage() {
  const { memories } = useSaved();
  return (
    <>
      <h1>산책 기록</h1>
      <h2>이번 주 산책</h2>
      <Summary />
      <section>
        <h2>최근 산책</h2>
        {memories.map((item, index) => (
          <article key={index} className="card details">
            <Image
              unoptimized
              width={320}
              height={160}
              className="w-full h-36 object-cover rounded-xl mb-3"
              alt={item.caption}
              src={item.photo}
            />
            <small>오늘 · {item.kind}</small>
            <h3>{item.course.name}</h3>
            <p>{item.caption}</p>
            <p>
              {item.course.km}km · {item.course.minutes}분
            </p>
          </article>
        ))}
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
