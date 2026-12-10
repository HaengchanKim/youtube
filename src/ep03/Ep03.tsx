import React from "react";
import { AbsoluteFill, Audio, getStaticFiles, Sequence, staticFile } from "remotion";
import { Background } from "../ep01/Ep01";
import { Header, HeaderSection } from "../ep01/Header";
import { Subtitles } from "../ep01/Subtitles";
import { FONT_FAMILY } from "../ep01/theme";
import { Block } from "../ep01/ui";
import { Outro, SectionTitle } from "../ep02/visuals";
import { CAPTIONS, cueStart as c, TOTAL_FRAMES, wordStart as w } from "./timing";
import {
  AdjustDocs,
  ApplyWhere,
  CallIfOdd,
  Changes2024,
  ClosingMessage,
  CompareBills,
  ContinueTimeline,
  CoupleBothOut,
  Deadline,
  Dependent,
  Eligibility18,
  Greeting,
  HookBill,
  HookDropouts,
  HookTitle,
  IncludedOrNot,
  IncomeLimit,
  InterestRule,
  LastYearIncome,
  OUTRO_NOTE,
  PensionLine,
  Prepare,
  PropertyLimit,
  RateFrozen,
  SECTIONS,
  SoldProperty,
  Summary,
  TaxBaseTip,
  TwoConditions,
  WhyTitle,
  WorkVsLocal,
} from "./visuals";

export const EP03_DURATION = TOTAL_FRAMES;
const AUDIO_FILE = "ep03/narration.mp3";

// 장면 묶음: cue = 이 그래픽이 시작하는 자막 번호(1부터, public/ep03/narration.srt 기준).
// beats = 그 안에서 요소를 띄울 절대 프레임 (c: 자막 시작, w: 자막 속 단어 시점).
type BlockDef = {
  cue: number;
  beats?: number[];
  render: (b: number[]) => React.ReactNode;
};

const BLOCKS: BlockDef[] = [
  // 장면 1. 시작
  { cue: 1, beats: [w(1, "31만"), c(2), w(2, "배우자")], render: (b) => <HookDropouts b={b} /> },
  { cue: 3, beats: [w(3, "건강보험료")], render: (b) => <HookBill b={b} /> },
  { cue: 4, render: () => <HookTitle /> },
  // 장면 2. 인사
  { cue: 5, beats: [c(5), c(6)], render: (b) => <Greeting b={b} /> },
  // 장면 3. 왜 은퇴하면 보험료가 오를까
  { cue: 7, render: () => <WhyTitle /> },
  { cue: 8, beats: [c(8), c(9), w(10, "재산에도")], render: (b) => <WorkVsLocal b={b} /> },
  { cue: 11, beats: [w(11, "동결")], render: (b) => <RateFrozen b={b} /> },
  { cue: 12, beats: [w(12, "보험료를")], render: (b) => <Prepare b={b} /> },
  // 장면 4. ① 자녀의 피부양자로 남기
  { cue: 13, render: () => <SectionTitle n={1} sections={SECTIONS} /> },
  { cue: 14, render: () => <Dependent /> },
  { cue: 15, beats: [c(15), c(16)], render: (b) => <TwoConditions b={b} /> },
  { cue: 17, beats: [c(17), w(18, "167만")], render: (b) => <IncomeLimit b={b} /> },
  { cue: 19, beats: [c(19), c(20), w(20, "개인연금")], render: (b) => <IncludedOrNot b={b} /> },
  { cue: 21, beats: [c(21), w(21, "1,000만"), w(21, "넘으면")], render: (b) => <InterestRule b={b} /> },
  { cue: 22, beats: [c(22), w(23, "5억"), w(23, "9억")], render: (b) => <PropertyLimit b={b} /> },
  { cue: 24, beats: [w(24, "재산세 고지서")], render: (b) => <TaxBaseTip b={b} /> },
  { cue: 25, beats: [c(25), c(26), w(26, "두 분이")], render: (b) => <CoupleBothOut b={b} /> },
  { cue: 27, beats: [c(27), w(27, "추가로"), w(27, "167만")], render: (b) => <PensionLine b={b} /> },
  // 장면 5. ② 임의계속가입
  { cue: 28, render: () => <SectionTitle n={2} sections={SECTIONS} /> },
  {
    cue: 29,
    beats: [c(29), w(29, "최대 3년"), w(29, "직장에"), c(30)],
    render: (b) => <ContinueTimeline b={b} />,
  },
  { cue: 31, beats: [c(31), w(31, "직장에서"), w(31, "1년 이상")], render: (b) => <Eligibility18 b={b} /> },
  { cue: 32, beats: [c(32), c(33), w(33, "2개월"), c(34)], render: (b) => <Deadline b={b} /> },
  { cue: 35, beats: [c(35), w(35, "비교해")], render: (b) => <CompareBills b={b} /> },
  { cue: 36, beats: [c(36), w(36, "가까운")], render: (b) => <ApplyWhere b={b} /> },
  // 장면 6. ③ 조정 신청
  { cue: 37, render: () => <SectionTitle n={3} sections={SECTIONS} /> },
  { cue: 38, beats: [c(38), w(38, "기준으로"), c(39)], render: (b) => <LastYearIncome b={b} /> },
  { cue: 40, beats: [c(40), w(40, "폐업"), w(40, "보험료 조정")], render: (b) => <AdjustDocs b={b} /> },
  { cue: 41, beats: [c(41), w(41, "이것도")], render: (b) => <SoldProperty b={b} /> },
  { cue: 42, beats: [c(42), w(43, "자동차"), w(43, "재산은")], render: (b) => <Changes2024 b={b} /> },
  { cue: 44, beats: [c(44), w(44, "1577")], render: (b) => <CallIfOdd b={b} /> },
  // 장면 7. 정리와 마무리
  { cue: 45, beats: [c(45), c(46), c(47), c(49), c(50)], render: (b) => <Summary b={b} /> },
  { cue: 51, beats: [c(51)], render: (b) => <ClosingMessage b={b} /> },
  { cue: 52, beats: [c(52), c(53), c(54)], render: (b) => <Outro b={b} note={OUTRO_NOTE} /> },
];

// 구간 제목 카드가 끝난 뒤부터 다음 구간 제목 전까지 맨 위에 진행 표시
const HEADER_SECTIONS: HeaderSection[] = [
  { n: 1, from: c(14), to: c(28) },
  { n: 2, from: c(29), to: c(37) },
  { n: 3, from: c(38), to: c(45) },
];

export const Ep03: React.FC = () => {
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
