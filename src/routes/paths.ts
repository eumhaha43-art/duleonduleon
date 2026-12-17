import { House, Compass, ChartNoAxesColumn, UserRound } from "lucide-react";
export const paths = {
  home: "/",
  explore: "/explore",
  record: "/record",
  my: "/my",
};
export const tabs = [
  [paths.home, "홈", House],
  [paths.explore, "탐색", Compass],
  [paths.record, "기록", ChartNoAxesColumn],
  [paths.my, "마이", UserRound],
] as const;
