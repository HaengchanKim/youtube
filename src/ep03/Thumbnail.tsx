import React from "react";
import { ThumbnailFrame, ThumbCopy } from "../ep02/Thumbnail";

// EP03 썸네일 후보 3개. 틀은 EP02와 같고(episodes/THUMBNAIL_STYLE.md) 글자만 바꿉니다.
// 대본(episodes/ep03-health-insurance/script.md)의 지침대로 "폭탄", "0원" 같은 말은 쓰지 않습니다.
export const EP03_THUMB_COPY: Record<"A" | "B" | "C", ThumbCopy> = {
  // A (추천): 걱정 해소 + 줄이는 법
  A: {
    lines: [[{ t: "은퇴 후" }], [{ t: "건보료 걱정" }], [{ t: "매달 보험료" }], [{ t: "줄이는", o: true }, { t: " 법" }]],
    sub: "피부양자·임의계속가입 3가지 방법",
    tags: ["건강보험", "국민연금"],
  },
  // B: 부부 동반 피부양자 탈락
  B: {
    lines: [[{ t: "연금 받다가" }], [{ t: "피부양자 탈락?" }], [{ t: "부부가 함께" }], [{ t: "지키는", o: true }, { t: " 법" }]],
    sub: "연 소득 2,000만 원 기준 · 부부 모두 확인",
    tags: ["건강보험", "피부양자"],
  },
  // C: 퇴직 직후 (임의계속가입)
  C: {
    lines: [[{ t: "퇴직하면" }], [{ t: "건보료 오른다?" }], [{ t: "3년 동안" }], [{ t: "그대로", o: true }, { t: " 내는 법" }]],
    sub: "임의계속가입·조정 신청까지 총정리",
    tags: ["건강보험", "임의계속"],
  },
};

export const Ep03Thumbnail: React.FC<{ variant: "A" | "B" | "C" }> = ({ variant }) => (
  <ThumbnailFrame copy={EP03_THUMB_COPY[variant]} />
);
