import React from "react";
import { COLORS } from "../ep01/theme";
import { Appear, Card, Chip, Heading, NumberCircle, PhoneIcon, useAppear } from "../ep01/ui";
import { Arrow, MUTED } from "../ep02/visuals";
import { type Beats, Col, Hi, Small } from "../shorts/kit";

// EP02 쇼츠 가운데 크림색 카드(안쪽 약 880×630) 안에 들어가는 장면들.

// ───── 1. 시작: 표지로도 쓰이도록 첫 프레임부터 다 보이게 ─────
const AmountCard: React.FC<{ label: string; amount: string; color: string }> = ({
  label,
  amount,
  color,
}) => (
  <Card accent={color} style={{ width: 800, boxSizing: "border-box", padding: "22px 30px 26px" }}>
    <Heading size={46} color={COLORS.gray} weight={700}>
      {label}
    </Heading>
    <Heading size={104} color={color} weight={900} style={{ whiteSpace: "nowrap", lineHeight: 1.15 }}>
      {amount}
    </Heading>
  </Card>
);

export const S1Compare: React.FC = () => (
  <Col gap={20}>
    <Heading size={54} color={COLORS.gray} weight={700}>
      같은 기초연금인데, 한 달에…
    </Heading>
    <AmountCard label="누구는" amount="38만 원" color={COLORS.green} />
    <AmountCard label="누구는 지금 그대로" amount="34만 9,700원" color={MUTED} />
    <Small>2027년 4월부터 · 정부 계획 (예정)</Small>
  </Col>
);

// ───── 2. 소득에 따라 세 구간 ─────
const TIER_COLORS = [COLORS.green, COLORS.blue, MUTED];

export const S2ThreeTiers: React.FC<Beats> = ({ b }) => (
  <Col gap={40}>
    <Appear>
      <Heading size={72}>기초연금이 소득에 따라</Heading>
    </Appear>
    <div style={{ display: "flex", gap: 36 }}>
      {TIER_COLORS.map((color, i) => (
        <Appear key={color} at={b[0] - 6 + i * 6} pop>
          <NumberCircle n={i + 1} size={150} color={color} />
        </Appear>
      ))}
    </div>
    <Appear at={b[0]} pop>
      <Heading size={124} weight={900}>
        <Hi>세 구간</Hi>으로
      </Heading>
    </Appear>
  </Col>
);

// ───── 3. 구간별 금액 ─────
const TierRow: React.FC<{
  label: string;
  amount: string;
  color: string;
  tag?: { text: string; color: string };
  at: number;
}> = ({ label, amount, color, tag, at }) => (
  <Appear at={at}>
    <div
      style={{
        position: "relative",
        width: 860,
        boxSizing: "border-box",
        display: "flex",
        alignItems: "center",
        gap: 20,
        padding: "22px 34px",
        background: COLORS.card,
        borderRadius: 28,
        borderLeft: `16px solid ${color}`,
        boxShadow: "0 10px 30px rgba(27, 47, 75, 0.12)",
      }}
    >
      <div style={{ width: 250, fontSize: 50, fontWeight: 800, color: COLORS.navy, whiteSpace: "nowrap" }}>
        {label}
      </div>
      <div style={{ fontSize: 78, fontWeight: 900, color, whiteSpace: "nowrap", letterSpacing: "-0.02em" }}>
        {amount}
      </div>
      {tag ? (
        <div
          style={{
            position: "absolute",
            top: -22,
            right: 26,
            background: tag.color,
            color: "white",
            fontSize: 34,
            fontWeight: 800,
            padding: "6px 22px",
            borderRadius: 999,
          }}
        >
          {tag.text}
        </div>
      ) : null}
    </div>
  </Appear>
);

export const S3TierRows: React.FC<Beats> = ({ b }) => (
  <Col gap={34}>
    <Appear>
      <Heading size={54}>
        혼자 받을 때 한 달 <span style={{ color: COLORS.gray, fontSize: 40 }}>(예정)</span>
      </Heading>
    </Appear>
    <TierRow
      label="하위 30%"
      amount="38만 원"
      color={COLORS.green}
      tag={{ text: "+3만 원", color: COLORS.green }}
      at={b[0]}
    />
    <TierRow label="30~45%" amount="약 35만 9천 원" color={COLORS.blue} at={b[1]} />
    <TierRow
      label="45~70%"
      amount="34만 9,700원"
      color={MUTED}
      tag={{ text: "지금과 같음", color: MUTED }}
      at={b[2]}
    />
  </Col>
);

// ───── 4. 부부 감액 20% → 10% ─────
export const S4CoupleCut: React.FC<Beats> = ({ b }) => {
  const strike = useAppear(b[1] - 4, 16);
  return (
    <Col gap={44}>
      <Appear>
        <Heading size={62}>
          부부가 함께 받으면
          <br />
          깎는 비율
        </Heading>
      </Appear>
      <div style={{ display: "flex", alignItems: "center", gap: 26 }}>
        <Appear at={b[0]}>
          <div style={{ position: "relative" }}>
            <Heading size={140} color={COLORS.red} weight={900}>
              20%
            </Heading>
            <div
              style={{
                position: "absolute",
                left: -8,
                top: "52%",
                height: 14,
                width: `${strike * 106}%`,
                background: COLORS.navy,
                borderRadius: 7,
              }}
            />
          </div>
        </Appear>
        <Appear at={b[1] - 4}>
          <Arrow width={96} color={COLORS.gray} />
        </Appear>
        <Appear at={b[1]} pop>
          <Heading size={140} color={COLORS.green} weight={900}>
            10%
          </Heading>
        </Appear>
      </div>
      <Appear at={b[1] + 8}>
        <Chip color={COLORS.green} size={46}>
          소득 하위 45% 부부까지 (예정)
        </Chip>
      </Appear>
    </Col>
  );
};

// ───── 5. 하위 30% 부부 예시 ─────
const CoupleBar: React.FC<{ label: string; value: number; text: string; color: string; at: number }> = ({
  label,
  value,
  text,
  color,
  at,
}) => {
  const p = useAppear(at, 26);
  return (
    <div style={{ width: 860, opacity: Math.min(1, p * 2) }}>
      <div style={{ fontSize: 44, fontWeight: 800, color: COLORS.navy, marginBottom: 10 }}>{label}</div>
      <div
        style={{
          width: (860 * value * p) / 68.4,
          height: 112,
          background: color,
          borderRadius: 20,
          display: "flex",
          alignItems: "center",
          justifyContent: "flex-end",
          paddingRight: 32,
          boxSizing: "border-box",
          overflow: "hidden",
        }}
      >
        <span style={{ fontSize: 62, fontWeight: 900, color: "white", whiteSpace: "nowrap", opacity: p }}>
          {text}
        </span>
      </div>
    </div>
  );
};

export const S5CoupleExample: React.FC<Beats> = ({ b }) => (
  <Col gap={26}>
    <Appear>
      <Heading size={56}>
        하위 30% 부부, <Hi>둘이 합쳐</Hi> 한 달
      </Heading>
    </Appear>
    <CoupleBar label="지금" value={56} text="약 56만 원" color={MUTED} at={b[0]} />
    <CoupleBar label="바뀐 뒤" value={68.4} text="약 68만 원" color={COLORS.green} at={b[1]} />
    <Appear at={b[2]} pop>
      <Chip color={COLORS.orange} size={54}>
        한 달 +12만 원 넘게 (예정)
      </Chip>
    </Appear>
    <Small>34만 9,700원 × 2명 × 80% → 38만 원 × 2명 × 90%</Small>
  </Col>
);

// ───── 6. 아직 확정 전 ─────
const StepRow: React.FC<{ n: number; name: string; status: string; done: boolean; at: number }> = ({
  n,
  name,
  status,
  done,
  at,
}) => (
  <Appear at={at}>
    <div
      style={{
        width: 820,
        boxSizing: "border-box",
        display: "flex",
        alignItems: "center",
        gap: 24,
        padding: "18px 30px",
        background: COLORS.card,
        borderRadius: 24,
        boxShadow: "0 8px 24px rgba(27, 47, 75, 0.1)",
        opacity: done ? 1 : 0.92,
      }}
    >
      <NumberCircle n={n} size={64} color={done ? COLORS.green : MUTED} />
      <div style={{ flex: 1, fontSize: 48, fontWeight: 800, color: COLORS.navy }}>{name}</div>
      <div style={{ fontSize: 40, fontWeight: 800, color: done ? COLORS.green : COLORS.gray }}>{status}</div>
    </div>
  </Appear>
);

export const S6Pending: React.FC<Beats> = ({ b }) => (
  <Col gap={22}>
    <Appear>
      <Heading size={64}>아직 국회 절차 중</Heading>
    </Appear>
    <StepRow n={1} name="보건복지위원회" status="12월 7일 통과" done at={b[0]} />
    <StepRow n={2} name="법제사법위원회" status="남음" done={false} at={b[0] + 6} />
    <StepRow n={3} name="본회의" status="남음" done={false} at={b[0] + 12} />
    <Appear at={b[1]} style={{ marginTop: 14 }}>
      <Chip color={COLORS.orange} size={46}>
        날짜와 금액은 달라질 수 있어요
      </Chip>
    </Appear>
  </Col>
);

// ───── 7. 오늘 저녁 할 일 ─────
export const S7Tonight: React.FC<Beats> = ({ b }) => (
  <Col gap={32}>
    <Appear>
      <Chip size={46}>오늘 저녁 할 일</Chip>
    </Appear>
    <Appear at={6}>
      <Heading size={84} weight={900}>
        복지로 <Hi>모의계산</Hi>으로
        <br />
        내 소득인정액 확인
      </Heading>
    </Appear>
    <Appear at={b[0]}>
      <Card style={{ display: "flex", alignItems: "center", gap: 26, padding: "26px 44px" }}>
        <PhoneIcon size={72} />
        <div>
          <Heading size={50} style={{ textAlign: "left" }}>
            국민연금공단 <Hi>1355</Hi>
          </Heading>
          <Heading size={38} color={COLORS.gray} weight={700} style={{ textAlign: "left" }}>
            또는 가까운 주민센터
          </Heading>
        </div>
      </Card>
    </Appear>
  </Col>
);
