import React from "react";
import { COLORS } from "../ep01/theme";

// 쇼츠 가운데 크림색 카드 안 장면에서 함께 쓰는 작은 부품들.
// b(beats): 장면이 시작한 뒤 몇 프레임째에 요소를 띄울지.

export type Beats = { b: number[] };

export const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

export const formatNumber = (n: number) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ",");

/** 글자 일부 강조 (기본 주황) */
export const Hi: React.FC<{ color?: string; children: React.ReactNode }> = ({
  color = COLORS.orange,
  children,
}) => <span style={{ color }}>{children}</span>;

/** 카드 안을 꽉 채우고 가운데 정렬하는 세로 묶음 */
export const Col: React.FC<{ gap?: number; children: React.ReactNode }> = ({ gap = 30, children }) => (
  <div
    style={{
      position: "absolute",
      inset: 0,
      padding: 44,
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      gap,
    }}
  >
    {children}
  </div>
);

/** 출처 같은 작은 회색 글씨 */
export const Small: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div style={{ fontSize: 28, color: COLORS.gray, opacity: 0.85 }}>{children}</div>
);
