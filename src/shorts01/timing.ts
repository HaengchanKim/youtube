import { CAPTIONS, cueEnd, cueStart, FPS, wordStart } from "../ep01/timing";

// EP01 본편 내레이션에서 쓸 자막 구간 [처음, 끝] (자막 번호, 1부터).
// 자를 곳은 모두 자막 경계이고, 그 자리에 숨 쉬는 무음이 있어 소리가 끊기지 않습니다.
const PICKS: [number, number][] = [
  [1, 2], // 30% 덜 받는 줄 알면서도… 106만 명
  [4, 4], // 이런 선택은 한 번 하면, 평생 갑니다
  [22, 28], // 받는 나이 → 앞당기기·늦추기 → −30% / +36% → 누구에게 유리한가
  [59, 59], // 오늘 저녁, 내 예상 연금액 조회부터
];

/** 구간 사이에 더 넣는 짧은 쉼 (프레임) */
const GAP = 4;

export type Segment = {
  first: number;
  last: number;
  srcFrom: number; // 본편 오디오에서 시작 프레임
  len: number;
  at: number; // 쇼츠에서 시작 프레임
};

export const SEGMENTS: Segment[] = (() => {
  let at = 0;
  return PICKS.map(([first, last]) => {
    const srcFrom = cueStart(first);
    const len = cueEnd(last) - srcFrom;
    const seg = { first, last, srcFrom, len, at };
    at += len + GAP;
    return seg;
  });
})();

const segOf = (n: number) => {
  const seg = SEGMENTS.find((s) => n >= s.first && n <= s.last);
  if (!seg) throw new Error(`자막 ${n}번은 쇼츠에 쓰지 않았습니다`);
  return seg;
};

const toShorts = (n: number, srcFrame: number) => {
  const seg = segOf(n);
  return seg.at + srcFrame - seg.srcFrom;
};

/** n번째 자막이 쇼츠에서 시작하는 프레임 */
export const sc = (n: number) => toShorts(n, cueStart(n));

/** n번째 자막 속 단어를 말하는 대략의 쇼츠 프레임 */
export const sw = (n: number, word: string) => toShorts(n, wordStart(n, word));

export type ShortsCaption = { from: number; to: number; text: string };

export const SHORTS_CAPTIONS: ShortsCaption[] = SEGMENTS.flatMap((seg) =>
  CAPTIONS.slice(seg.first - 1, seg.last).map((c, i) => {
    const n = seg.first + i;
    return { from: sc(n), to: toShorts(n, cueEnd(n)), text: c.text };
  }),
);

const lastSeg = SEGMENTS[SEGMENTS.length - 1];
export const AUDIO_END = lastSeg.at + lastSeg.len;
/** 내레이션이 끝난 뒤 '전체 영상 보기' 안내를 보여 주는 시간 */
export const TAIL = Math.round(2.5 * FPS);
export const SHORTS_TOTAL = AUDIO_END + TAIL;
