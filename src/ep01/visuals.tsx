import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import { COLORS, STRATEGIES } from "./theme";
import {
  Appear,
  Card,
  CheckIcon,
  Chip,
  CoinIcon,
  Heading,
  HouseIcon,
  NumberCircle,
  PeopleIcon,
  PhoneIcon,
  Source,
  Stage,
  WarningIcon,
  useAppear,
} from "./ui";

// 각 장면은 b(beats) 배열을 받습니다: 이 장면이 시작한 뒤 몇 프레임째에 요소를 띄울지.

type Beats = { b: number[] };

const formatNumber = (n: number) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ",");

const Hi: React.FC<{ color?: string; children: React.ReactNode }> = ({
  color = COLORS.orange,
  children,
}) => <span style={{ color }}>{children}</span>;

// ───────────── 장면 1. 시작 ─────────────

export const HookQuestion: React.FC = () => (
  <Stage>
    <Appear>
      <Chip>국민연금 일찍 받기</Chip>
    </Appear>
    <Appear at={8}>
      <Heading size={116}>
        최대 <Hi color={COLORS.red}>30%</Hi> 덜 받는데도
      </Heading>
    </Appear>
    <Appear at={24}>
      <Heading size={80} color={COLORS.gray} weight={700}>
        몇 명이나 일찍 받을까요?
      </Heading>
    </Appear>
  </Stage>
);

export const HookCounter: React.FC = () => {
  const frame = useCurrentFrame();
  const value = interpolate(frame, [4, 54], [0, 1069034], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  return (
    <Stage>
      <Heading size={210} style={{ fontVariantNumeric: "tabular-nums" }}>
        {formatNumber(Math.round(value))}
        <span style={{ fontSize: 120 }}>명</span>
      </Heading>
      <Appear at={24}>
        <Heading size={56} color={COLORS.gray} weight={700}>
          국민연금 조기수령자 · 2026년 7월 기준
        </Heading>
      </Appear>
      <Source>출처: 국민연금공단 공표통계 (2026년 7월)</Source>
    </Stage>
  );
};

export const HookLifetime: React.FC<Beats> = ({ b }) => (
  <Stage style={{ gap: 56 }}>
    <Appear at={b[0]}>
      <Heading size={80} color={COLORS.gray} weight={700}>
        당장 생활비가 급해서…
      </Heading>
    </Appear>
    <Appear at={b[1]} pop>
      <Heading size={124}>
        한 번 정하면, <Hi>평생</Hi> 갑니다
      </Heading>
    </Appear>
  </Stage>
);

export const StrategyPill: React.FC<{ n: number; label: string }> = ({ n, label }) => (
  <div
    style={{
      display: "flex",
      alignItems: "center",
      gap: 16,
      background: COLORS.card,
      borderRadius: 999,
      padding: "14px 34px 14px 14px",
      boxShadow: "0 10px 30px rgba(27, 47, 75, 0.12)",
    }}
  >
    <NumberCircle n={n} size={64} />
    <span style={{ fontSize: 42, fontWeight: 700, color: COLORS.navy }}>{label}</span>
  </div>
);

export const HookTitle: React.FC = () => (
  <Stage style={{ gap: 44 }}>
    <Appear>
      <Chip color={COLORS.navy}>50대 · 60대 · 70대</Chip>
    </Appear>
    <Appear at={6}>
      <Heading size={128}>
        노후 대비 전략 <Hi>4가지</Hi>
      </Heading>
    </Appear>
    <div style={{ display: "flex", gap: 26 }}>
      {STRATEGIES.map((s, i) => (
        <Appear key={s.n} at={24 + i * 12}>
          <StrategyPill n={s.n} label={s.short} />
        </Appear>
      ))}
    </div>
  </Stage>
);

// ───────────── 장면 2. 인사 ─────────────

export const Greeting: React.FC<Beats> = ({ b }) => (
  <Stage style={{ gap: 60 }}>
    <Appear at={b[0]} pop>
      <Heading size={140}>안녕하세요</Heading>
    </Appear>
    <Appear at={b[1]}>
      <Card style={{ display: "flex", alignItems: "center", gap: 36, maxWidth: 1450 }}>
        <CheckIcon size={88} />
        <Heading size={56} weight={700} style={{ textAlign: "left" }}>
          <Hi>오늘 저녁 바로</Hi> 해 볼 수 있는 일을 알려 드려요
        </Heading>
      </Card>
    </Appear>
  </Stage>
);

// ───────────── 전략 제목 카드 (공통) ─────────────

export const StrategyTitle: React.FC<{ n: number; sub: string }> = ({ n, sub }) => {
  const p = useAppear(0, 24);
  const title = STRATEGIES[n - 1].title;
  return (
    <Stage style={{ flexDirection: "row", gap: 80 }}>
      <div
        style={{
          width: 300,
          height: 300,
          borderRadius: 150,
          background: COLORS.orange,
          color: "white",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: 190,
          fontWeight: 800,
          opacity: p,
          transform: `scale(${0.6 + 0.4 * p})`,
          boxShadow: "0 20px 50px rgba(232, 131, 58, 0.35)",
          flexShrink: 0,
        }}
      >
        {n}
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
        <Appear at={6}>
          <div style={{ fontSize: 54, fontWeight: 800, color: COLORS.orange }}>전략 {n}</div>
        </Appear>
        <Appear at={10}>
          <div
            style={{
              fontSize: 96,
              fontWeight: 800,
              color: COLORS.navy,
              letterSpacing: "-0.03em",
              lineHeight: 1.15,
            }}
          >
            {title}
          </div>
        </Appear>
        <Appear at={18}>
          <div style={{ fontSize: 52, fontWeight: 600, color: COLORS.gray }}>{sub}</div>
        </Appear>
      </div>
    </Stage>
  );
};

// ───────────── 장면 3. 전략 ① 내 노후 숫자 ─────────────

export const TwoQuestions: React.FC = () => (
  <Stage style={{ gap: 56 }}>
    <Appear>
      <Heading size={60} color={COLORS.gray} weight={700}>
        노후 준비가 막막한 이유
      </Heading>
    </Appear>
    <div style={{ display: "flex", gap: 60 }}>
      <Appear at={14}>
        <Card accent={COLORS.red} style={{ width: 660, textAlign: "center", padding: "56px 40px" }}>
          <Heading size={80}>얼마가 필요할까?</Heading>
        </Card>
      </Appear>
      <Appear at={34}>
        <Card accent={COLORS.blue} style={{ width: 660, textAlign: "center", padding: "56px 40px" }}>
          <Heading size={80}>얼마가 들어올까?</Heading>
        </Card>
      </Appear>
    </div>
  </Stage>
);

const BAR_SCALE = 860 / 300; // 300만 원 = 860px

const BarRow: React.FC<{
  label: string;
  value: number;
  color: string;
  at: number;
  gapTo?: number;
  gapAt?: number;
}> = ({ label, value, color, at, gapTo, gapAt = 0 }) => {
  const p = useAppear(at, 30);
  const g = useAppear(gapAt, 20);
  const width = value * BAR_SCALE * p;
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 40, opacity: Math.min(1, p * 2) }}>
      <div
        style={{
          width: 470,
          fontSize: 50,
          fontWeight: 700,
          color: COLORS.navy,
          textAlign: "right",
          flexShrink: 0,
        }}
      >
        {label}
      </div>
      <div style={{ position: "relative", width: 960, height: 100 }}>
        <div
          style={{
            position: "absolute",
            left: 0,
            top: 0,
            height: 100,
            width,
            background: color,
            borderRadius: 16,
            display: "flex",
            alignItems: "center",
            justifyContent: "flex-end",
            paddingRight: 26,
            boxSizing: "border-box",
            overflow: "hidden",
          }}
        >
          <span
            style={{ fontSize: 54, fontWeight: 800, color: "white", whiteSpace: "nowrap", opacity: p }}
          >
            {value}만 원
          </span>
        </div>
        {gapTo !== undefined ? (
          <div
            style={{
              position: "absolute",
              left: value * BAR_SCALE + 8,
              top: 0,
              height: 100,
              width: (gapTo - value) * BAR_SCALE - 8,
              border: `5px dashed ${COLORS.red}`,
              borderRadius: 16,
              boxSizing: "border-box",
              opacity: g,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <span
              style={{
                fontSize: 40,
                fontWeight: 800,
                color: COLORS.red,
                whiteSpace: "nowrap",
                transform: "translateY(92px)",
              }}
            >
              약 {gapTo - value}만 원 부족
            </span>
          </div>
        ) : null}
      </div>
    </div>
  );
};

export const LivingCostChart: React.FC<Beats> = ({ b }) => (
  <Stage style={{ gap: 40 }}>
    <Appear>
      <Heading size={64}>한 달 노후 생활비 vs 국민연금</Heading>
    </Appear>
    <div style={{ display: "flex", flexDirection: "column", gap: 34, marginBottom: 40 }}>
      <BarRow label="부부 적정 생활비" value={298} color={COLORS.navy} at={b[0]} />
      <BarRow label="부부 최소 생활비" value={217} color={COLORS.blue} at={b[1]} />
      <BarRow
        label="부부 국민연금 평균"
        value={120}
        color={COLORS.red}
        at={b[2]}
        gapTo={217}
        gapAt={b[3]}
      />
    </div>
    <Source>
      출처: 국민연금연구원 국민노후보장패널(2024), 부부 합산 평균 노령연금(2026년 5월)
    </Source>
  </Stage>
);

const TowerLayer: React.FC<{ floor: string; name: string; color: string; at: number }> = ({
  floor,
  name,
  color,
  at,
}) => (
  <Appear at={at} y={-60}>
    <div
      style={{
        width: 720,
        height: 128,
        background: color,
        borderRadius: 22,
        display: "flex",
        alignItems: "center",
        gap: 34,
        padding: "0 44px",
        boxSizing: "border-box",
        boxShadow: "0 12px 30px rgba(27, 47, 75, 0.18)",
      }}
    >
      <span
        style={{
          fontSize: 40,
          fontWeight: 800,
          color,
          background: "white",
          borderRadius: 14,
          padding: "6px 18px",
        }}
      >
        {floor}
      </span>
      <span style={{ fontSize: 62, fontWeight: 800, color: "white" }}>{name}</span>
    </div>
  </Appear>
);

export const PensionTower: React.FC<Beats> = ({ b }) => (
  <Stage style={{ flexDirection: "row", gap: 100 }}>
    <Appear at={b[3]}>
      <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
        <Heading size={104} style={{ textAlign: "left" }}>
          연금 <Hi>3층 탑</Hi>
        </Heading>
        <Heading size={50} color={COLORS.gray} weight={700} style={{ textAlign: "left" }}>
          세 가지를 합쳐서 계산하세요
        </Heading>
      </div>
    </Appear>
    <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
      <TowerLayer floor="3층" name="개인연금" color={COLORS.orange} at={b[2]} />
      <TowerLayer floor="2층" name="퇴직연금" color={COLORS.blue} at={b[1]} />
      <TowerLayer floor="1층" name="국민연금" color={COLORS.navy} at={b[0]} />
    </div>
  </Stage>
);

const LookupCard: React.FC<{ title: string; lines: React.ReactNode[]; accent: string }> = ({
  title,
  lines,
  accent,
}) => (
  <Card accent={accent} style={{ width: 760, minHeight: 330, boxSizing: "border-box" }}>
    <Heading size={54} style={{ textAlign: "left", marginBottom: 26 }}>
      {title}
    </Heading>
    {lines.map((l, i) => (
      <div key={i} style={{ fontSize: 50, fontWeight: 700, color: COLORS.navy, marginTop: 14 }}>
        {l}
      </div>
    ))}
  </Card>
);

export const LookupCards: React.FC<Beats> = ({ b }) => (
  <Stage style={{ gap: 48 }}>
    <Appear at={b[0]}>
      <Heading size={64}>확인하는 방법, 어렵지 않습니다</Heading>
    </Appear>
    <div style={{ display: "flex", gap: 50 }}>
      <Appear at={b[1]}>
        <LookupCard
          accent={COLORS.navy}
          title="국민연금 예상 연금액"
          lines={[
            "‘내 곁에 국민연금’ 앱",
            <span key="p" style={{ display: "flex", alignItems: "center", gap: 14 }}>
              <PhoneIcon size={56} /> 전화 <Hi>1355</Hi>
            </span>,
          ]}
        />
      </Appear>
      <Appear at={b[2]}>
        <LookupCard
          accent={COLORS.orange}
          title="퇴직연금 · 개인연금까지"
          lines={["금융감독원 ‘통합연금포털’", <Hi key="h">한 번에 조회</Hi>]}
        />
      </Appear>
    </div>
  </Stage>
);

const BlankLine: React.FC<{ label: string; color: string }> = ({ label, color }) => (
  <div style={{ display: "flex", alignItems: "flex-end", gap: 30, fontSize: 60, fontWeight: 800 }}>
    <span style={{ color, width: 300 }}>{label}</span>
    <span
      style={{ width: 420, borderBottom: `5px solid ${COLORS.lightGray}`, height: 60, display: "block" }}
    />
    <span style={{ color: COLORS.navy }}>만 원</span>
  </div>
);

export const WriteItDown: React.FC<Beats> = ({ b }) => (
  <Stage style={{ gap: 56 }}>
    <Appear at={b[0]}>
      <Card style={{ padding: "60px 90px", display: "flex", flexDirection: "column", gap: 50 }}>
        <BlankLine label="들어올 돈" color={COLORS.blue} />
        <BlankLine label="나갈 돈" color={COLORS.red} />
      </Card>
    </Appear>
    <Appear at={b[1]} pop>
      <Heading size={84}>
        이것이 <Hi>노후 준비의 시작</Hi>입니다
      </Heading>
    </Appear>
  </Stage>
);

// ───────────── 장면 4. 전략 ② 국민연금 받는 시기 ─────────────

export const StartAge: React.FC = () => (
  <Stage style={{ gap: 30 }}>
    <Appear>
      <Heading size={56} color={COLORS.gray} weight={700}>
        지금 50대가 국민연금을 받기 시작하는 나이
      </Heading>
    </Appear>
    <Appear at={10} pop>
      <Heading size={190}>
        만 <Hi>64~65</Hi>세
      </Heading>
    </Appear>
    <Appear at={26}>
      <Heading size={42} color={COLORS.gray} weight={600}>
        1965~68년생 만 64세 · 1969년생 이후 만 65세
      </Heading>
    </Appear>
  </Stage>
);

const TimingBar: React.FC<{
  pct: number;
  label: string;
  note: string;
  color: string;
  at: number;
}> = ({ pct, label, note, color, at }) => {
  const p = useAppear(at, 28);
  const maxH = 320;
  const h = (pct / 136) * maxH * p;
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        width: 380,
        opacity: Math.min(1, p * 2),
      }}
    >
      {/* 막대 바로 위에 % 표시: 막대 높이와 함께 올라감 */}
      <div
        style={{
          height: maxH + 100,
          display: "flex",
          flexDirection: "column",
          justifyContent: "flex-end",
          alignItems: "center",
        }}
      >
        <div style={{ fontSize: 76, fontWeight: 800, color, marginBottom: 10 }}>{pct}%</div>
        <div style={{ width: 210, height: h, background: color, borderRadius: "18px 18px 0 0" }} />
      </div>
      <div style={{ width: 300, height: 6, background: COLORS.navy, opacity: 0.25 }} />
      <div style={{ fontSize: 52, fontWeight: 800, color: COLORS.navy, marginTop: 16 }}>{label}</div>
      <div style={{ fontSize: 40, fontWeight: 700, color: COLORS.gray, marginTop: 6 }}>{note}</div>
    </div>
  );
};

export const TimingBars: React.FC<Beats> = ({ b }) => (
  <Stage style={{ gap: 24 }}>
    <Appear at={b[0]}>
      <Heading size={58}>언제 받느냐에 따라 평생 달라지는 연금액</Heading>
    </Appear>
    <div style={{ display: "flex", alignItems: "flex-end", gap: 40 }}>
      <TimingBar pct={70} label="5년 일찍" note="1년마다 −6%" color={COLORS.red} at={b[1]} />
      <TimingBar pct={100} label="제때" note="기본 연금액" color={COLORS.navy} at={b[0] + 10} />
      <TimingBar pct={136} label="5년 늦게" note="1년마다 +7.2%" color={COLORS.green} at={b[2]} />
    </div>
  </Stage>
);

const ReasonCard: React.FC<{ title: string; items: string[]; color: string }> = ({
  title,
  items,
  color,
}) => (
  <Card accent={color} style={{ width: 720, boxSizing: "border-box" }}>
    <Heading size={58} color={color} style={{ textAlign: "left", marginBottom: 28 }}>
      {title}
    </Heading>
    {items.map((it) => (
      <div
        key={it}
        style={{ display: "flex", alignItems: "center", gap: 22, marginTop: 18, fontSize: 50, fontWeight: 700, color: COLORS.navy }}
      >
        <CheckIcon size={58} color={color} />
        {it}
      </div>
    ))}
  </Card>
);

export const EarlyOrLate: React.FC<Beats> = ({ b }) => (
  <Stage style={{ gap: 44 }}>
    <Appear at={b[0]}>
      <Heading size={66}>
        무조건 늦게 받는 게 좋을까요? <Hi>꼭 그렇진 않아요</Hi>
      </Heading>
    </Appear>
    <div style={{ display: "flex", gap: 50 }}>
      <Appear at={b[1]}>
        <ReasonCard
          title="일찍 받는 게 나을 때"
          items={["건강이 좋지 않을 때", "당장 생활비가 급할 때"]}
          color={COLORS.red}
        />
      </Appear>
      <Appear at={b[2]}>
        <ReasonCard
          title="늦게 받는 게 유리할 때"
          items={["아직 일을 하고 있을 때", "건강에 자신이 있을 때"]}
          color={COLORS.green}
        />
      </Appear>
    </div>
  </Stage>
);

export const WorkIncomeRule: React.FC<Beats> = ({ b }) => (
  <Stage style={{ gap: 40 }}>
    <Appear at={b[0]}>
      <Chip>2026년 6월부터 달라진 점</Chip>
    </Appear>
    <Appear at={b[0] + 10}>
      <Card style={{ textAlign: "center", padding: "50px 90px" }}>
        <Heading size={56} weight={700}>
          일해서 버는 소득이
        </Heading>
        <Heading size={112} style={{ margin: "10px 0" }}>
          월 약 <Hi>519만 원</Hi> 미만이면
        </Heading>
        <Heading size={64} color={COLORS.green}>
          국민연금이 깎이지 않습니다
        </Heading>
      </Card>
    </Appear>
    <Appear at={b[1]}>
      <Heading size={54} weight={700}>
        → 서둘러 받을 이유가 줄었습니다
      </Heading>
    </Appear>
    <Source>2026년 기준 (A값 약 319만 원 + 200만 원) · 보건복지부</Source>
  </Stage>
);

// ───────────── 장면 5. 전략 ③ 주택연금 ─────────────

export const HouseToPension: React.FC<Beats> = ({ b }) => {
  const coins = [0, 1, 2];
  return (
    <Stage style={{ flexDirection: "row", gap: 90 }}>
      <Appear at={b[0]} pop>
        <HouseIcon size={380} />
      </Appear>
      <div style={{ display: "flex", flexDirection: "column", gap: 34, width: 980 }}>
        <Appear at={b[0] + 8}>
          <Heading size={66} style={{ textAlign: "left" }}>
            재산 대부분이 집에 묶여 있고
          </Heading>
        </Appear>
        <Appear at={b[1]}>
          <Heading size={70} color={COLORS.red} style={{ textAlign: "left" }}>
            정작 쓸 현금은 부족
          </Heading>
        </Appear>
        <Appear at={b[2]}>
          <Card style={{ display: "flex", alignItems: "center", gap: 30, padding: "34px 44px" }}>
            <div style={{ display: "flex" }}>
              {coins.map((i) => (
                <Appear key={i} at={b[2] + 10 + i * 8} y={-50} style={{ marginLeft: i ? -30 : 0 }}>
                  <CoinIcon size={100} />
                </Appear>
              ))}
            </div>
            <div>
              <Heading size={58} style={{ textAlign: "left" }}>
                주택연금
              </Heading>
              <Heading size={46} color={COLORS.gray} weight={700} style={{ textAlign: "left" }}>
                살면서 · 평생 · 매달 받는 연금
              </Heading>
            </div>
          </Card>
        </Appear>
      </div>
    </Stage>
  );
};

export const HousingConditions: React.FC = () => (
  <Stage style={{ gap: 44 }}>
    <Appear>
      <Heading size={76}>주택연금 신청 조건</Heading>
    </Appear>
    <Card style={{ display: "flex", flexDirection: "column", gap: 36, padding: "50px 70px" }}>
      <Appear at={12}>
        <div style={{ display: "flex", alignItems: "center", gap: 28, fontSize: 60, fontWeight: 700, color: COLORS.navy }}>
          <CheckIcon size={76} />
          <span>
            부부 중 한 명이 <Hi>만 55세</Hi> 이상
          </span>
        </div>
      </Appear>
      <Appear at={40}>
        <div style={{ display: "flex", alignItems: "center", gap: 28, fontSize: 60, fontWeight: 700, color: COLORS.navy }}>
          <CheckIcon size={76} />
          <span>
            부부 집 공시가격 합계 <Hi>12억 원</Hi> 이하
          </span>
        </div>
      </Appear>
    </Card>
    <Source>출처: 한국주택금융공사 (2026년 기준)</Source>
  </Stage>
);

const SettleCard: React.FC<{ cond: string; result: string; color: string }> = ({
  cond,
  result,
  color,
}) => (
  <Card accent={color} style={{ width: 740, boxSizing: "border-box", textAlign: "center" }}>
    <Heading size={52} color={COLORS.gray} weight={700}>
      {cond}
    </Heading>
    <Heading size={64} color={color} style={{ marginTop: 18 }}>
      {result}
    </Heading>
  </Card>
);

export const HousingSettlement: React.FC<Beats> = ({ b }) => (
  <Stage style={{ gap: 50 }}>
    <Appear at={b[0]}>
      <Heading size={80}>
        부부 두 분 모두, <Hi>평생</Hi> 받습니다
      </Heading>
    </Appear>
    <div style={{ display: "flex", gap: 50 }}>
      <Appear at={b[1]}>
        <SettleCard cond="받은 돈이 집값보다 많아도" result="자녀에게 청구 안 해요" color={COLORS.green} />
      </Appear>
      <Appear at={b[2]}>
        <SettleCard cond="집값이 더 남으면" result="남은 돈은 자녀에게" color={COLORS.blue} />
      </Appear>
    </div>
  </Stage>
);

export const TalkWithFamily: React.FC = () => (
  <Stage style={{ gap: 40 }}>
    <Appear pop>
      <PeopleIcon size={300} />
    </Appear>
    <Appear at={10}>
      <Heading size={92}>집은 꼭 물려줘야 할까?</Heading>
    </Appear>
    <Appear at={26}>
      <Heading size={62} color={COLORS.orange}>
        가족과 함께 이야기해 보세요
      </Heading>
    </Appear>
  </Stage>
);

export const ContactCard: React.FC<{ title: string; org: string; phone: string; note: string }> = ({
  title,
  org,
  phone,
  note,
}) => (
  <Stage style={{ gap: 40 }}>
    <Appear>
      <Heading size={66} color={COLORS.gray} weight={700}>
        {title}
      </Heading>
    </Appear>
    <Appear at={10} pop>
      <Card style={{ textAlign: "center", padding: "50px 110px" }}>
        <Heading size={64}>{org}</Heading>
        <div
          style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 26, margin: "20px 0" }}
        >
          <PhoneIcon size={110} />
          <span style={{ fontSize: 140, fontWeight: 800, color: COLORS.navy, letterSpacing: "-0.02em" }}>
            {phone}
          </span>
        </div>
        <Heading size={48} color={COLORS.gray} weight={700}>
          {note}
        </Heading>
      </Card>
    </Appear>
  </Stage>
);

// ───────────── 장면 6. 전략 ④ 지키기 ─────────────

export const ChildSupport: React.FC<Beats> = ({ b }) => (
  <Stage style={{ gap: 36 }}>
    <Appear at={b[0]}>
      <Heading size={58} color={COLORS.gray} weight={700}>
        노후 자금이 무너지는 두 가지 이유
      </Heading>
    </Appear>
    <Appear at={b[1]}>
      <Card accent={COLORS.orange} style={{ width: 1400, boxSizing: "border-box", textAlign: "center" }}>
        <Heading size={80} color={COLORS.orange}>
          ① 자녀 지원
        </Heading>
        <div style={{ display: "flex", gap: 24, justifyContent: "center", margin: "30px 0 10px" }}>
          {["결혼 자금", "집 장만", "사업 자금"].map((t, i) => (
            <Appear key={t} at={b[2] + i * 10}>
              <Chip color={COLORS.navy} size={48}>
                {t}
              </Chip>
            </Appear>
          ))}
        </div>
        <Appear at={b[3]}>
          <Heading size={50} weight={700} style={{ marginTop: 24 }}>
            내 노후가 무너지면 → 부담은 다시 자녀에게
          </Heading>
        </Appear>
      </Card>
    </Appear>
    <Appear at={b[4]} pop>
      <div
        style={{
          background: COLORS.orange,
          color: "white",
          borderRadius: 28,
          padding: "26px 60px",
          fontSize: 62,
          fontWeight: 800,
        }}
      >
        도와줄 수 있는 한도를 미리 정하세요
      </div>
    </Appear>
  </Stage>
);

const Bubble: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div
    style={{
      position: "relative",
      background: "#FDECEC",
      border: `4px solid ${COLORS.red}`,
      borderRadius: 40,
      padding: "26px 50px",
      fontSize: 58,
      fontWeight: 800,
      color: COLORS.navy,
    }}
  >
    {children}
  </div>
);

export const ScamWarning: React.FC<Beats> = ({ b }) => (
  <Stage style={{ gap: 40 }}>
    <Appear at={b[0]}>
      <Heading size={80} color={COLORS.red}>
        ② 투자 사기
      </Heading>
    </Appear>
    <div style={{ display: "flex", gap: 40 }}>
      <Appear at={b[1]} pop>
        <Bubble>“원금 보장에 높은 수익”</Bubble>
      </Appear>
      <Appear at={b[2]} pop>
        <Bubble>“나만 아는 좋은 정보”</Bubble>
      </Appear>
    </div>
    <Appear at={b[3]}>
      <div style={{ display: "flex", alignItems: "center", gap: 28 }}>
        <WarningIcon size={110} />
        <Heading size={80} color={COLORS.red}>
          이런 말이 나오면 일단 의심!
        </Heading>
      </div>
    </Appear>
    <Appear at={b[4]}>
      <Heading size={54} weight={700}>
        원금 보장 + 높은 수익, 그런 상품은 없습니다
      </Heading>
    </Appear>
  </Stage>
);

// ───────────── 장면 7. 정리와 마무리 ─────────────

const SUMMARY = [
  { main: "내 노후 숫자 확인", sub: "들어올 돈 · 나갈 돈" },
  { main: "국민연금 받는 시기", sub: "건강과 일을 따져서" },
  { main: "주택연금", sub: "집이 있다면 꼭 알아보기" },
  { main: "지키기", sub: "자녀 지원은 한도, 고수익은 의심" },
];

export const Summary: React.FC<Beats> = ({ b }) => (
  <Stage style={{ gap: 30 }}>
    <Appear at={b[0]}>
      <Heading size={76}>오늘의 정리</Heading>
    </Appear>
    <Card style={{ width: 1380, boxSizing: "border-box", padding: "34px 60px" }}>
      {SUMMARY.map((s, i) => (
        <Appear key={s.main} at={b[i + 1]}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 30,
              padding: "16px 0",
              borderTop: i ? `3px solid ${COLORS.lightGray}` : undefined,
            }}
          >
            <NumberCircle n={i + 1} size={72} />
            <span style={{ fontSize: 56, fontWeight: 800, color: COLORS.navy, width: 520 }}>{s.main}</span>
            <span style={{ fontSize: 46, fontWeight: 700, color: COLORS.gray }}>{s.sub}</span>
          </div>
        </Appear>
      ))}
    </Card>
  </Stage>
);

export const ClosingMessage: React.FC<Beats> = ({ b }) => (
  <Stage style={{ gap: 50 }}>
    <Appear at={b[0]}>
      <Heading size={84}>
        노후 준비는 늦었다고 생각할 때가
        <br />
        <Hi>가장 빠릅니다</Hi>
      </Heading>
    </Appear>
    <Appear at={b[1]} pop>
      <Card style={{ display: "flex", alignItems: "center", gap: 30, padding: "34px 60px" }}>
        <PhoneIcon size={90} />
        <div>
          <Heading size={62} style={{ textAlign: "left" }}>
            오늘 저녁, 예상 연금액 조회부터!
          </Heading>
          <Heading size={44} color={COLORS.gray} weight={700} style={{ textAlign: "left" }}>
            ‘내 곁에 국민연금’ 앱 · 전화 1355
          </Heading>
        </div>
      </Card>
    </Appear>
  </Stage>
);

export const Outro: React.FC<Beats> = ({ b }) => (
  <Stage style={{ gap: 50 }}>
    <Appear at={b[0]} pop>
      <div style={{ display: "flex", gap: 40 }}>
        <Chip color="#E53935" size={84}>
          구독
        </Chip>
        <Chip color={COLORS.navy} size={84}>
          좋아요
        </Chip>
      </div>
    </Appear>
    <Appear at={b[1]}>
      <Heading size={60} weight={700}>
        궁금한 점은 댓글로 남겨 주세요
      </Heading>
    </Appear>
    <Appear at={b[2]}>
      <Heading size={72} color={COLORS.orange}>
        다음 영상에서 또 만나요
      </Heading>
    </Appear>
    <div
      style={{
        position: "absolute",
        top: -70,
        left: 0,
        right: 0,
        textAlign: "center",
        fontSize: 28,
        color: COLORS.gray,
      }}
    >
      이 영상은 일반적인 정보 제공을 위한 것으로, 개인 상황에 따라 달라질 수 있습니다. (2026년 12월 기준)
    </div>
  </Stage>
);
