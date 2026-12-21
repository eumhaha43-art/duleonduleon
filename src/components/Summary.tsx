"use client";
import { useSaved } from "@/state/Saved";
import { walks as samples } from "@/data/common/walk";
export default function Summary() {
  const walks = [...useSaved().memories, ...samples];
  const km = walks.reduce((sum, w) => sum + w.course.km, 0);
  const minutes = walks.reduce((sum, w) => sum + w.course.minutes, 0);
  return (
    <dl>
      {[
        ["산책 횟수", walks.length, "회"],
        ["총 거리", km.toFixed(1), "km"],
        ["총 시간", minutes, "분"],
      ].map(([label, value, unit]) => (
        <div key={label}>
          <dt>{label}</dt>
          <dd>
            {value}
            <span>{unit}</span>
          </dd>
        </div>
      ))}
    </dl>
  );
}
