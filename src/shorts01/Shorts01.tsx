import React from "react";
import {
  ShortsLayout,
  type ShortsScene,
  TitleAccent,
  TitleLine1,
  TitleLine2,
} from "../shorts/ShortsLayout";
import {
  S1Question,
  S2Counter,
  S3Lifetime,
  S4StartAge,
  S5Adjust,
  S6Bars,
  S7NotAlways,
  S8Who,
  S9Tonight,
} from "./scenes";
import * as timing from "./timing";
import { sc, SHORTS_TOTAL, sw } from "./timing";

export const SHORTS01_DURATION = SHORTS_TOTAL;

const SCENES: ShortsScene[] = [
  { at: 0, render: () => <S1Question /> },
  { at: sc(2), render: () => <S2Counter /> },
  { at: sc(4), beats: [sw(4, "평생")], render: (b) => <S3Lifetime b={b} /> },
  { at: sc(22), render: () => <S4StartAge /> },
  { at: sc(23), beats: [sw(23, "앞당기거나"), sw(23, "늦출")], render: (b) => <S5Adjust b={b} /> },
  { at: sc(24), beats: [sw(24, "1년 당길"), sw(25, "1년에")], render: (b) => <S6Bars b={b} /> },
  { at: sc(26), beats: [sw(26, "꼭")], render: (b) => <S7NotAlways b={b} /> },
  { at: sc(27), beats: [sc(27), sc(28)], render: (b) => <S8Who b={b} /> },
  { at: sc(59), beats: [sw(59, "조회")], render: (b) => <S9Tonight b={b} /> },
];

export type ShortsProps = { subtitles: boolean };

export const Shorts01: React.FC<ShortsProps> = ({ subtitles }) => (
  <ShortsLayout
    title={
      <>
        <TitleLine1>국민연금 일찍 받으면</TitleLine1>
        <TitleLine2>
          평생 <TitleAccent>30% 손해?</TitleAccent>
        </TitleLine2>
      </>
    }
    scenes={SCENES}
    timing={timing}
    audioFile="ep01/narration.mp3"
    subtitles={subtitles}
    ctaTitle="노후 대비 전략 4가지"
  />
);
