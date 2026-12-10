import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { FONT_FAMILY } from "../ep01/theme";

// 썸네일 스타일: episodes/THUMBNAIL_STYLE.md (따뜻한 거실, 웃는 시니어 부부, 왼쪽 큰 노랑·흰 글씨, 골드 테두리)
//
// 배경 사진은 EP01 썸네일(public/thumbs/couple-livingroom.jpg)을 그대로 씁니다.
// 왼쪽 글자 영역, 오른쪽 위 태그, 골드 테두리는 그 위에 새로 그려서 원래 것을 완전히 덮습니다.
// (원래 태그: x 857~1237, y 54~110 / 원래 테두리: 가장자리에서 약 24px 안쪽)

const C = {
  panelTop: "#46291A",
  panelBottom: "#22140B",
  yellow: "#FFD43B",
  white: "#FFFFFF",
  orange: "#FF8A2B",
  gold1: "#F6D78F",
  gold2: "#D9AE5F",
  goldText: "#3A2412",
  cream: "#F7EEDF",
  brown: "#7A4E2A",
  border: "#EBCB86",
};

type Seg = { t: string; o?: boolean };
// 4줄 제목(1·2줄 노랑, 3·4줄 흰색, o: true는 주황 강조) + 부제 + 오른쪽 위 태그 2개
export type ThumbCopy = { lines: Seg[][]; sub: string; tags: [string, string] };

export const THUMB_COPY: Record<"A" | "B" | "C", ThumbCopy> = {
  // A (추천): 걱정 + 내 몫 확인
  A: {
    lines: [[{ t: "내년 기초연금" }], [{ t: "나도 오를까?" }], [{ t: "3구간 중" }], [{ t: "내 몫", o: true }, { t: " 확인법" }]],
    sub: "2027년 달라지는 기초연금 총정리",
    tags: ["기초연금", "국민연금"],
  },
  // B: '집이 있어서 안 되겠지' 걱정 해소
  B: {
    lines: [[{ t: "집 있다고" }], [{ t: "포기 마세요" }], [{ t: "기초연금" }], [{ t: "자격", o: true }, { t: " 확인법" }]],
    sub: "소득인정액 계산·신청 방법 쉽게 정리",
    tags: ["기초연금", "소득인정액"],
  },
  // C: 바뀌는 내용 자체 (궁금증)
  C: {
    lines: [[{ t: "내년 4월부터" }], [{ t: "기초연금" }], [{ t: "누구는 오르고" }], [{ t: "누구는 " }, { t: "그대로", o: true }]],
    sub: "하위 30% 월 38만 원 · 3구간 개편 (예정)",
    tags: ["기초연금", "3구간"],
  },
};

const shadow = "0 5px 0 rgba(0,0,0,0.38), 0 0 24px rgba(0,0,0,0.55)";

const Tag: React.FC<{ children: React.ReactNode; style?: React.CSSProperties }> = ({ children, style }) => (
  <div
    style={{
      position: "absolute",
      top: 48,
      height: 68,
      width: 196,
      borderRadius: 34,
      background: `linear-gradient(180deg, #FFF8EC, ${C.cream})`,
      boxShadow: "0 4px 10px rgba(60, 35, 15, 0.35), inset 0 -3px 0 rgba(160, 120, 70, 0.25)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontSize: 34,
      fontWeight: 800,
      color: C.goldText,
      letterSpacing: "-0.02em",
      whiteSpace: "nowrap",
      ...style,
    }}
  >
    {children}
  </div>
);

export const Ep02Thumbnail: React.FC<{ variant: "A" | "B" | "C" }> = ({ variant }) => (
  <ThumbnailFrame copy={THUMB_COPY[variant]} />
);

// 에피소드 공통 썸네일 틀: 글자만 바꿔 씁니다.
export const ThumbnailFrame: React.FC<{ copy: ThumbCopy }> = ({ copy }) => {
  return (
    <AbsoluteFill style={{ fontFamily: FONT_FAMILY, background: C.panelBottom }}>
      <Img src={staticFile("thumbs/couple-livingroom.jpg")} style={{ width: 1280, height: 720 }} />

      {/* 왼쪽 글자 영역: x 715까지 완전히 덮고 775까지 자연스럽게 사라짐 */}
      <div
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          bottom: 0,
          width: 775,
          WebkitMaskImage: "linear-gradient(90deg, #000 0px, #000 715px, transparent 775px)",
          maskImage: "linear-gradient(90deg, #000 0px, #000 715px, transparent 775px)",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: `linear-gradient(180deg, ${C.panelTop} 0%, #331E11 55%, ${C.panelBottom} 100%)`,
          }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "radial-gradient(ellipse 70% 55% at 30% 38%, rgba(255, 190, 110, 0.16), rgba(255,190,110,0) 70%)",
          }}
        />
      </div>

      {/* 왼쪽 위 배지 */}
      <div
        style={{
          position: "absolute",
          left: 66,
          top: 64,
          height: 70,
          padding: "0 34px",
          borderRadius: 35,
          background: `linear-gradient(180deg, ${C.gold1}, ${C.gold2})`,
          boxShadow: "0 4px 14px rgba(0,0,0,0.35), inset 0 2px 0 rgba(255,255,255,0.45)",
          display: "flex",
          alignItems: "center",
          fontSize: 40,
          fontWeight: 900,
          color: C.goldText,
          letterSpacing: "-0.02em",
        }}
      >
        50·60·70대 주목!
      </div>

      {/* 큰 제목 4줄 */}
      <div style={{ position: "absolute", left: 66, top: 156, width: 640 }}>
        {copy.lines.map((segs, i) => (
          <div
            key={i}
            style={{
              fontSize: 96,
              fontWeight: 900,
              lineHeight: 1.1,
              letterSpacing: "-0.035em",
              whiteSpace: "nowrap",
              color: i < 2 ? C.yellow : C.white,
              textShadow: shadow,
            }}
          >
            {segs.map((s, j) => (
              <span key={j} style={s.o ? { color: C.orange } : undefined}>
                {s.t}
              </span>
            ))}
          </div>
        ))}
      </div>

      {/* 부제 */}
      <div
        style={{
          position: "absolute",
          left: 68,
          top: 603,
          fontSize: 35,
          fontWeight: 800,
          color: C.white,
          letterSpacing: "-0.02em",
          whiteSpace: "nowrap",
          textShadow: "0 3px 0 rgba(0,0,0,0.35), 0 0 14px rgba(0,0,0,0.5)",
        }}
      >
        {copy.sub}
      </div>

      {/* 오른쪽 위 태그: 원래 태그(x 857~1237, y 54~110)를 완전히 덮는 크기와 위치 */}
      <Tag style={{ left: 845 }}>{copy.tags[0]}</Tag>
      <Tag style={{ left: 1053 }}>{copy.tags[1]}</Tag>
      <div
        style={{
          position: "absolute",
          left: 1017,
          top: 52,
          width: 60,
          height: 60,
          borderRadius: 30,
          background: C.brown,
          boxShadow: "0 3px 8px rgba(0,0,0,0.35)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "white",
          fontSize: 46,
          fontWeight: 900,
          lineHeight: 1,
        }}
      >
        +
      </div>

      {/* 골드 테두리: 원래 테두리(가장자리에서 약 24px) 위에 겹쳐 그림 */}
      <div
        style={{
          position: "absolute",
          inset: 21,
          borderRadius: 30,
          border: `5px solid ${C.border}`,
          boxShadow: "0 0 12px rgba(255, 214, 140, 0.55), inset 0 0 12px rgba(255, 214, 140, 0.35)",
        }}
      />
    </AbsoluteFill>
  );
};
