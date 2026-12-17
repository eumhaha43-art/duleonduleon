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
];
export const courses: Course[] = [
  ...previous,
  ...recommendations.filter((c) => !previous.some((p) => p.id === c.id)),
];
