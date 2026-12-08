// 본편 내레이션에서 자막 구간 몇 개를 골라 이어 붙여 쇼츠 타이밍을 만듭니다.
// 자를 곳은 모두 자막 경계이고, 그 자리에 숨 쉬는 무음이 있어 소리가 끊기지 않습니다.

export type EpisodeTiming = {
  captions: { text: string }[];
  cueStart: (n: number) => number;
  cueEnd: (n: number) => number;
  wordStart: (n: number, word: string) => number;
  fps: number;
};

export type Segment = {
  first: number;
  last: number;
  srcFrom: number; // 본편 오디오에서 시작 프레임
  len: number;
  at: number; // 쇼츠에서 시작 프레임
};

export type ShortsCaption = { from: number; to: number; text: string };

/**
 * @param picks 쓸 자막 구간 [처음, 끝] (자막 번호, 1부터)
 * @param gap 구간 사이에 더 넣는 짧은 쉼 (프레임)
 * @param tailSeconds 내레이션이 끝난 뒤 '전체 영상 보기' 안내를 보여 주는 시간
 */
export const makeShortsTiming = (
  ep: EpisodeTiming,
  picks: [number, number][],
  { gap = 4, tailSeconds = 2.5 }: { gap?: number; tailSeconds?: number } = {},
) => {
  let cursor = 0;
  const SEGMENTS: Segment[] = picks.map(([first, last]) => {
    const srcFrom = ep.cueStart(first);
    const len = ep.cueEnd(last) - srcFrom;
    const seg = { first, last, srcFrom, len, at: cursor };
    cursor += len + gap;
    return seg;
  });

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
  const sc = (n: number) => toShorts(n, ep.cueStart(n));

  /** n번째 자막 속 단어를 말하는 대략의 쇼츠 프레임 */
  const sw = (n: number, word: string) => toShorts(n, ep.wordStart(n, word));

  const SHORTS_CAPTIONS: ShortsCaption[] = SEGMENTS.flatMap((seg) =>
    ep.captions.slice(seg.first - 1, seg.last).map((c, i) => {
      const n = seg.first + i;
      return { from: sc(n), to: toShorts(n, ep.cueEnd(n)), text: c.text };
    }),
  );

  const lastSeg = SEGMENTS[SEGMENTS.length - 1];
  const AUDIO_END = lastSeg.at + lastSeg.len;
  const TAIL = Math.round(tailSeconds * ep.fps);
  const SHORTS_TOTAL = AUDIO_END + TAIL;

  return { SEGMENTS, sc, sw, SHORTS_CAPTIONS, AUDIO_END, TAIL, SHORTS_TOTAL };
};
