import { loadFont } from "@remotion/fonts";
import { staticFile } from "remotion";

// 50~70대 시청자를 고려해 대비가 강하고 따뜻한 색을 씁니다.
export const COLORS = {
  bg: "#FBF6EE",
  bgDeco: "#F3E8D6",
  navy: "#1B2F4B",
  blue: "#2F6FB2",
  orange: "#E8833A",
  red: "#D64545",
  green: "#2E9E6A",
  gray: "#5F6672",
  lightGray: "#E7DFD2",
  card: "#FFFFFF",
  subtitleBg: "rgba(20, 33, 56, 0.93)",
  subtitleHighlight: "#FFD166",
};

export const FONT_FAMILY = "Pretendard";

// Pretendard (SIL Open Font License 1.1) — public/fonts/Pretendard-LICENSE.txt
loadFont({
  family: FONT_FAMILY,
  url: staticFile("fonts/PretendardVariable.woff2"),
  weight: "100 900",
  format: "woff2",
});

export const STRATEGIES = [
  { n: 1, title: "내 노후 숫자 확인하기", short: "내 노후 숫자" },
  { n: 2, title: "국민연금 받는 시기 정하기", short: "연금 받는 시기" },
  { n: 3, title: "집을 연금으로, 주택연금", short: "주택연금" },
  { n: 4, title: "모으는 것만큼 지키기", short: "지키기" },
];
