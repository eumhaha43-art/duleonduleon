import type { Course } from "@/types/walk";
export const user = "하늘";
export const courses: Course[] = [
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
  { date: "12월 17일 목요일", course: courses[1] },
  { date: "12월 15일 화요일", course: courses[0] },
  { date: "12월 14일 월요일", course: courses[2] },
];
