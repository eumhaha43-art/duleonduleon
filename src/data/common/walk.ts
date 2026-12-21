import type { Course } from "@/types/walk";
export const user = "구순이";
const previous: Course[] = [
  {
    id: "river",
    name: "반포 한강공원 산책길",
    area: "서울 서초구",
    category: "강변",
    km: 2.8,
    minutes: 40,
  },
  {
    id: "forest",
    name: "서울숲 나무 그늘길",
    area: "서울 성동구",
    category: "숲길",
    km: 2.1,
    minutes: 30,
  },
  {
    id: "park",
    name: "올림픽공원 잔디길",
    area: "서울 송파구",
    category: "공원",
    km: 3.5,
    minutes: 50,
  },
];
export const walks = [
  { date: "12월 17일 목요일", course: previous[1] },
  { date: "12월 15일 화요일", course: previous[0] },
  { date: "12월 14일 월요일", course: previous[2] },
];

export const recommendations = [
  {
    id: "alley",
    name: "골목 끝, 작은 쉼표",
    area: "서울 서초구",
    category: "골목",
    km: 1,
    minutes: 15,
    note: "조용한 골목이 있어요",
    points: 3,
  },
  {
    id: "water",
    name: "물결 따라 한 바퀴!",
    area: "서울 서초구",
    category: "강변",
    km: 1.2,
    minutes: 15,
    note: "풍경이 보여요",
    points: 2,
  },
  { ...previous[1], note: "그늘을 따라 걸어요", points: 4 },
  {
    id: "lake",
    name: "호숫가 한 바퀴",
    area: "서울 송파구",
    category: "공원",
    km: 4,
    minutes: 60,
    note: "호수 옆 산책길을 걸어요",
    points: 5,
  },
  {
    id: "bridge",
    name: "다리 너머 강바람길",
    area: "서울 성동구",
    category: "강변",
    km: 2.2,
    minutes: 30,
    note: "탁 트인 강변을 걸어요",
    points: 3,
  },
  {
    id: "grove",
    name: "고요한 숲 둘레길",
    area: "서울 송파구",
    category: "숲길",
    km: 3.8,
    minutes: 60,
    note: "한적한 숲길에서 쉬어 가요",
    points: 4,
  },
];
export const courses: Course[] = [
  ...previous,
  ...recommendations.filter((c) => !previous.some((p) => p.id === c.id)),
];
export const moods = [
  {
    label: "머리 식히기",
    categories: ["강변", "공원"],
    reason: "바람이 잘 통하는 물가를 따라 걸어봐요.",
  },
  {
    label: "조용한 산책",
    categories: ["골목", "숲길"],
    reason: "번잡한 큰길에서 벗어나 한적한 길을 골랐어요.",
  },
  {
    label: "새로운 발견",
    categories: ["강변", "숲길"],
    reason: "평소 지나치던 풍경을 하나 찾아보세요.",
  },
  {
    label: "그냥 걷기",
    categories: ["골목", "공원", "강변"],
    reason: "정해 둔 시간만큼 가볍게 돌아오는 코스예요.",
  },
];
export function recommend(minutes: number, mood: number) {
  const candidates = recommendations.filter((c) => c.minutes === minutes);
  return (
    candidates.find((c) => moods[mood].categories.includes(c.category)) ??
    candidates[0]
  );
}
export const examples: import("@/types/walk").Memory[] = [
  {
    course: previous[0],
    photo: "/river.svg",
    caption: "바람이 시원했던 강변",
    kind: "나들이",
  },
  {
    course: recommendations[0],
    photo: "/imgNeighborhood.svg",
    caption: "처음 걸어 본 작은 골목",
    kind: "동네 산책",
  },
];
