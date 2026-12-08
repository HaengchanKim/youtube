import React from "react";
import { AbsoluteFill, Audio, getStaticFiles, Sequence, staticFile } from "remotion";
import { Header, HeaderSection } from "./Header";
import { Subtitles } from "./Subtitles";
import { COLORS, FONT_FAMILY } from "./theme";
import { cueStart as c, TOTAL_FRAMES, wordStart as w } from "./timing";
import { Block } from "./ui";
import {
  ChildSupport,
  ClosingMessage,
  ContactCard,
  EarlyOrLate,
  Greeting,
  HookCounter,
  HookLifetime,
  HookQuestion,
  HookTitle,
  HouseToPension,
  HousingConditions,
  HousingSettlement,
  LivingCostChart,
  LookupCards,
  Outro,
  PensionTower,
  ScamWarning,
  StartAge,
  StrategyTitle,
  Summary,
  TalkWithFamily,
  TimingBars,
  TwoQuestions,
  WorkIncomeRule,
  WriteItDown,
} from "./visuals";

export const EP01_DURATION = TOTAL_FRAMES;
const AUDIO_FILE = "ep01/narration.mp3";

// 장면 묶음: cue = 이 그래픽이 시작하는 자막 번호(1부터).
// beats = 그 안에서 요소를 띄울 절대 프레임 (c: 자막 시작, w: 자막 속 단어 시점).
// 각 묶음은 다음 묶음이 시작할 때까지 화면에 남습니다.
type BlockDef = {
  cue: number;
  beats?: number[];
  render: (b: number[]) => React.ReactNode;
};

const BLOCKS: BlockDef[] = [
  // 장면 1. 시작
  { cue: 1, render: () => <HookQuestion /> },
  { cue: 2, render: () => <HookCounter /> },
  { cue: 3, beats: [c(3), c(4)], render: (b) => <HookLifetime b={b} /> },
  { cue: 5, render: () => <HookTitle /> },
  // 장면 2. 인사
  { cue: 6, beats: [c(6), c(7)], render: (b) => <Greeting b={b} /> },
  // 장면 3. 전략 ①
  { cue: 8, render: () => <StrategyTitle n={1} sub="얼마가 필요하고, 얼마가 들어올까?" /> },
  { cue: 9, render: () => <TwoQuestions /> },
  {
    cue: 10,
    beats: [w(10, "부부 적정"), c(11), w(12, "합쳐서"), c(13)],
    render: (b) => <LivingCostChart b={b} />,
  },
  {
    cue: 14,
    beats: [w(14, "국민연금"), w(14, "퇴직연금"), w(14, "개인연금"), c(15)],
    render: (b) => <PensionTower b={b} />,
  },
  { cue: 16, beats: [c(16), c(17), w(18, "통합연금포털")], render: (b) => <LookupCards b={b} /> },
  { cue: 19, beats: [c(19), c(20)], render: (b) => <WriteItDown b={b} /> },
  // 장면 4. 전략 ②
  { cue: 21, render: () => <StrategyTitle n={2} sub="일찍 받을까, 늦게 받을까?" /> },
  { cue: 22, render: () => <StartAge /> },
  {
    cue: 23,
    beats: [c(23), w(24, "최대 5년 일찍"), w(25, "늦게")],
    render: (b) => <TimingBars b={b} />,
  },
  { cue: 26, beats: [c(26), c(27), c(28)], render: (b) => <EarlyOrLate b={b} /> },
  { cue: 29, beats: [c(29), c(30)], render: (b) => <WorkIncomeRule b={b} /> },
  // 장면 5. 전략 ③
  { cue: 31, render: () => <StrategyTitle n={3} sub="내 집에 살면서 매달 받는 연금" /> },
  { cue: 32, beats: [c(32), c(33), c(34)], render: (b) => <HouseToPension b={b} /> },
  { cue: 35, render: () => <HousingConditions /> },
  { cue: 36, beats: [c(36), c(37), c(38)], render: (b) => <HousingSettlement b={b} /> },
  { cue: 39, render: () => <TalkWithFamily /> },
  {
    cue: 40,
    render: () => (
      <ContactCard
        title="내 집으로 얼마를 받을 수 있을까?"
        org="한국주택금융공사"
        phone="1688-8114"
        note="홈페이지에서 예상 월지급금 조회"
      />
    ),
  },
  // 장면 6. 전략 ④
  { cue: 41, render: () => <StrategyTitle n={4} sub="노후 자금을 무너뜨리는 두 가지" /> },
  {
    cue: 42,
    beats: [c(42), c(43), c(44), c(46), c(47)],
    render: (b) => <ChildSupport b={b} />,
  },
  {
    cue: 48,
    beats: [c(48), c(49), w(49, "나만"), c(50), c(51)],
    render: (b) => <ScamWarning b={b} />,
  },
  {
    cue: 52,
    render: () => (
      <ContactCard
        title="큰돈을 움직이기 전에"
        org="가족 · 금융감독원"
        phone="1332"
        note="꼭 한 번 더 물어보세요"
      />
    ),
  },
  // 장면 7. 정리와 마무리
  { cue: 53, beats: [c(53), c(54), c(55), c(56), c(57)], render: (b) => <Summary b={b} /> },
  { cue: 58, beats: [c(58), c(59)], render: (b) => <ClosingMessage b={b} /> },
  { cue: 60, beats: [c(60), c(61), c(62)], render: (b) => <Outro b={b} /> },
];

// 전략 제목 카드가 끝난 뒤부터 다음 전략 제목 전까지 맨 위에 진행 표시
const HEADER_SECTIONS: HeaderSection[] = [
  { n: 1, from: c(9), to: c(21) },
  { n: 2, from: c(22), to: c(31) },
  { n: 3, from: c(32), to: c(41) },
  { n: 4, from: c(42), to: c(53) },
];

export const Background: React.FC = () => (
  <AbsoluteFill style={{ background: COLORS.bg }}>
    <div
      style={{
        position: "absolute",
        width: 900,
        height: 900,
        borderRadius: 450,
        background: COLORS.bgDeco,
        top: -420,
        right: -300,
        opacity: 0.7,
      }}
    />
    <div
      style={{
        position: "absolute",
        width: 700,
        height: 700,
        borderRadius: 350,
        background: COLORS.bgDeco,
        bottom: -380,
        left: -260,
        opacity: 0.6,
      }}
    />
  </AbsoluteFill>
);

export const Ep01: React.FC = () => {
  const hasAudio = getStaticFiles().some((f) => f.name === AUDIO_FILE);

  return (
    <AbsoluteFill style={{ fontFamily: FONT_FAMILY }}>
      <Background />
      {BLOCKS.map((block, i) => {
        const from = c(block.cue);
        const next = BLOCKS[i + 1];
        const to = next ? c(next.cue) : TOTAL_FRAMES;
        const beats = (block.beats ?? []).map((f) => Math.max(0, f - from));
        return (
          <Sequence key={block.cue} from={from} durationInFrames={to - from} layout="none">
            <Block duration={to - from}>{block.render(beats)}</Block>
          </Sequence>
        );
      })}
      <Header sections={HEADER_SECTIONS} />
      <Subtitles />
      {hasAudio ? <Audio src={staticFile(AUDIO_FILE)} /> : null}
    </AbsoluteFill>
  );
};
