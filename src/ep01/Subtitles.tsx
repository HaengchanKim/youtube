import React, { useMemo } from "react";
import { useCurrentFrame } from "remotion";
import { COLORS } from "./theme";
import { Caption, CAPTIONS, msToFrame } from "./timing";

// 한 번에 보여 줄 최대 글자 수. 이보다 긴 자막은 쉼표나 띄어쓰기에서 나눠
// 읽는 속도(글자 수 비율)에 맞춰 차례로 보여 줍니다.
const MAX_CHARS = 32;

export const splitText = (text: string, maxChars = MAX_CHARS): string[] => {
  if (text.length <= maxChars) return [text];
  const mid = text.length / 2;
  let best = -1;
  let bestScore = Infinity;
  for (let i = 1; i < text.length - 1; i++) {
    if (text[i] !== " ") continue;
    // "34만 9,700원", "519만 원"처럼 금액 안의 띄어쓰기에서는 나누지 않음
    if (/[\d만억천]/.test(text[i - 1]) && /^[\d원]/.test(text.slice(i + 1))) continue;
    const afterPunct = /[,.?!]/.test(text[i - 1]);
    const score = Math.abs(i - mid) - (afterPunct ? 8 : 0);
    if (score < bestScore) {
      bestScore = score;
      best = i;
    }
  }
  if (best < 0) return [text];
  return [
    ...splitText(text.slice(0, best).trim(), maxChars),
    ...splitText(text.slice(best + 1).trim(), maxChars),
  ];
};

type Piece = { from: number; to: number; text: string };

const buildPieces = (captions: Caption[]): Piece[] => {
  const pieces: Piece[] = [];
  for (const c of captions) {
    const parts = splitText(c.text);
    const weights = parts.map((p) => p.replace(/\s/g, "").length);
    const total = weights.reduce((a, b) => a + b, 0);
    let t = c.startMs;
    parts.forEach((text, i) => {
      const end = i === parts.length - 1 ? c.endMs : t + ((c.endMs - c.startMs) * weights[i]) / total;
      pieces.push({ from: msToFrame(t), to: msToFrame(end), text });
      t = end;
    });
  }
  return pieces;
};

// 숫자와 단위(30%, 519만 원, 34만 9,700원, 1억 3,500만 원, 1355번 …)를 노란색으로 강조
const NUMBER_RE = /(\d[\d,.~-]*(?:억\s?\d[\d,]*)?(?:만(?:\s?\d[\d,]*천?)?)?\s?(?:%|원|명|세|번|개월|월|년)?)/g;

export const Highlighted: React.FC<{ text: string; color?: string }> = ({
  text,
  color = COLORS.subtitleHighlight,
}) => (
  <>
    {text.split(NUMBER_RE).map((part, i) =>
      i % 2 === 1 ? (
        <span key={i} style={{ color }}>
          {part}
        </span>
      ) : (
        <React.Fragment key={i}>{part}</React.Fragment>
      ),
    )}
  </>
);

/** captions를 주지 않으면 EP01 자막을 씁니다. */
export const Subtitles: React.FC<{ captions?: Caption[] }> = ({ captions = CAPTIONS }) => {
  const frame = useCurrentFrame();
  const pieces = useMemo(() => buildPieces(captions), [captions]);
  const piece = pieces.find((p) => frame >= p.from && frame < p.to);
  if (!piece) return null;

  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        right: 0,
        bottom: 44,
        display: "flex",
        justifyContent: "center",
      }}
    >
      <div
        style={{
          maxWidth: 1680,
          background: COLORS.subtitleBg,
          borderRadius: 26,
          padding: "22px 56px",
          color: "white",
          fontSize: 60,
          fontWeight: 700,
          lineHeight: 1.35,
          textAlign: "center",
          wordBreak: "keep-all",
          textWrap: "balance",
          letterSpacing: "-0.01em",
        }}
      >
        <Highlighted text={piece.text} />
      </div>
    </div>
  );
};
