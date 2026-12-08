import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import { COLORS } from "../ep01/theme";
import { Appear, Card, CheckIcon, Chip, Heading, PeopleIcon, PhoneIcon, useAppear } from "../ep01/ui";

// 쇼츠 가운데 크림색 카드 안에 들어가는 장면들.
// b(beats): 장면이 시작한 뒤 몇 프레임째에 요소를 띄울지.

type Beats = { b: number[] };

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

const formatNumber = (n: number) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ",");

const Hi: React.FC<{ color?: string; children: React.ReactNode }> = ({
  color = COLORS.orange,
  children,
}) => <span style={{ color }}>{children}</span>;

const Col: React.FC<{ gap?: number; children: React.ReactNode }> = ({ gap = 30, children }) => (
  <div
    style={{
      position: "absolute",
      inset: 0,
      padding: 44,
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      gap,
    }}
  >
    {children}
  </div>
);

const Small: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div style={{ fontSize: 28, color: COLORS.gray, opacity: 0.85 }}>{children}</div>
);

/** 오른쪽으로 자라나는 화살표 */
const GrowArrow: React.FC<{ at: number; width: number; color: string; flip?: boolean }> = ({
  at,
  width,
  color,
  flip = false,
}) => {
  const p = useAppear(at, 26);
  const w = Math.max(1, width * p);
  return (
    <svg width={width} height={56} style={{ transform: flip ? "scaleX(-1)" : undefined }}>
      <rect x={0} y={22} width={Math.max(0, w - 34)} height={12} rx={6} fill={color} />
      {p > 0.05 ? <polygon points={`${w - 40},4 ${w},28 ${w - 40},52`} fill={color} /> : null}
    </svg>
  );
};

// ───── 1. 시작: 표지로도 쓰이도록 첫 프레임부터 다 보이게 ─────
export const S1Question: React.FC = () => (
  <Col gap={10}>
    <Heading size={58} color={COLORS.gray} weight={700}>
      일찍 받으면 평생 최대
    </Heading>
    <Heading size={230} color={COLORS.red} weight={900} style={{ lineHeight: 1.05 }}>
      −30%
    </Heading>
    <Heading size={64} style={{ marginTop: 16 }}>
      알면서도 일찍 받는 분,
      <br />
      <Hi>몇 명</Hi>일까요?
    </Heading>
  </Col>
);

// ───── 2. 106만 명 ─────
export const S2Counter: React.FC = () => {
  const frame = useCurrentFrame();
  const value = interpolate(frame, [4, 50], [0, 1069034], {
    ...clamp,
    easing: Easing.out(Easing.cubic),
  });
  return (
    <Col gap={20}>
      <Appear pop>
        <PeopleIcon size={250} />
      </Appear>
      <Heading size={140} style={{ fontVariantNumeric: "tabular-nums", lineHeight: 1.1 }}>
        {formatNumber(Math.round(value))}
        <span style={{ fontSize: 86 }}>명</span>
      </Heading>
      <Appear at={24}>
        <Heading size={46} color={COLORS.gray} weight={700}>
          국민연금 조기수령자 · 2026년 7월
        </Heading>
      </Appear>
      <Small>출처: 국민연금공단 공표통계</Small>
    </Col>
  );
};

// ───── 3. 한 번 하면 평생 ─────
export const S3Lifetime: React.FC<Beats> = ({ b }) => (
  <Col gap={44}>
    <Appear>
      <Heading size={74}>
        이런 선택은 <Hi>한 번</Hi> 하면
      </Heading>
    </Appear>
    <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
      <Appear at={6} pop>
        <Chip color={COLORS.red} size={50}>
          매달 −30%
        </Chip>
      </Appear>
      <GrowArrow at={b[0] - 10} width={440} color={COLORS.red} />
    </div>
    <Appear at={b[0]} pop>
      <Heading size={130} color={COLORS.red} weight={900}>
        평생 갑니다
      </Heading>
    </Appear>
  </Col>
);

// ───── 4. 받기 시작하는 나이 ─────
export const S4StartAge: React.FC = () => (
  <Col gap={26}>
    <Appear>
      <Heading size={54} color={COLORS.gray} weight={700}>
        지금 50대가 국민연금을
        <br />
        받기 시작하는 나이
      </Heading>
    </Appear>
    <Appear at={10} pop>
      <Heading size={160} weight={900}>
        만 <Hi>64~65</Hi>세
      </Heading>
    </Appear>
    <Appear at={26}>
      <Heading size={40} color={COLORS.gray} weight={600}>
        1965~68년생 → 만 64세
        <br />
        1969년생 이후 → 만 65세
      </Heading>
    </Appear>
  </Col>
);

// ───── 5. 앞당기거나 늦출 수 있다 ─────
const Side: React.FC<{ at: number; color: string; title: string; flip?: boolean }> = ({
  at,
  color,
  title,
  flip,
}) => (
  <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 14, width: 300 }}>
    <GrowArrow at={at} width={260} color={color} flip={flip} />
    <Appear at={at + 8}>
      <Heading size={52} color={color} weight={800}>
        {title}
        <br />
        <span style={{ fontSize: 42 }}>최대 5년</span>
      </Heading>
    </Appear>
  </div>
);

export const S5Adjust: React.FC<Beats> = ({ b }) => (
  <Col gap={60}>
    <Appear>
      <Heading size={70}>
        받는 시기는
        <br />
        <Hi>내가 정할 수</Hi> 있어요
      </Heading>
    </Appear>
    <div style={{ display: "flex", alignItems: "flex-start", gap: 10 }}>
      <Side at={b[0]} color={COLORS.red} title="앞당기기" flip />
      <Appear at={4} pop>
        <div
          style={{
            width: 220,
            height: 160,
            borderRadius: 30,
            background: COLORS.navy,
            color: "white",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            marginTop: -50,
          }}
        >
          <div style={{ fontSize: 36, fontWeight: 700, opacity: 0.85 }}>기본</div>
          <div style={{ fontSize: 46, fontWeight: 800 }}>64~65세</div>
        </div>
      </Appear>
      <Side at={b[1]} color={COLORS.green} title="늦추기" />
    </div>
  </Col>
);

// ───── 6. 막대그래프: 70% / 100% / 136% ─────
const Bar: React.FC<{ pct: number; label: string; note: string; color: string; at: number }> = ({
  pct,
  label,
  note,
  color,
  at,
}) => {
  const p = useAppear(at, 28);
  const maxH = 300;
  const h = (pct / 136) * maxH * p;
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        width: 270,
        opacity: Math.min(1, p * 2),
      }}
    >
      <div
        style={{
          height: maxH + 86,
          display: "flex",
          flexDirection: "column",
          justifyContent: "flex-end",
          alignItems: "center",
        }}
      >
        <div style={{ fontSize: 68, fontWeight: 900, color, marginBottom: 8 }}>{pct}%</div>
        <div style={{ width: 170, height: h, background: color, borderRadius: "16px 16px 0 0" }} />
      </div>
      <div style={{ width: 240, height: 6, background: COLORS.navy, opacity: 0.25 }} />
      <div style={{ fontSize: 46, fontWeight: 800, color: COLORS.navy, marginTop: 12 }}>{label}</div>
      <div style={{ fontSize: 34, fontWeight: 700, color: COLORS.gray, marginTop: 4 }}>{note}</div>
    </div>
  );
};

export const S6Bars: React.FC<Beats> = ({ b }) => (
  <Col gap={22}>
    <Appear>
      <Heading size={60}>평생 받는 연금액</Heading>
    </Appear>
    <div style={{ display: "flex", alignItems: "flex-end", gap: 16 }}>
      <Bar pct={70} label="5년 일찍" note="1년 −6%" color={COLORS.red} at={b[0]} />
      <Bar pct={100} label="제때" note="기본" color={COLORS.navy} at={6} />
      <Bar pct={136} label="5년 늦게" note="1년 +7.2%" color={COLORS.green} at={b[1]} />
    </div>
  </Col>
);

// ───── 7. 무조건 늦게? ─────
export const S7NotAlways: React.FC<Beats> = ({ b }) => (
  <Col gap={50}>
    <Appear>
      <Heading size={76}>
        무조건 늦게
        <br />
        받는 게 좋을까요?
      </Heading>
    </Appear>
    <Appear at={b[0]} pop>
      <Heading size={100} color={COLORS.orange} weight={900}>
        꼭 그렇진 않아요
      </Heading>
    </Appear>
  </Col>
);

// ───── 8. 일찍 / 늦게, 누구에게 유리할까 ─────
const ReasonCard: React.FC<{ title: string; items: string[]; color: string }> = ({
  title,
  items,
  color,
}) => (
  <Card accent={color} style={{ width: 860, boxSizing: "border-box", padding: "24px 44px 30px" }}>
    <Heading size={50} color={color} style={{ textAlign: "left", marginBottom: 6 }}>
      {title}
    </Heading>
    {items.map((it) => (
      <div
        key={it}
        style={{
          display: "flex",
          alignItems: "center",
          gap: 20,
          marginTop: 14,
          fontSize: 44,
          fontWeight: 700,
          color: COLORS.navy,
        }}
      >
        <CheckIcon size={50} color={color} />
        {it}
      </div>
    ))}
  </Card>
);

export const S8Who: React.FC<Beats> = ({ b }) => (
  <Col gap={28}>
    <Appear at={b[0]}>
      <ReasonCard
        title="일찍 받는 게 나을 때"
        items={["건강이 좋지 않을 때", "당장 생활비가 급할 때"]}
        color={COLORS.red}
      />
    </Appear>
    <Appear at={b[1]}>
      <ReasonCard
        title="늦게 받는 게 유리할 때"
        items={["아직 일을 하고 있을 때", "건강에 자신이 있을 때"]}
        color={COLORS.green}
      />
    </Appear>
  </Col>
);

// ───── 9. 오늘 저녁 할 일 ─────
export const S9Tonight: React.FC<Beats> = ({ b }) => (
  <Col gap={34}>
    <Appear>
      <Chip size={46}>오늘 저녁 할 일</Chip>
    </Appear>
    <Appear at={6}>
      <Heading size={92} weight={900}>
        내 예상 연금액
        <br />
        <Hi>조회</Hi>해 보기
      </Heading>
    </Appear>
    <Appear at={b[0]}>
      <Card style={{ display: "flex", alignItems: "center", gap: 26, padding: "28px 44px" }}>
        <PhoneIcon size={76} />
        <div>
          <Heading size={54} style={{ textAlign: "left" }}>
            국민연금공단 <Hi>1355</Hi>
          </Heading>
          <Heading size={38} color={COLORS.gray} weight={700} style={{ textAlign: "left" }}>
            ‘내 곁에 국민연금’ 앱
          </Heading>
        </div>
      </Card>
    </Appear>
  </Col>
);
