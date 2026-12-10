import { CAPTIONS, cueEnd, cueStart, FPS, wordStart } from "../ep03/timing";
import { makeShortsTiming } from "../shorts/timing";

// EP03 본편 내레이션에서 쓸 자막 구간 [처음, 끝] (자막 번호, 1부터). 주제: 연금 때문에 피부양자 탈락
const PICKS: [number, number][] = [
  [1, 2], // 연금 때문에 피부양자에서 빠진 분 31만 명, 열에 네 명 가까이는 배우자 연금 때문에
  [17, 18], // 1년 소득 2,000만 원 이하, 국민연금만이면 한 달 약 167만 원
  [20, 20], // 공적연금은 전부 소득, 개인연금·퇴직연금은 소득 아님
  [25, 26], // 부부는 두 분 모두 조건, 한 분만 넘어도 함께 빠짐
  [27, 27], // 연금을 늘릴 때 167만 원 선을 넘는지 따져 보기
  [51, 51], // 오늘 저녁, 부부 각각 1년 치 연금 소득 적어 보기
];

export const { SEGMENTS, sc, sw, SHORTS_CAPTIONS, AUDIO_END, TAIL, SHORTS_TOTAL } = makeShortsTiming(
  { captions: CAPTIONS, cueStart, cueEnd, wordStart, fps: FPS },
  PICKS,
);
