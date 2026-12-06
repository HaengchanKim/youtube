import captionsJson from "./captions.json";

// captions.json은 Vrew에서 내보낸 SRT를 scripts/srt-to-captions.mjs로 바꾼 것입니다.
export type Caption = {
  startMs: number;
  endMs: number;
  text: string; // 화면에 보여 줄 자막 (숫자 표기)
  spoken: string; // 실제로 읽은 문장
};

export const FPS = 30;
export const CAPTIONS = captionsJson as Caption[];

export const msToFrame = (ms: number) => Math.round((ms / 1000) * FPS);

const cueAt = (n: number) => {
  const c = CAPTIONS[n - 1];
  if (!c) throw new Error(`자막 ${n}번이 없습니다 (전체 ${CAPTIONS.length}개)`);
  return c;
};

/** n번째 자막(1부터 셈)이 시작하는 프레임 */
export const cueStart = (n: number) => msToFrame(cueAt(n).startMs);

/** n번째 자막이 끝나는 프레임 */
export const cueEnd = (n: number) => msToFrame(cueAt(n).endMs);

/**
 * n번째 자막 안에서 특정 단어를 말하는 대략의 프레임.
 * 글자 수 비율로 추정하므로 문장 안 위치에 맞춰 그래픽을 띄울 때 씁니다.
 */
export const wordStart = (n: number, word: string) => {
  const c = cueAt(n);
  const idx = c.text.indexOf(word);
  if (idx < 0) throw new Error(`자막 ${n}번에 "${word}"가 없습니다: ${c.text}`);
  const ratio = c.text.slice(0, idx).replace(/\s/g, "").length / c.text.replace(/\s/g, "").length;
  return msToFrame(c.startMs + (c.endMs - c.startMs) * ratio);
};

export const AUDIO_END_FRAME = cueEnd(CAPTIONS.length);
export const TAIL_FRAMES = 2 * FPS;
export const TOTAL_FRAMES = AUDIO_END_FRAME + TAIL_FRAMES;
