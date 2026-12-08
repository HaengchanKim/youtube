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
import type { Segment, ShortsCaption } from "./timing";

// 세로 쇼츠(1080×1920) 공통 틀: 위 제목, 가운데 크림색 카드(장면), 아래 자막, 끝 안내.

// 썸네일 스타일(episodes/THUMBNAIL_STYLE.md)과 같은 따뜻한 브라운·골드 톤
export const BRAND = {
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

/** at: 장면이 시작하는 쇼츠 프레임, beats: 요소를 띄울 쇼츠 프레임 (장면 안에서는 장면 시작 기준으로 바뀜) */
export type ShortsScene = { at: number; beats?: number[]; render: (b: number[]) => React.ReactNode };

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

/** 위쪽 고정 제목: 첫 프레임부터 보여서 표지로 써도 됩니다. children에 제목 두 줄을 넣습니다. */
const TitleBand: React.FC<{ children: React.ReactNode }> = ({ children }) => (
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
    {children}
  </div>
);

/** 제목 첫 줄 (노랑) */
export const TitleLine1: React.FC<{ size?: number; children: React.ReactNode }> = ({
  size = 96,
  children,
}) => (
  <div style={{ marginTop: 24, fontSize: size, fontWeight: 900, color: BRAND.yellow, lineHeight: 1.12 }}>
    {children}
  </div>
);

/** 제목 둘째 줄 (흰색, 강조는 TitleAccent) */
export const TitleLine2: React.FC<{ size?: number; children: React.ReactNode }> = ({
  size = 114,
  children,
}) => <div style={{ fontSize: size, fontWeight: 900, color: "white", lineHeight: 1.12 }}>{children}</div>;

export const TitleAccent: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <span style={{ color: BRAND.orange }}>{children}</span>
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

const ContentCard: React.FC<{ scenes: ShortsScene[]; total: number }> = ({ scenes, total }) => (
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
    {scenes.map((scene, i) => {
      const next = scenes[i + 1];
      const to = next ? next.at : total;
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

const ShortsSubtitles: React.FC<{ captions: ShortsCaption[] }> = ({ captions }) => {
  const frame = useCurrentFrame();
  const pieces = useMemo(
    () =>
      captions.flatMap((c) => {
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
    [captions],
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
const EndCta: React.FC<{ title: string }> = ({ title }) => (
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
      <div style={{ fontSize: 64, fontWeight: 900, color: BRAND.yellow }}>{title}</div>
    </Appear>
    <Appear at={8}>
      <div style={{ fontSize: 48, fontWeight: 800, color: "white" }}>전체 영상에서 확인하세요 ▶</div>
    </Appear>
  </div>
);

export type ShortsTiming = {
  SEGMENTS: Segment[];
  SHORTS_CAPTIONS: ShortsCaption[];
  AUDIO_END: number;
  TAIL: number;
  SHORTS_TOTAL: number;
};

export const ShortsLayout: React.FC<{
  /** 위 제목 두 줄 (TitleLine1, TitleLine2) */
  title: React.ReactNode;
  scenes: ShortsScene[];
  timing: ShortsTiming;
  /** public/ 아래 본편 내레이션 파일 */
  audioFile: string;
  /** 끝 안내에 보여 줄 본편 이름 */
  ctaTitle: string;
  /** false면 자막을 숨김 (쇼츠 썸네일을 영상 장면에서 뽑을 때) */
  subtitles?: boolean;
}> = ({ title, scenes, timing, audioFile, ctaTitle, subtitles = true }) => {
  const hasAudio = getStaticFiles().some((f) => f.name === audioFile);
  return (
    <AbsoluteFill style={{ fontFamily: FONT_FAMILY }}>
      <Background />
      <TitleBand>{title}</TitleBand>
      <ContentCard scenes={scenes} total={timing.SHORTS_TOTAL} />
      {subtitles ? <ShortsSubtitles captions={timing.SHORTS_CAPTIONS} /> : null}
      <Sequence from={timing.AUDIO_END} durationInFrames={timing.TAIL} layout="none">
        <EndCta title={ctaTitle} />
      </Sequence>
      {hasAudio
        ? timing.SEGMENTS.map((seg) => (
            <Sequence key={seg.first} from={seg.at} durationInFrames={seg.len} layout="none">
              <Audio
                src={staticFile(audioFile)}
                trimBefore={seg.srcFrom}
                volume={(f) => interpolate(f, [0, 2, seg.len - 2, seg.len], [0, 1, 1, 0], clamp)}
              />
            </Sequence>
          ))
        : null}
    </AbsoluteFill>
  );
};
