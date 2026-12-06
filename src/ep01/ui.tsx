import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS } from "./theme";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/** at 프레임부터 0→1로 부드럽게 올라가는 값 */
export const useAppear = (at = 0, durationInFrames = 20) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return spring({ frame: frame - at, fps, config: { damping: 200 }, durationInFrames });
};

/** at 프레임에 아래에서 살짝 올라오며 나타남 */
export const Appear: React.FC<{
  at?: number;
  y?: number;
  pop?: boolean;
  style?: React.CSSProperties;
  children: React.ReactNode;
}> = ({ at = 0, y = 30, pop = false, style, children }) => {
  const p = useAppear(at);
  const scale = pop ? ` scale(${0.85 + 0.15 * p})` : "";
  return (
    <div style={{ opacity: p, transform: `translateY(${(1 - p) * y}px)${scale}`, ...style }}>
      {children}
    </div>
  );
};

/** 한 장면 묶음: 시작할 때 서서히 나타나고 끝날 때 서서히 사라짐 */
export const Block: React.FC<{ duration: number; children: React.ReactNode }> = ({
  duration,
  children,
}) => {
  const frame = useCurrentFrame();
  const opacity = Math.min(
    interpolate(frame, [0, 12], [0, 1], clamp),
    interpolate(frame, [duration - 10, duration], [1, 0], clamp),
  );
  return <AbsoluteFill style={{ opacity }}>{children}</AbsoluteFill>;
};

/** 상단 머리줄과 하단 자막 사이의 그래픽 영역 */
export const Stage: React.FC<{ style?: React.CSSProperties; children: React.ReactNode }> = ({
  style,
  children,
}) => (
  <div
    style={{
      position: "absolute",
      top: 140,
      bottom: 250,
      left: 120,
      right: 120,
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      gap: 36,
      ...style,
    }}
  >
    {children}
  </div>
);

export const Heading: React.FC<{
  size?: number;
  color?: string;
  weight?: number;
  style?: React.CSSProperties;
  children: React.ReactNode;
}> = ({ size = 72, color = COLORS.navy, weight = 800, style, children }) => (
  <div
    style={{
      fontSize: size,
      fontWeight: weight,
      color,
      lineHeight: 1.25,
      letterSpacing: "-0.02em",
      textAlign: "center",
      wordBreak: "keep-all",
      ...style,
    }}
  >
    {children}
  </div>
);

export const Card: React.FC<{
  accent?: string;
  style?: React.CSSProperties;
  children: React.ReactNode;
}> = ({ accent, style, children }) => (
  <div
    style={{
      background: COLORS.card,
      borderRadius: 32,
      padding: "40px 56px",
      boxShadow: "0 14px 40px rgba(27, 47, 75, 0.12)",
      borderTop: accent ? `14px solid ${accent}` : undefined,
      ...style,
    }}
  >
    {children}
  </div>
);

export const Chip: React.FC<{ color?: string; size?: number; children: React.ReactNode }> = ({
  color = COLORS.orange,
  size = 44,
  children,
}) => (
  <div
    style={{
      display: "inline-block",
      background: color,
      color: "white",
      fontSize: size,
      fontWeight: 700,
      padding: "12px 36px",
      borderRadius: 999,
      letterSpacing: "-0.01em",
    }}
  >
    {children}
  </div>
);

export const NumberCircle: React.FC<{ n: number | string; size?: number; color?: string }> = ({
  n,
  size = 72,
  color = COLORS.orange,
}) => (
  <div
    style={{
      width: size,
      height: size,
      borderRadius: size / 2,
      background: color,
      color: "white",
      fontSize: size * 0.55,
      fontWeight: 800,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      flexShrink: 0,
    }}
  >
    {n}
  </div>
);

/** 그래픽 영역(Stage) 오른쪽 아래 작은 출처 표기. Stage 안에 넣어 씁니다. */
export const Source: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div
    style={{
      position: "absolute",
      right: 0,
      bottom: 0,
      fontSize: 26,
      color: COLORS.gray,
      opacity: 0.85,
    }}
  >
    {children}
  </div>
);

// ---- 아이콘 (이모지 대신 직접 그린 SVG: 어떤 환경에서도 똑같이 보이도록) ----

type IconProps = { size?: number; color?: string };

export const PhoneIcon: React.FC<IconProps> = ({ size = 80, color = COLORS.orange }) => (
  <svg width={size} height={size} viewBox="0 0 24 24">
    <path
      fill={color}
      d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.07 21 3 13.93 3 5a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.46.57 3.58a1 1 0 0 1-.25 1.01l-2.2 2.2z"
    />
  </svg>
);

export const HouseIcon: React.FC<IconProps> = ({ size = 300, color = COLORS.navy }) => (
  <svg width={size} height={size} viewBox="0 0 24 24">
    <path fill={color} d="M12 2.5 1.5 11.5h3V21h5.5v-6h4v6h5.5v-9.5h3z" />
    <rect x="15.5" y="4" width="2.2" height="4" fill={color} />
  </svg>
);

export const CheckIcon: React.FC<IconProps> = ({ size = 72, color = COLORS.green }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" style={{ flexShrink: 0 }}>
    <circle cx="12" cy="12" r="12" fill={color} />
    <path
      d="M6.8 12.6l3.3 3.3 7.2-7.4"
      stroke="white"
      strokeWidth="2.6"
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const WarningIcon: React.FC<IconProps> = ({ size = 96, color = COLORS.red }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" style={{ flexShrink: 0 }}>
    <path fill={color} d="M12 1.8 0.8 21.5h22.4z" />
    <rect x="10.8" y="8" width="2.4" height="7.5" rx="1" fill="white" />
    <circle cx="12" cy="18.2" r="1.4" fill="white" />
  </svg>
);

export const CoinIcon: React.FC<IconProps> = ({ size = 110, color = COLORS.orange }) => (
  <svg width={size} height={size} viewBox="0 0 24 24">
    <circle cx="12" cy="12" r="11" fill={color} />
    <circle cx="12" cy="12" r="8.2" fill="none" stroke="white" strokeWidth="1.2" opacity="0.7" />
    <text
      x="12"
      y="16.3"
      textAnchor="middle"
      fontSize="11"
      fontWeight="800"
      fill="white"
      fontFamily="Pretendard"
    >
      ₩
    </text>
  </svg>
);

export const PeopleIcon: React.FC<IconProps> = ({ size = 280, color = COLORS.navy }) => (
  <svg width={size} height={size * 0.75} viewBox="0 0 32 24">
    <circle cx="8" cy="7" r="3.6" fill={color} opacity="0.75" />
    <rect x="2.6" y="11.5" width="10.8" height="11" rx="5" fill={color} opacity="0.75" />
    <circle cx="24" cy="7" r="3.6" fill={color} opacity="0.75" />
    <rect x="18.6" y="11.5" width="10.8" height="11" rx="5" fill={color} opacity="0.75" />
    <circle cx="16" cy="9" r="4.2" fill={COLORS.orange} />
    <rect x="9.8" y="14" width="12.4" height="10" rx="5.5" fill={COLORS.orange} />
  </svg>
);
