export type Course = {
  id: string;
  name: string;
  area: string;
  category: string;
  km: number;
  minutes: number;
};
export type Memory = {
  course: Course;
  photo: string;
  kind: "동네 산책" | "나들이";
  caption: string;
};
