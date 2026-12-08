import { CAPTIONS, cueEnd, cueStart, FPS, wordStart } from "../ep02/timing";
import { makeShortsTiming } from "../shorts/timing";

// EP02 본편 내레이션에서 쓸 자막 구간 [처음, 끝] (자막 번호, 1부터).
const PICKS: [number, number][] = [
  [1, 2], // 같은 기초연금인데 누구는 38만 원, 누구는 그대로 → 세 구간으로 나뉘기 때문
  [11, 13], // 하위 30% 38만 원 / 30~45% 약 35만 9천 원 / 45~70% 34만 9,700원
  [14, 15], // 부부 감액 20% → 10%, 하위 30% 부부 약 56만 → 약 68만 원
  [18, 18], // 국회 마지막 절차 중, 날짜와 금액이 달라질 수 있음
  [53, 53], // 오늘 저녁, 복지로 모의계산으로 내 소득인정액 확인
];

export const { SEGMENTS, sc, sw, SHORTS_CAPTIONS, AUDIO_END, TAIL, SHORTS_TOTAL } = makeShortsTiming(
  { captions: CAPTIONS, cueStart, cueEnd, wordStart, fps: FPS },
  PICKS,
);
