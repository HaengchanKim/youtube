import { CAPTIONS, cueEnd, cueStart, FPS, wordStart } from "../ep01/timing";
import { makeShortsTiming } from "../shorts/timing";

// EP01 본편 내레이션에서 쓸 자막 구간 [처음, 끝] (자막 번호, 1부터).
const PICKS: [number, number][] = [
  [1, 2], // 30% 덜 받는 줄 알면서도… 106만 명
  [4, 4], // 이런 선택은 한 번 하면, 평생 갑니다
  [22, 28], // 받는 나이 → 앞당기기·늦추기 → −30% / +36% → 누구에게 유리한가
  [59, 59], // 오늘 저녁, 내 예상 연금액 조회부터
];

export const { SEGMENTS, sc, sw, SHORTS_CAPTIONS, AUDIO_END, TAIL, SHORTS_TOTAL } = makeShortsTiming(
  { captions: CAPTIONS, cueStart, cueEnd, wordStart, fps: FPS },
  PICKS,
);
