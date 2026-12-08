import React from "react";
import {
  ShortsLayout,
  type ShortsScene,
  TitleAccent,
  TitleLine1,
  TitleLine2,
} from "../shorts/ShortsLayout";
import {
  S1Compare,
  S2ThreeTiers,
  S3TierRows,
  S4CoupleCut,
  S5CoupleExample,
  S6Pending,
  S7Tonight,
} from "./scenes";
import * as timing from "./timing";
import { sc, SHORTS_TOTAL, sw } from "./timing";

export const SHORTS02_DURATION = SHORTS_TOTAL;

const SCENES: ShortsScene[] = [
  { at: 0, render: () => <S1Compare /> },
  { at: sc(2), beats: [sw(2, "세 구간")], render: (b) => <S2ThreeTiers b={b} /> },
  {
    at: sc(11),
    beats: [sc(11) + 6, sw(12, "30%에서"), sw(13, "45%에서")],
    render: (b) => <S3TierRows b={b} />,
  },
  { at: sc(14), beats: [sw(14, "20%"), sw(14, "10%")], render: (b) => <S4CoupleCut b={b} /> },
  {
    at: sc(15),
    beats: [sw(15, "56만"), sw(15, "68만"), sw(15, "12만")],
    render: (b) => <S5CoupleExample b={b} />,
  },
  { at: sc(18), beats: [sw(18, "국회"), sw(18, "날짜")], render: (b) => <S6Pending b={b} /> },
  { at: sc(53), beats: [sw(53, "확인")], render: (b) => <S7Tonight b={b} /> },
];

export type ShortsProps = { subtitles: boolean };

export const Shorts02: React.FC<ShortsProps> = ({ subtitles }) => (
  <ShortsLayout
    title={
      <>
        <TitleLine1>내년 4월 기초연금</TitleLine1>
        <TitleLine2 size={104}>
          나는 <TitleAccent>얼마</TitleAccent> 받을까?
        </TitleLine2>
      </>
    }
    scenes={SCENES}
    timing={timing}
    audioFile="ep02/narration.mp3"
    subtitles={subtitles}
    ctaTitle="2027 기초연금 총정리"
  />
);
