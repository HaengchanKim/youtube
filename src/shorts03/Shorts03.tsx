import React from "react";
import {
  ShortsLayout,
  type ShortsScene,
  TitleAccent,
  TitleLine1,
  TitleLine2,
} from "../shorts/ShortsLayout";
import { S1Dropouts, S2Spouse, S3Income, S4Counted, S5Couple, S6Line, S7Tonight } from "./scenes";
import * as timing from "./timing";
import { sc, SHORTS_TOTAL, sw } from "./timing";

export const SHORTS03_DURATION = SHORTS_TOTAL;

const SCENES: ShortsScene[] = [
  { at: 0, render: () => <S1Dropouts /> },
  { at: sc(2), beats: [sw(2, "배우자")], render: (b) => <S2Spouse b={b} /> },
  { at: sc(17), beats: [sw(17, "2,000만"), sc(18)], render: (b) => <S3Income b={b} /> },
  { at: sc(20), beats: [sw(20, "국민연금") + 4, sw(20, "개인연금")], render: (b) => <S4Counted b={b} /> },
  { at: sc(25), beats: [sc(26), sw(26, "두 분이")], render: (b) => <S5Couple b={b} /> },
  { at: sc(27), beats: [sw(27, "추가로"), sw(27, "167만")], render: (b) => <S6Line b={b} /> },
  { at: sc(51), beats: [sw(51, "1년")], render: (b) => <S7Tonight b={b} /> },
];

export type ShortsProps = { subtitles: boolean };

export const Shorts03: React.FC<ShortsProps> = ({ subtitles }) => (
  <ShortsLayout
    title={
      <>
        <TitleLine1>연금 받기 시작하면</TitleLine1>
        <TitleLine2>
          피부양자 <TitleAccent>탈락?</TitleAccent>
        </TitleLine2>
      </>
    }
    scenes={SCENES}
    timing={timing}
    audioFile="ep03/narration.mp3"
    subtitles={subtitles}
    ctaTitle="은퇴 후 건강보험료 줄이는 법"
  />
);
