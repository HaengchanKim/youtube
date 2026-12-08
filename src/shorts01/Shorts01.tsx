import React, { useMemo } from "react";
import {
  AbsoluteFill,
  Audio,
  getStaticFiles,
  interpolate,
  Sequence,
  staticFile,
  useCurrentFrame,
} from "remotion";
import { Highlighted, splitText } from "../ep01/Subtitles";
import { COLORS, FONT_FAMILY } from "../ep01/theme";
import { Appear } from "../ep01/ui";
import {
  S1Question,
  S2Counter,
  S3Lifetime,
  S4StartAge,
  S5Adjust,
  S6Bars,
  S7NotAlways,
  S8Who,
  S9Tonight,
} from "./scenes";
import { AUDIO_END, sc, SEGMENTS, SHORTS_CAPTIONS, SHORTS_TOTAL, sw, TAIL } from "./timing";

export const SHORTS01_DURATION = SHORTS_TOTAL;
const AUDIO_FILE = "ep01/narration.mp3";

// 썸네일 스타일(episodes/THUMBNAIL_STYLE.md)과 같은 따뜻한 브라운·골드 톤
const BRAND = {
  bgCenter: "#4A3121",
  bgEdge: "#1E130C",
  gold: "#D9AE5F",
  goldLight: "#F6D78F",
  goldText: "#3A2412",
  yellow: "#FFD43B",
  orange: "#FF8A2B",
};

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

// 카드 영역: 위 제목과 아래 자막 사이. 아래쪽 1/4은 유튜브 버튼·제목이 덮으므로 비워 둡니다.
const CARD = { top: 520, height: 730, side: 50 };
const SUB_TOP = CARD.top + CARD.height + 24;

type SceneDef = { at: number; beats?: number[]; render: (b: number[]) => React.ReactNode };

const SCENES: SceneDef[] = [
  { at: 0, render: () => <S1Question /> },
  { at: sc(2), render: () => <S2Counter /> },
  { at: sc(4), beats: [sw(4, "평생")], render: (b) => <S3Lifetime b={b} /> },
  { at: sc(22), render: () => <S4StartAge /> },
  { at: sc(23), beats: [sw(23, "앞당기거나"), sw(23, "늦출")], render: (b) => <S5Adjust b={b} /> },
  { at: sc(24), beats: [sw(24, "1년 당길"), sw(25, "1년에")], render: (b) => <S6Bars b={b} /> },
  { at: sc(26), beats: [sw(26, "꼭")], render: (b) => <S7NotAlways b={b} /> },
  { at: sc(27), beats: [sc(27), sc(28)], render: (b) => <S8Who b={b} /> },
  { at: sc(59), beats: [sw(59, "조회")], render: (b) => <S9Tonight b={b} /> },
];

const Background: React.FC = () => (
  <AbsoluteFill
    style={{
      background: `radial-gradient(ellipse 90% 70% at 50% 38%, ${BRAND.bgCenter} 0%, ${BRAND.bgEdge} 100%)`,
    }}
  >
    <div
      style={{
        position: "absolute",
        inset: 26,
        borderRadius: 44,
        border: `3px solid ${BRAND.gold}`,
        opacity: 0.75,
        boxShadow: `0 0 24px rgba(217, 174, 95, 0.25), inset 0 0 24px rgba(217, 174, 95, 0.15)`,
      }}
    />
  </AbsoluteFill>
);

/** 위쪽 고정 제목: 첫 프레임부터 보여서 표지로 써도 됩니다 */
const TitleBand: React.FC = () => (
  <div
    style={{
      position: "absolute",
      top: 118,
      left: 0,
      right: 0,
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      textShadow: "0 6px 18px rgba(0,0,0,0.55)",
      letterSpacing: "-0.02em",
    }}
  >
    <div
      style={{
        background: `linear-gradient(180deg, ${BRAND.goldLight} 0%, ${BRAND.gold} 100%)`,
        color: BRAND.goldText,
        fontSize: 46,
        fontWeight: 800,
        padding: "12px 44px",
        borderRadius: 999,
        textShadow: "none",
        boxShadow: "0 0 30px rgba(246, 215, 143, 0.45)",
      }}
    >
      50·60·70대 주목!
    </div>
    <div style={{ marginTop: 24, fontSize: 96, fontWeight: 900, color: BRAND.yellow, lineHeight: 1.12 }}>
      국민연금 일찍 받으면
    </div>
    <div style={{ fontSize: 114, fontWeight: 900, color: "white", lineHeight: 1.12 }}>
      평생 <span style={{ color: BRAND.orange }}>30% 손해?</span>
    </div>
  </div>
);

/** 장면이 바뀔 때 살짝 겹치며 바뀜. 첫 장면은 표지용으로 바로 보입니다. */
const Fade: React.FC<{
  duration: number;
  fadeIn: boolean;
  fadeOut: boolean;
  children: React.ReactNode;
}> = ({ duration, fadeIn, fadeOut, children }) => {
  const frame = useCurrentFrame();
  const opacity = Math.min(
    fadeIn ? interpolate(frame, [0, 10], [0, 1], clamp) : 1,
    fadeOut ? interpolate(frame, [duration - 8, duration], [1, 0], clamp) : 1,
  );
  return <AbsoluteFill style={{ opacity }}>{children}</AbsoluteFill>;
};

const ContentCard: React.FC = () => (
  <div
    style={{
      position: "absolute",
      top: CARD.top,
      left: CARD.side,
      right: CARD.side,
      height: CARD.height,
      background: COLORS.bg,
      borderRadius: 44,
      border: `4px solid ${BRAND.gold}`,
      boxShadow: "0 22px 60px rgba(0,0,0,0.45)",
      overflow: "hidden",
    }}
  >
    {SCENES.map((scene, i) => {
      const next = SCENES[i + 1];
      const to = next ? next.at : SHORTS_TOTAL;
      const beats = (scene.beats ?? []).map((f) => Math.max(0, f - scene.at));
      return (
        <Sequence key={scene.at} from={scene.at} durationInFrames={to - scene.at} layout="none">
          <Fade duration={to - scene.at} fadeIn={i > 0} fadeOut={Boolean(next)}>
            {scene.render(beats)}
          </Fade>
        </Sequence>
      );
    })}
  </div>
);

// 세로 화면용 자막: 한 번에 짧게(최대 22자), 최대 두 줄
const MAX_CHARS = 22;

const ShortsSubtitles: React.FC = () => {
  const frame = useCurrentFrame();
  const pieces = useMemo(
    () =>
      SHORTS_CAPTIONS.flatMap((c) => {
        const parts = splitText(c.text, MAX_CHARS);
        const weights = parts.map((p) => p.replace(/\s/g, "").length);
        const total = weights.reduce((a, b) => a + b, 0);
        let t = c.from;
        return parts.map((text, i) => {
          const end = i === parts.length - 1 ? c.to : t + ((c.to - c.from) * weights[i]) / total;
          const piece = { from: Math.round(t), to: Math.round(end), text };
          t = end;
          return piece;
        });
      }),
    [],
  );
  const piece = pieces.find((p) => frame >= p.from && frame < p.to);
  if (!piece) return null;
  return (
    <div
      style={{
        position: "absolute",
        top: SUB_TOP,
        left: 0,
        right: 0,
        height: 190,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <div
        style={{
          maxWidth: 820,
          color: "white",
          fontSize: 60,
          fontWeight: 800,
          lineHeight: 1.3,
          textAlign: "center",
          wordBreak: "keep-all",
          textWrap: "balance",
          letterSpacing: "-0.01em",
          textShadow: "0 0 10px rgba(0,0,0,0.9), 0 4px 12px rgba(0,0,0,0.8)",
        }}
      >
        <Highlighted text={piece.text} color={BRAND.yellow} />
      </div>
    </div>
  );
};

/** 내레이션이 끝난 뒤: 본편 안내 */
const EndCta: React.FC = () => (
  <div
    style={{
      position: "absolute",
      top: SUB_TOP,
      left: 0,
      right: 0,
      height: 190,
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      gap: 6,
      textShadow: "0 4px 14px rgba(0,0,0,0.7)",
    }}
  >
    <Appear pop>
      <div style={{ fontSize: 64, fontWeight: 900, color: BRAND.yellow }}>노후 대비 전략 4가지</div>
    </Appear>
    <Appear at={8}>
      <div style={{ fontSize: 48, fontWeight: 800, color: "white" }}>전체 영상에서 확인하세요 ▶</div>
    </Appear>
  </div>
);

export const Shorts01: React.FC = () => {
  const hasAudio = getStaticFiles().some((f) => f.name === AUDIO_FILE);
  return (
    <AbsoluteFill style={{ fontFamily: FONT_FAMILY }}>
      <Background />
      <TitleBand />
      <ContentCard />
      <ShortsSubtitles />
      <Sequence from={AUDIO_END} durationInFrames={TAIL} layout="none">
        <EndCta />
      </Sequence>
      {hasAudio
        ? SEGMENTS.map((seg) => (
            <Sequence key={seg.first} from={seg.at} durationInFrames={seg.len} layout="none">
              <Audio
                src={staticFile(AUDIO_FILE)}
                trimBefore={seg.srcFrom}
                volume={(f) => interpolate(f, [0, 2, seg.len - 2, seg.len], [0, 1, 1, 0], clamp)}
              />
            </Sequence>
          ))
        : null}
    </AbsoluteFill>
  );
};
