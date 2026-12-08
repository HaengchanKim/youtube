import React from "react";
import { AbsoluteFill, Audio, getStaticFiles, Sequence, staticFile } from "remotion";
import { Background } from "../ep01/Ep01";
import { Header, HeaderSection } from "../ep01/Header";
import { Subtitles } from "../ep01/Subtitles";
import { FONT_FAMILY } from "../ep01/theme";
import { Block } from "../ep01/ui";
import { CAPTIONS, cueStart as c, TOTAL_FRAMES, wordStart as w } from "./timing";
import {
  BothOk,
  CalendarTimeline,
  CheckByNumbers,
  ClosingMessage,
  CoupleCut,
  CoupleExample,
  Deductions,
  Greeting,
  HalfGuarantee,
  HistoryManage,
  HookCompare,
  HookQuestion,
  HookTitle,
  HouseThought,
  IncomeFormula,
  NotAutomatic,
  Occupational,
  Outro,
  Pending,
  ReducedCounter,
  Retro,
  SECTIONS,
  SectionTitle,
  Summary,
  Threshold,
  Threshold52,
  TierChart,
  TierNotice,
  WhereToApply,
  WhoGets,
} from "./visuals";

export const EP02_DURATION = TOTAL_FRAMES;
const AUDIO_FILE = "ep02/narration.mp3";

// 장면 묶음: cue = 이 그래픽이 시작하는 자막 번호(1부터, public/ep02/narration.srt 기준).
// beats = 그 안에서 요소를 띄울 절대 프레임 (c: 자막 시작, w: 자막 속 단어 시점).
type BlockDef = {
  cue: number;
  beats?: number[];
  render: (b: number[]) => React.ReactNode;
};

const BLOCKS: BlockDef[] = [
  // 장면 1. 시작
  { cue: 1, beats: [w(1, "38만"), w(1, "34만"), c(2)], render: (b) => <HookCompare b={b} /> },
  { cue: 3, beats: [w(3, "혹시")], render: (b) => <HookQuestion b={b} /> },
  { cue: 4, render: () => <HookTitle /> },
  // 장면 2. 인사
  { cue: 5, beats: [c(5), c(6)], render: (b) => <Greeting b={b} /> },
  // 장면 3. ① 무엇이 바뀌나
  { cue: 7, render: () => <SectionTitle n={1} /> },
  { cue: 8, beats: [c(8), w(8, "소득과"), w(8, "70%")], render: (b) => <WhoGets b={b} /> },
  { cue: 9, beats: [c(9), c(10), c(11), c(12), c(13)], render: (b) => <TierChart b={b} /> },
  { cue: 14, beats: [c(14), w(14, "하위 45%")], render: (b) => <CoupleCut b={b} /> },
  { cue: 15, beats: [w(15, "56만"), w(15, "68만"), w(15, "12만")], render: (b) => <CoupleExample b={b} /> },
  { cue: 16, beats: [c(16), w(16, "1월부터"), w(16, "나중에")], render: (b) => <Retro b={b} /> },
  { cue: 17, beats: [c(17), w(17, "하위 45%")], render: (b) => <Occupational b={b} /> },
  { cue: 18, beats: [c(18), w(18, "날짜와")], render: (b) => <Pending b={b} /> },
  // 장면 4. ② 나는 받을 수 있을까
  { cue: 19, render: () => <SectionTitle n={2} /> },
  {
    cue: 20,
    beats: [c(20), c(21), w(21, "재산을"), w(21, "더한")],
    render: (b) => <IncomeFormula b={b} />,
  },
  { cue: 22, beats: [c(22), w(22, "혼자"), w(22, "부부라면")], render: (b) => <Threshold b={b} /> },
  { cue: 23, beats: [c(23), w(23, "신청조차")], render: (b) => <HouseThought b={b} /> },
  {
    cue: 24,
    beats: [c(24), c(25), w(26, "집 같은"), w(26, "예금은")],
    render: (b) => <Deductions b={b} />,
  },
  {
    cue: 27,
    beats: [c(27), c(28), w(28, "국민연금공단"), w(28, "주민센터")],
    render: (b) => <CheckByNumbers b={b} />,
  },
  { cue: 29, render: () => <TierNotice /> },
  // 장면 5. ③ 국민연금 받으면 깎일까
  { cue: 30, render: () => <SectionTitle n={3} /> },
  { cue: 32, render: () => <BothOk /> },
  { cue: 33, render: () => <Threshold52 /> },
  { cue: 34, render: () => <ReducedCounter /> },
  { cue: 35, beats: [c(35), c(36)], render: (b) => <HalfGuarantee b={b} /> },
  // 장면 6. ④ 신청해야 받습니다
  { cue: 37, render: () => <SectionTitle n={4} /> },
  { cue: 39, render: () => <NotAutomatic /> },
  {
    cue: 40,
    beats: [c(40), w(40, "한 달 전"), c(41), w(41, "지난 달")],
    render: (b) => <CalendarTimeline b={b} />,
  },
  {
    cue: 42,
    beats: [c(42), w(42, "주민센터"), w(42, "국민연금공단"), w(42, "복지로"), c(43)],
    render: (b) => <WhereToApply b={b} />,
  },
  { cue: 44, beats: [c(44), c(45), c(46)], render: (b) => <HistoryManage b={b} /> },
  // 장면 7. 정리와 마무리
  { cue: 47, beats: [c(47), c(48), c(49), c(50), c(51)], render: (b) => <Summary b={b} /> },
  { cue: 53, beats: [c(53), c(54)], render: (b) => <ClosingMessage b={b} /> },
  { cue: 55, beats: [c(55), c(56), c(57)], render: (b) => <Outro b={b} /> },
];

// 구간 제목 카드가 끝난 뒤부터 다음 구간 제목 전까지 맨 위에 진행 표시
const HEADER_SECTIONS: HeaderSection[] = [
  { n: 1, from: c(8), to: c(19) },
  { n: 2, from: c(20), to: c(30) },
  { n: 3, from: c(32), to: c(37) },
  { n: 4, from: c(39), to: c(47) },
];

export const Ep02: React.FC = () => {
  const hasAudio = getStaticFiles().some((f) => f.name === AUDIO_FILE);

  return (
    <AbsoluteFill style={{ fontFamily: FONT_FAMILY }}>
      <Background />
      {BLOCKS.map((block, i) => {
        const from = block.cue === 1 ? 0 : c(block.cue);
        const next = BLOCKS[i + 1];
        const to = next ? c(next.cue) : TOTAL_FRAMES;
        const beats = (block.beats ?? []).map((f) => Math.max(0, f - from));
        return (
          <Sequence key={block.cue} from={from} durationInFrames={to - from} layout="none">
            <Block duration={to - from}>{block.render(beats)}</Block>
          </Sequence>
        );
      })}
      <Header sections={HEADER_SECTIONS} items={SECTIONS} />
      <Subtitles captions={CAPTIONS} />
      {hasAudio ? <Audio src={staticFile(AUDIO_FILE)} /> : null}
    </AbsoluteFill>
  );
};
