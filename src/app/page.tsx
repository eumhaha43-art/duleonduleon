"use client";
import CourseDetail from "@/components/CourseDetail";
import { Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { courses } from "@/data/common/walk";
import Link from "next/link";
import Image from "next/image";
import { useState, useRef, useEffect } from "react";
import {
  ArrowLeft,
  Camera,
  Images,
  X,
  Footprints,
  Sun,
  Check,
  MapPin,
} from "lucide-react";
import { weather } from "@/data/common/weather";
import {
  user,
  recommendations,
  examples,
  moods,
  recommend,
} from "@/data/common/walk";
import { paths } from "@/routes/paths";
import { useSaved } from "@/state/Saved";
import type { Course, Memory } from "@/types/walk";
import s from "@/styles/home.module.css";
import WalkMap from "@/components/WalkMap";
import CourseRail from "@/components/CourseRail";
import BookmarkButton from "@/components/BookmarkButton";

type Step = "home" | "map" | "plan" | "preview" | "walk" | "finish";

export default function Home() {
  return (
    <Suspense>
      <Entry />
    </Suspense>
  );
}
function Entry() {
  const params = useSearchParams();
  const initial = courses.find((c) => c.id === params.get("course"));
  return (
    <HomeFlow
      key={initial?.id ?? params.get("view") ?? "home"}
      initial={initial}
      showMap={params.get("view") === "map"}
    />
  );
}
function HomeFlow({
  initial,
  showMap,
}: {
  initial?: Course;
  showMap: boolean;
}) {
  const router = useRouter();
  const { memories, remember } = useSaved();
  const [step, setStep] = useState<Step>(
    initial ? "preview" : showMap ? "map" : "home",
  );
  const [startedAt, setStartedAt] = useState(0);
  const [minutes, setMinutes] = useState(15);
  const [mood, setMood] = useState(0);
  const [course, setCourse] = useState<Course>(initial ?? recommendations[0]);
  const [kind, setKind] = useState<Memory["kind"]>("동네 산책");
  const [filter, setFilter] = useState("전체");
  const [selected, setSelected] = useState(0);
  const [caption, setCaption] = useState("");
  const [photo, setPhoto] = useState("");
  const [error, setError] = useState("");
  const [reading, setReading] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const home = step === "home",
    map = step === "map";
  const items = [...memories, ...examples].filter(
    (m) => !map || filter === "전체" || m.kind === filter,
  );
  const current = items[selected] ?? items[0];
  function go(next: Step) {
    if (initial && next === "home") {
      router.back();
      return;
    }
    setStep(next);
    setSelected(0);
    setFilter("전체");
    root.current?.closest("main")?.scrollTo(0, 0);
    window.scrollTo(0, 0);
    root.current?.focus({ preventScroll: true });
  }
  const [reason, setReason] = useState("");
  const [previewFrom, setPreviewFrom] = useState<"home" | "plan">("home");
  function choose(c: Course, why = "") {
    setPreviewFrom(step === "plan" ? "plan" : "home");
    setReason(why);
    setCourse(c);
    setMinutes(c.minutes);
    go("preview");
  }
  function upload(file?: File) {
    if (!file) return;
    setError("");
    setReading(true);
    const url = URL.createObjectURL(file);
    const image = new window.Image();
    image.onload = () => {
      const canvas = document.createElement("canvas");
      const scale = Math.min(1, 1280 / Math.max(image.width, image.height));
      canvas.width = image.width * scale;
      canvas.height = image.height * scale;
      canvas
        .getContext("2d")
        ?.drawImage(image, 0, 0, canvas.width, canvas.height);
      setPhoto(canvas.toDataURL("image/jpeg", 0.85));
      URL.revokeObjectURL(url);
      setReading(false);
    };
    image.onerror = () => {
      setError("사진을 열 수 없어요. 다른 사진을 골라 주세요.");
      URL.revokeObjectURL(url);
      setReading(false);
    };
    image.src = url;
  }
  function save() {
    remember({
      course,
      kind,
      photo: photo || "/river.svg",
      caption: caption.trim() || course.name,
    });
    setCaption("");
    setPhoto("");
    setKind("동네 산책");
    setError("");
    if (initial) {
      router.replace("/?view=map");
      return;
    }
    go("map");
  }
  return (
    <div className={s.home} ref={root} tabIndex={-1}>
      <div className={s.hero} data-walking={step === "walk"}>
        {home || map ? (
          <>
            <div className={s.brand}>
              <Footprints size={22} />
              두런두런
            </div>
            <h1>
              {user}님,
              <br />
              잠깐 바람 쐬러 갈까요?
            </h1>
            {home && (
              <aside className={s.weather} aria-label="현재 위치 날씨 예시">
                <Sun size={30} aria-hidden="true" />
                <div>
                  <b>
                    {weather.temperature}°C · {weather.condition}
                  </b>
                  <span>
                    <MapPin size={13} aria-hidden="true" />
                    {weather.location} · 예시
                  </span>
                </div>
                <div className={s.forecast}>
                  <span>체감 {weather.feelsLike}°C</span>
                  <span>강수 확률 {weather.rainChance}%</span>
                </div>
              </aside>
            )}
            <div className={s.tabs}>
              <button aria-pressed={home} onClick={() => go("home")}>
                바로 산책
              </button>
              <button aria-pressed={map} onClick={() => go("map")}>
                나의 지도
              </button>
            </div>
          </>
        ) : (
          <button
            className={s.returnBtn}
            onClick={() =>
              go(
                step === "finish"
                  ? "walk"
                  : step === "walk"
                    ? "preview"
                    : step === "preview"
                      ? previewFrom
                      : "home",
              )
            }
          >
            <ArrowLeft size={20} /> 돌아가기
          </button>
        )}
        {map && (
          <div className={s.options}>
            {["전체", "동네 산책", "나들이"].map((f) => (
              <button
                key={f}
                aria-pressed={f === filter}
                onClick={() => {
                  setFilter(f);
                  setSelected(0);
                }}
              >
                {f}
              </button>
            ))}
          </div>
        )}
        {step === "plan" && (
          <>
            <h1>어떤 산책이 필요하세요?</h1>
            <div className={s.options}>
              {moods.map((m, i) => (
                <button
                  key={m.label}
                  aria-pressed={mood === i}
                  onClick={() => setMood(i)}
                >
                  {m.label}
                </button>
              ))}
            </div>
            <h2>얼마나 걸을까요?</h2>
            <div className={s.options}>
              {[15, 30, 60].map((t) => (
                <button
                  key={t}
                  aria-pressed={minutes === t}
                  onClick={() => setMinutes(t)}
                >
                  {t}분
                </button>
              ))}
            </div>
            <button
              className={s.find}
              onClick={() =>
                choose(recommend(minutes, mood), moods[mood].reason)
              }
            >
              추천 코스 보기
            </button>
          </>
        )}
        {(home || map || step === "walk") && (
          <WalkMap
            items={home || map ? items : []}
            selected={selected}
            select={(i) => {
              if (home) go("map");
              setSelected(i);
            }}

            walking={step === "walk"}
          />
        )}
        {home && (
          <button className={s.find} onClick={() => go("plan")}>
            내 산책길 찾기
          </button>
        )}
        {map && (
          <>
            <div className={s.gallery}>
              {items.map((item, i) => (
                <button
                  key={i}
                  aria-pressed={selected === i}
                  onClick={() => setSelected(i)}
                >
                  <Image
                    unoptimized
                    src={item.photo}
                    alt={item.caption}
                    width={60}
                    height={60}
                  />
                </button>
              ))}
            </div>
            <article className={s.memory}>
              <Image
                unoptimized
                width={340}
                height={190}
                src={current.photo}
                alt={current.caption}
              />
              <small>
                {examples.includes(current) ? "예시 기록" : "오늘 남긴 기록"} ·{" "}
                {current.kind}
              </small>
              <h3>{current.caption}</h3>
              <p>
                {current.course.name} · {current.course.km}km
              </p>
            </article>
          </>
        )}
        {step === "preview" && (
          <>
            <CourseDetail course={course} reason={reason} />
            <button
              className={s.find}
              onClick={() => {
                setStartedAt(Date.now());
                go("walk");
              }}
            >
              산책 시작하기
            </button>
          </>
        )}
        {step === "walk" && (
          <>
            <div className={s.walkPanel}>
              <div className={s.live}>
                <h1>산책 중</h1>
                <ElapsedTime startedAt={startedAt} />
              </div>
              <h2>{course.name}</h2>
              <p>
                전체 코스 {course.km}km · 예상 시간 {course.minutes}분
              </p>
            </div>
            <div className={s.actions}>
              <PhotoPicker
                photo={photo}
                reading={reading}
                upload={upload}
                compact
              />
              <button
                className={s.endWalk}
                disabled={reading}
                onClick={() => go("finish")}
              >
                산책 종료
              </button>
            </div>
            {(error || reading || photo) && (
              <p role="status" className={s.photoStatus}>
                {error ||
                  (reading
                    ? "사진 불러오는 중"
                    : "사진 한 장을 선택했어요. 산책 종료 후 저장할 수 있어요.")}
              </p>
            )}
            <Mission />
          </>
        )}
        {step === "finish" && (
          <>
            <h1>오늘의 발견을 남겨요</h1>
            <Image
              className={s.preview}
              unoptimized
              src={photo || "/river.svg"}
              width={340}
              height={190}
              alt={photo ? "선택한 사진" : "예시 풍경"}
            />
            <PhotoPicker photo={photo} reading={reading} upload={upload} />
            <p role="status">
              {error ||
                (!photo && "사진을 고르지 않으면 예시 그림으로 저장돼요.")}
            </p>
            <input
              className={s.note}
              aria-label="산책 한 줄 기록"
              placeholder="기억하고 싶은 순간을 적어보세요"
              value={caption}
              maxLength={80}
              onChange={(e) => setCaption(e.target.value)}
            />
            <div className={s.options}>
              {(["동네 산책", "나들이"] as const).map((k) => (
                <button
                  key={k}
                  aria-pressed={kind === k}
                  onClick={() => setKind(k)}
                >
                  {k}
                </button>
              ))}
            </div>
            <p>사진과 기록은 이 화면을 새로고침하면 사라져요.</p>
            <button className={s.find} disabled={reading} onClick={save}>
              <Check size={20} />내 지도에 남기기
            </button>
          </>
        )}
      </div>
      {home && (
        <>
          <Recommendations choose={choose} />
          <Mission />
        </>
      )}
    </div>
  );
}
function ElapsedTime({ startedAt }: { startedAt: number }) {
  const [seconds, setSeconds] = useState(0);
  useEffect(() => {
    const update = () =>
      setSeconds(Math.max(0, Math.floor((Date.now() - startedAt) / 1000)));
    const timer = window.setInterval(update, 1000);
    return () => window.clearInterval(timer);
  }, [startedAt]);
  const parts = [
    Math.floor(seconds / 3600),
    Math.floor(seconds / 60) % 60,
    seconds % 60,
  ];
  return (
    <div role="timer" aria-label="경과 시간">
      {parts.map((part) => String(part).padStart(2, "0")).join(":")}
    </div>
  );
}
function PhotoPicker({
  photo,
  reading,
  upload,
  compact = false,
}: {
  photo: string;
  reading: boolean;
  upload: (file?: File) => void;
  compact?: boolean;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const camera = useRef<HTMLInputElement>(null);
  const gallery = useRef<HTMLInputElement>(null);
  function pick(input: HTMLInputElement | null) {
    dialog.current?.close();
    input?.click();
  }
  function receive(input: HTMLInputElement) {
    upload(input.files?.[0]);
    input.value = "";
  }
  const label = reading
    ? "사진 불러오는 중"
    : photo
      ? "사진 변경"
      : "사진 추가";
  return (
    <>
      <button
        className={compact ? s.cameraButton : s.upload}
        disabled={reading}
        aria-haspopup="dialog"
        aria-label={label}
        onClick={() => dialog.current?.showModal()}
      >
        {compact && photo && (
          <Image unoptimized src={photo} width={54} height={54} alt="" />
        )}
        <Camera size={24} />
        {!compact && label}
      </button>
      <input
        hidden
        ref={camera}
        type="file"
        accept="image/*"
        capture="environment"
        onChange={(e) => receive(e.currentTarget)}
      />
      <input
        hidden
        ref={gallery}
        type="file"
        accept="image/*"
        onChange={(e) => receive(e.currentTarget)}
      />
      <dialog
        ref={dialog}
        className={s.picker}
        aria-label={label}
        onClick={(e) => {
          if (e.target === e.currentTarget) e.currentTarget.close();
        }}
      >
        <div>
          <h2>
            {label}
            <button aria-label="닫기" onClick={() => dialog.current?.close()}>
              <X size={21} />
            </button>
          </h2>
          <button onClick={() => pick(camera.current)}>
            <Camera size={22} />
            사진 찍기
          </button>
          <button onClick={() => pick(gallery.current)}>
            <Images size={22} />
            갤러리에서 사진 고르기
          </button>
        </div>
      </dialog>
    </>
  );
}
function Mission() {
  return (
    <aside className={s.mission}>
      <div>
        오늘의 작은 발견<span>참여 자유</span>
      </div>
      <h3>오늘의 하늘을 담아보세요</h3>
      <p>
        잠깐 고개를 들어
        <br />
        하늘빛을 사진으로 남겨봐요.
      </p>
    </aside>
  );
}
function Recommendations({ choose }: { choose: (c: Course) => void }) {
  const [minutes, setMinutes] = useState(15);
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
      <CourseRail key={minutes}>
        {recommendations
          .filter((c) => c.minutes === minutes)
          .map((c) => (
            <article key={c.id}>
              <button className={s.course} onClick={() => choose(c)}>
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
              </button>
              <BookmarkButton course={c} />
            </article>
          ))}
      </CourseRail>
    </div>
  );
}
