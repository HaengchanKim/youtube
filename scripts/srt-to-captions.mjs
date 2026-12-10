// SRT 자막 파일을 Remotion에서 쓰는 JSON으로 바꿉니다.
// 사용법: node scripts/srt-to-captions.mjs <입력.srt> <출력.json>
//
// AI 목소리가 정확히 읽도록 한글로 풀어 쓴 숫자(예: "일삼오오 번")를
// 화면 자막에서는 다시 숫자(예: "1355번")로 보여 주기 위해 치환표를 적용합니다.

import fs from "node:fs";

const [, , input, output] = process.argv;
if (!input || !output) {
  console.error("사용법: node scripts/srt-to-captions.mjs <입력.srt> <출력.json>");
  process.exit(1);
}

// 순서가 중요합니다: 긴 표현을 먼저 바꿔야 짧은 표현이 그 안에서 잘못 바뀌지 않습니다.
const DISPLAY_REPLACEMENTS = [
  // 퍼센트
  ["칠 점 이 퍼센트", "7.2%"],
  ["칠 점 일구 퍼센트", "7.19%"],
  ["삼십육 퍼센트", "36%"],
  ["사십오 퍼센트", "45%"],
  ["삼십칠 퍼센트", "37%"],
  ["칠십 퍼센트", "70%"],
  ["삼십 퍼센트", "30%"],
  ["이십 퍼센트", "20%"],
  ["육 퍼센트", "6%"],
  ["십 퍼센트", "10%"],
  // 금액 (EP02~)
  ["34만 9천7백 원", "34만 9,700원"],
  ["1억 3천5백만 원", "1억 3,500만 원"],
  ["5억 4천만 원", "5억 4,000만 원"],
  ["2천만 원", "2,000만 원"],
  ["1천만 원", "1,000만 원"],
  // 전화번호
  ["일삼오오 번", "1355번"],
  ["일삼삼이 번", "1332번"],
  ["일오칠칠의 일천 번", "1577-1000번"],
  // 달
  ["일월부터 삼월까지", "1월부터 3월까지"],
  ["유월", "6월"],
  ["사월", "4월"],
  ["칠월", "7월"],
];

const toMs = (t) => {
  const m = t.trim().match(/^(\d+):(\d+):(\d+)[,.](\d+)$/);
  if (!m) throw new Error(`시간 형식을 읽을 수 없습니다: ${t}`);
  const [, h, min, s, ms] = m.map(Number);
  return ((h * 60 + min) * 60 + s) * 1000 + ms;
};

const raw = fs.readFileSync(input, "utf8").replace(/^﻿/, "").replace(/\r\n/g, "\n");
const blocks = raw.trim().split(/\n\s*\n/);

const captions = blocks.map((block) => {
  const lines = block.split("\n");
  const timeLine = lines.find((l) => l.includes("-->"));
  if (!timeLine) throw new Error(`시간 줄이 없는 자막 블록: ${block}`);
  const [start, end] = timeLine.split("-->");
  const spoken = lines.slice(lines.indexOf(timeLine) + 1).join(" ").trim();
  let text = spoken;
  for (const [from, to] of DISPLAY_REPLACEMENTS) text = text.split(from).join(to);
  return { startMs: toMs(start), endMs: toMs(end), text, spoken };
});

fs.writeFileSync(output, JSON.stringify(captions, null, 2) + "\n");
console.log(`${captions.length}개 자막 → ${output} (마지막 끝: ${(captions.at(-1).endMs / 1000).toFixed(2)}초)`);
