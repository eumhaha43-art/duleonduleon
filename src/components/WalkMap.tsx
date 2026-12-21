import Image from "next/image";
import type { Memory, Course } from "@/types/walk";
import s from "@/styles/home.module.css";

const slots = [
  [71, 47],
  [24, 68],
  [45, 35],
  [57, 80],
  [14, 38],
];
const loop =
  "M300 800 C263 655 110 641 126 472 S195 305 350 207 S530 165 705 201 S907 26 1103 190 S1241 330 1280 485 C1150 590 1280 692 1050 736 S965 916 712 813 S480 890 300 800Z";

export default function WalkMap({
  items,
  selected,
  select,
  course,
  walking = false,
}: {
  items: Memory[];
  selected: number;
  select: (i: number) => void;
  course?: Course;
  walking?: boolean;
}) {
  const start = Math.floor(selected / slots.length) * slots.length;
  return (
    <div className={s.map}>
      <Image
        priority
        src="/neighborhood.png"
        width={720}
        height={480}
        alt="산책길 예시 지도"
      />
      <svg
        aria-hidden="true"
        viewBox="0 0 1536 1024"
        preserveAspectRatio="xMinYMid slice"
      >
        <path
          d={loop}
          fill="none"
          stroke="#4286cd"
          strokeWidth={walking ? 19 : 14}
          strokeLinecap="round"
          strokeDasharray="20 29"
        />
        <circle
          className={walking ? s.pulse : undefined}
          cx="300"
          cy="800"
          r="60"
          fill="#669ed855"
        />
        <circle
          cx="300"
          cy="800"
          r="31"
          fill="#468eda"
          stroke="white"
          strokeWidth="12"
        />
      </svg>
      {walking && <small className={s.demo}>체험용 지도</small>}
      {items.slice(start, start + slots.length).map((m, i) => (
        <button
          key={i}
          className={s.pin}
          style={{ left: slots[i][0] + "%", top: slots[i][1] + "%" }}
          aria-label={m.caption + " 기록 보기"}
          onClick={() => select(start + i)}
        >
          <Image unoptimized src={m.photo} alt="" width={48} height={48} />
        </button>
      ))}
      {course && (
        <span>
          {course.minutes}분 · {course.km}km
        </span>
      )}
    </div>
  );
}
