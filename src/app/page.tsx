"use client";
import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { user, recommendations } from "@/data/common/walk";
import { paths } from "@/routes/paths";
import { useSaved } from "@/state/Saved";
import Summary from "@/components/Summary";
import s from "@/styles/home.module.css";

export default function Home() {
  const [goals, setGoals] = useState(false);
  const router = useRouter();
  return (
    <div className={s.home}>
      <button
        className={s.back}
        aria-label="뒤로 가기"
        onClick={() =>
          window.history.length > 1 ? router.back() : router.push(paths.explore)
        }
      />
      <div className={s.hero}>
        <div>
          <h1>
            좋은 아침이에요.
            <br />
            {user}님!
          </h1>
          <div className={s.tabs}>
            <button aria-pressed={!goals} onClick={() => setGoals(false)}>
              바로 산책
            </button>
            <button aria-pressed={goals} onClick={() => setGoals(true)}>
              나의 목표
            </button>
          </div>
        </div>
        {goals && (
          <div>
            <h2>이번 주 산책</h2>
            <Summary />
          </div>
        )}
        <Link className={s.find} href={paths.explore}>
          내 산책길 찾기
        </Link>
      </div>
      <Recommendations />
      <aside className={s.mission}>
        <div>
          AI맞춤 오늘의 발견<span>참여 자유</span>
        </div>
        <h3>새로운 장소를 발견했어요</h3>
        <p>
          평소 지나치던 길에서
          <br />
          <b>새로운 장소 하나 발견했어요</b>
        </p>
      </aside>
    </div>
  );
}

function Recommendations() {
  const [minutes, setMinutes] = useState(15);
  const { ids, toggle } = useSaved();
  return (
    <div className={s.list}>
      <h2>지금 걷기 좋은 코스</h2>
      <div className={s.filters}>
        {[15, 30, 60].map((time) => (
          <button
            key={time}
            aria-pressed={time === minutes}
            onClick={() => setMinutes(time)}
          >
            {time}분
          </button>
        ))}
        <Link href={paths.explore}>전체</Link>
      </div>
      <div className={s.rail} key={minutes} aria-label="추천 코스" role="group">
        {recommendations
          .filter((c) => c.minutes === minutes)
          .map((c) => (
            <article key={c.id}>
              <Link href={paths.explore + "#" + c.id}>
                <div className={s.scene}>
                  <span>쉬움</span>
                </div>
                <h3>{c.name}</h3>
                <p>{c.note}</p>
                <div className={s.info}>
                  {minutes}분<i />
                  {c.km.toFixed(1)}km
                </div>
                <div className={s.points}>발견 포인트 {c.points}개</div>
              </Link>
              <button
                aria-label={c.name + " 저장"}
                aria-pressed={ids.includes(c.id)}
                onClick={() => toggle(c.id)}
              />
            </article>
          ))}
      </div>
    </div>
  );
}
