import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { COLORS, STRATEGIES } from "./theme";
import { NumberCircle } from "./ui";

export type HeaderSection = { n: number; from: number; to: number };
export type HeaderItem = { n: number; title: string };

/** 전략 설명 중에 맨 위에 "지금 몇 번째 전략인지"를 보여 줍니다. items를 주지 않으면 EP01 전략 목록을 씁니다. */
export const Header: React.FC<{ sections: HeaderSection[]; items?: HeaderItem[] }> = ({
  sections,
  items = STRATEGIES,
}) => {
  const frame = useCurrentFrame();
  const current = sections.find((s) => frame >= s.from && frame < s.to);
  if (!current) return null;

  const opacity = Math.min(
    interpolate(frame, [current.from, current.from + 12], [0, 1], { extrapolateRight: "clamp" }),
    interpolate(frame, [current.to - 10, current.to], [1, 0], { extrapolateLeft: "clamp" }),
  );
  const s = items[current.n - 1];

  return (
    <div
      style={{
        position: "absolute",
        top: 40,
        left: 120,
        right: 120,
        height: 84,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        opacity,
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 18,
          background: COLORS.navy,
          borderRadius: 999,
          padding: "10px 36px 10px 10px",
        }}
      >
        <NumberCircle n={s.n} size={64} />
        <span style={{ fontSize: 40, fontWeight: 800, color: "white" }}>{s.title}</span>
      </div>
      <div style={{ display: "flex", gap: 14 }}>
        {items.map((x) => {
          const done = x.n < current.n;
          const active = x.n === current.n;
          return (
            <div
              key={x.n}
              style={{
                width: 60,
                height: 60,
                borderRadius: 30,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 32,
                fontWeight: 800,
                background: active ? COLORS.orange : done ? COLORS.navy : "transparent",
                color: active || done ? "white" : COLORS.gray,
                border: active || done ? "none" : `4px solid ${COLORS.lightGray}`,
                boxSizing: "border-box",
              }}
            >
              {x.n}
            </div>
          );
        })}
      </div>
    </div>
  );
};
