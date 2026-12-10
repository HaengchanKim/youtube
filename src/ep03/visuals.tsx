import React from "react";
import { Easing, interpolate, interpolateColors, useCurrentFrame } from "remotion";
import { COLORS } from "../ep01/theme";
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
} from "../ep01/ui";
import { StrategyPill } from "../ep01/visuals";
import { Arrow, MUTED, Person, type SectionInfo, XMark } from "../ep02/visuals";

// EP03. 은퇴 후 건강보험료 줄이는 법 — 장면들.
// 각 장면은 b(beats) 배열을 받습니다: 이 장면이 시작한 뒤 몇 프레임째에 요소를 띄울지.
type Beats = { b: number[] };

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const formatNumber = (n: number) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ",");

const Hi: React.FC<{ color?: string; children: React.ReactNode }> = ({
  color = COLORS.orange,
  children,
}) => <span style={{ color }}>{children}</span>;

export const SECTIONS: (SectionInfo & { short: string })[] = [
  { n: 1, title: "자녀의 피부양자로 남기", sub: "보험료를 따로 내지 않는 방법", short: "피부양자" },
  { n: 2, title: "퇴직 후 임의계속가입", sub: "피부양자가 어렵다면", short: "임의계속가입" },
  { n: 3, title: "보험료 조정 신청", sub: "이미 지역가입자가 되셨다면", short: "조정 신청" },
];

export const OUTRO_NOTE =
  "일반적인 정보 제공용 영상이며, 개인 상황에 따라 다를 수 있습니다. 신청 전 국민건강보험공단(1577-1000)에 확인하세요. (2026년 12월 기준)";

// ───────────── 작은 아이콘 ─────────────

/** 종이 문서 (증명서·고지서) */
const DocIcon: React.FC<{ size?: number; color?: string }> = ({ size = 110, color = COLORS.navy }) => (
  <svg width={size * 0.8} height={size} viewBox="0 0 20 25" style={{ flexShrink: 0 }}>
    <path d="M2 1h11l5 5v17a1 1 0 0 1-1 1H2a1 1 0 0 1-1-1V2a1 1 0 0 1 1-1z" fill="white" stroke={color} strokeWidth="1.6" />
    <path d="M13 1v5h5" fill="none" stroke={color} strokeWidth="1.6" strokeLinejoin="round" />
    <rect x="4" y="10" width="11" height="1.6" rx="0.8" fill={color} opacity="0.7" />
    <rect x="4" y="14" width="11" height="1.6" rx="0.8" fill={color} opacity="0.7" />
    <rect x="4" y="18" width="7" height="1.6" rx="0.8" fill={color} opacity="0.7" />
  </svg>
);

/** 고지서 봉투 */
const EnvelopeIcon: React.FC<{ size?: number; color?: string }> = ({ size = 140, color = COLORS.red }) => (
  <svg width={size} height={size * 0.72} viewBox="0 0 32 23" style={{ flexShrink: 0 }}>
    <rect x="1" y="1" width="30" height="21" rx="2.5" fill="white" stroke={color} strokeWidth="1.8" />
    <path d="M2 3l14 10 14-10" fill="none" stroke={color} strokeWidth="1.8" strokeLinejoin="round" />
  </svg>
);

/** 자동차 */
const CarIcon: React.FC<{ size?: number; color?: string }> = ({ size = 130, color = COLORS.blue }) => (
  <svg width={size} height={size * 0.62} viewBox="0 0 32 20" style={{ flexShrink: 0 }}>
    <path d="M5 9l3-6a2 2 0 0 1 1.8-1.1h12.4A2 2 0 0 1 24 3l3 6h1.5A2.5 2.5 0 0 1 31 11.5V15a1 1 0 0 1-1 1H2a1 1 0 0 1-1-1v-3.5A2.5 2.5 0 0 1 3.5 9z" fill={color} />
    <path d="M8.5 9l2.2-4.6h10.6L23.5 9z" fill="white" opacity="0.85" />
    <circle cx="8" cy="16.5" r="3" fill={COLORS.navy} />
    <circle cx="24" cy="16.5" r="3" fill={COLORS.navy} />
  </svg>
);

/** 아이콘 위에 빨간 X를 겹쳐 보여 줌 */
const Crossed: React.FC<{ show: number; size?: number; children: React.ReactNode }> = ({
  show,
  size = 70,
  children,
}) => (
  <div style={{ position: "relative", display: "inline-flex" }}>
    {children}
    <div
      style={{
        position: "absolute",
        right: -size * 0.3,
        top: -size * 0.3,
        opacity: show,
        transform: `scale(${0.5 + 0.5 * show})`,
      }}
    >
      <XMark size={size} />
    </div>
  </div>
);

// ───────────── 장면 1. 시작 ─────────────

export const HookDropouts: React.FC<Beats> = ({ b }) => {
  const frame = useCurrentFrame();
  const value = interpolate(frame, [8, Math.max(30, b[0])], [0, 314474], {
    ...clamp,
    easing: Easing.out(Easing.cubic),
  });
  const spouse = useAppear(b[2], 22);
  return (
    <Stage style={{ gap: 22 }}>
      <Appear>
        <Heading size={58} color={COLORS.gray} weight={700}>
          연금 때문에 <Hi>자녀의 피부양자</Hi>에서 빠진 분
        </Heading>
      </Appear>
      <Heading size={160} weight={900} style={{ fontVariantNumeric: "tabular-nums", lineHeight: 1.1 }}>
        {formatNumber(Math.round(value))}
        <span style={{ fontSize: 96 }}>명</span>
      </Heading>
      <Appear at={b[1]}>
        <div style={{ display: "flex", gap: 26, marginTop: 6 }}>
          {Array.from({ length: 10 }, (_, i) => (
            <Person
              key={i}
              size={74}
              color={i < 4 ? interpolateColors(spouse, [0, 1], [COLORS.navy, COLORS.orange]) : COLORS.navy}
            />
          ))}
        </div>
      </Appear>
      <Appear at={b[2]}>
        <Heading size={52}>
          열에 네 명 가까이(<Hi>37%</Hi>)는 <Hi>배우자</Hi> 연금 때문에 함께
        </Heading>
      </Appear>
      <Source>2022년 9월 ~ 2025년 2월 · 국민건강보험공단 자료 (SBS Biz 보도)</Source>
    </Stage>
  );
};

export const HookBill: React.FC<Beats> = ({ b }) => {
  const cut = useAppear(10, 16);
  return (
    <Stage style={{ flexDirection: "row", gap: 70 }}>
      <Appear>
        <Card style={{ width: 560, boxSizing: "border-box", display: "flex", flexDirection: "column", alignItems: "center", gap: 20 }}>
          <Crossed show={cut} size={80}>
            <CoinIcon size={170} color={MUTED} />
          </Crossed>
          <Heading size={64} color={COLORS.gray}>
            월급은 끊겼는데
          </Heading>
        </Card>
      </Appear>
      <Appear at={b[0] - 6}>
        <Arrow width={120} />
      </Appear>
      <Appear at={b[0]} pop>
        <Card
          accent={COLORS.red}
          style={{ width: 620, boxSizing: "border-box", display: "flex", flexDirection: "column", alignItems: "center", gap: 20 }}
        >
          <EnvelopeIcon size={210} />
          <Heading size={64}>
            <Hi color={COLORS.red}>건강보험료</Hi> 고지서
          </Heading>
        </Card>
      </Appear>
    </Stage>
  );
};

export const HookTitle: React.FC = () => (
  <Stage style={{ gap: 44 }}>
    <Appear>
      <Chip color={COLORS.navy}>퇴직 · 연금 받는 분이라면</Chip>
    </Appear>
    <Appear at={6}>
      <Heading size={124}>
        은퇴 후 건강보험료 <Hi>줄이는 법</Hi>
      </Heading>
    </Appear>
    <div style={{ display: "flex", gap: 26 }}>
      {SECTIONS.map((s, i) => (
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
      <Card style={{ display: "flex", alignItems: "center", gap: 40, maxWidth: 1500 }}>
        <PeopleIcon size={150} />
        <Heading size={58} weight={700} style={{ textAlign: "left" }}>
          <Hi>퇴직을 앞두셨거나</Hi> <Hi>연금을 받는</Hi> 분이라면
          <br />
          끝까지 꼭 봐 주세요
        </Heading>
      </Card>
    </Appear>
  </Stage>
);

// ───────────── 장면 3. 왜 은퇴하면 보험료가 오를까 ─────────────

export const WhyTitle: React.FC = () => (
  <Stage style={{ gap: 40 }}>
    <Appear>
      <Chip color={COLORS.navy} size={50}>
        먼저
      </Chip>
    </Appear>
    <Appear at={6} pop>
      <Heading size={120}>
        은퇴하면 왜
        <br />
        보험료가 <Hi>오를까요?</Hi>
      </Heading>
    </Appear>
  </Stage>
);

const SplitBar: React.FC<{ companyShare: number; at: number }> = ({ companyShare, at }) => {
  const p = useAppear(at, 26);
  const W = 580;
  const company = W * companyShare;
  return (
    <div style={{ display: "flex", width: W * p, height: 110, borderRadius: 18, overflow: "hidden" }}>
      {companyShare > 0 ? (
        <div style={{ width: company, flexShrink: 0, background: COLORS.blue, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <span style={{ fontSize: 46, fontWeight: 800, color: "white", whiteSpace: "nowrap" }}>회사 절반</span>
        </div>
      ) : null}
      <div style={{ flex: 1, background: COLORS.orange, display: "flex", alignItems: "center", justifyContent: "center" }}>
        <span style={{ fontSize: 46, fontWeight: 800, color: "white", whiteSpace: "nowrap" }}>
          {companyShare > 0 ? "내가 절반" : "전부 내가"}
        </span>
      </div>
    </div>
  );
};

export const WorkVsLocal: React.FC<Beats> = ({ b }) => (
  <Stage style={{ flexDirection: "row", gap: 60 }}>
    <Appear at={b[0]} style={{ display: "flex" }}>
      <Card accent={COLORS.blue} style={{ width: 700, height: 440, boxSizing: "border-box", display: "flex", flexDirection: "column", alignItems: "center", gap: 34, justifyContent: "center" }}>
        <Heading size={66}>직장 다닐 때</Heading>
        <SplitBar companyShare={0.5} at={b[0] + 8} />
        <Heading size={50} color={COLORS.gray} weight={700}>
          건강보험료 절반은 회사가
        </Heading>
      </Card>
    </Appear>
    <Appear at={b[1]} style={{ display: "flex" }}>
      <Card accent={COLORS.orange} style={{ width: 700, height: 440, boxSizing: "border-box", display: "flex", flexDirection: "column", alignItems: "center", gap: 34, justifyContent: "center" }}>
        <Heading size={66}>
          퇴직 후 <Hi>지역가입자</Hi>
        </Heading>
        <SplitBar companyShare={0} at={b[1] + 8} />
        <Appear at={b[2]} pop>
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            <HouseIcon size={76} color={COLORS.red} />
            <Heading size={50} color={COLORS.red}>
              집 같은 재산에도 보험료
            </Heading>
          </div>
        </Appear>
      </Card>
    </Appear>
  </Stage>
);

export const RateFrozen: React.FC<Beats> = ({ b }) => (
  <Stage style={{ gap: 30 }}>
    <Appear>
      <Chip color={COLORS.navy}>2027년 건강보험료율</Chip>
    </Appear>
    <Appear at={8} pop>
      <Heading size={220} weight={900} color={COLORS.navy} style={{ lineHeight: 1.05 }}>
        7.19%
      </Heading>
    </Appear>
    <Appear at={b[0]}>
      <Chip color={COLORS.green} size={56}>
        올해와 같아요 (동결)
      </Chip>
    </Appear>
    <Source>2026년 9월 건강보험정책심의위원회 결정</Source>
  </Stage>
);

export const Prepare: React.FC<Beats> = ({ b }) => (
  <Stage style={{ gap: 40 }}>
    <Appear>
      <Heading size={70} color={COLORS.gray} weight={700}>
        그래도 미리 알고 준비하면
      </Heading>
    </Appear>
    <Appear at={b[0]} pop>
      <div style={{ display: "flex", alignItems: "center", gap: 36 }}>
        <CheckIcon size={130} color={COLORS.green} />
        <Heading size={110}>
          보험료를 <Hi>줄일 수 있어요</Hi>
        </Heading>
      </div>
    </Appear>
  </Stage>
);

// ───────────── 장면 4. ① 자녀의 피부양자로 남기 ─────────────

export const Dependent: React.FC = () => (
  <Stage style={{ gap: 46 }}>
    <div style={{ display: "flex", alignItems: "center", gap: 50 }}>
      <Appear>
        <Card style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 16, padding: "30px 50px" }}>
          <Person size={110} color={COLORS.blue} />
          <Heading size={48}>직장 다니는 자녀</Heading>
        </Card>
      </Appear>
      <Appear at={8}>
        <Arrow width={130} />
      </Appear>
      <Appear at={14}>
        <Card style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 16, padding: "30px 50px" }}>
          <div style={{ display: "flex", gap: 14 }}>
            <Person size={110} color={COLORS.green} />
            <Person size={110} color={COLORS.green} />
          </div>
          <Heading size={48}>
            부모님 = <Hi color={COLORS.green}>피부양자</Hi>
          </Heading>
        </Card>
      </Appear>
    </div>
    <Appear at={24} pop>
      <Chip color={COLORS.green} size={66}>
        보험료를 따로 내지 않아요
      </Chip>
    </Appear>
  </Stage>
);

const ConditionCard: React.FC<{ n: number; label: string; icon: React.ReactNode; active: number; dim: number }> = ({
  n,
  label,
  icon,
  active,
  dim,
}) => (
  <div
    style={{
      width: 520,
      boxSizing: "border-box",
      background: COLORS.card,
      borderRadius: 32,
      padding: "40px 40px",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      gap: 22,
      border: `8px solid ${interpolateColors(active, [0, 1], ["rgba(0,0,0,0)", COLORS.orange])}`,
      boxShadow: "0 14px 40px rgba(27, 47, 75, 0.12)",
      opacity: 1 - 0.55 * dim,
      transform: `scale(${1 + 0.06 * active})`,
    }}
  >
    {icon}
    <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
      <NumberCircle n={n} size={70} />
      <span style={{ fontSize: 76, fontWeight: 900, color: COLORS.navy }}>{label}</span>
    </div>
  </div>
);

export const TwoConditions: React.FC<Beats> = ({ b }) => {
  const focus = useAppear(b[1], 18);
  return (
    <Stage style={{ gap: 44 }}>
      <Appear at={b[0]}>
        <Heading size={74}>
          피부양자 조건은 크게 <Hi>두 가지</Hi>
        </Heading>
      </Appear>
      <div style={{ display: "flex", gap: 70 }}>
        <Appear at={b[0] + 8} pop>
          <ConditionCard n={1} label="소득" icon={<CoinIcon size={150} />} active={focus} dim={0} />
        </Appear>
        <Appear at={b[0] + 16} pop>
          <ConditionCard n={2} label="재산" icon={<HouseIcon size={150} color={COLORS.blue} />} active={0} dim={focus} />
        </Appear>
      </div>
    </Stage>
  );
};

export const IncomeLimit: React.FC<Beats> = ({ b }) => (
  <Stage style={{ gap: 34 }}>
    <Appear at={b[0]}>
      <Heading size={64} color={COLORS.gray} weight={700}>
        1년 소득을 모두 합쳐
      </Heading>
    </Appear>
    <Appear at={b[0] + 8} pop>
      <Heading size={150} weight={900}>
        <Hi>2,000만 원</Hi> 이하
      </Heading>
    </Appear>
    <Appear at={b[1]}>
      <Card style={{ display: "flex", alignItems: "center", gap: 30, padding: "28px 56px" }}>
        <CoinIcon size={90} />
        <Heading size={58} style={{ textAlign: "left" }}>
          국민연금만 받는다면 → 한 달 약 <Hi>167만 원</Hi>
        </Heading>
      </Card>
    </Appear>
    <Source>2,000만 원 ÷ 12개월 ≈ 167만 원</Source>
  </Stage>
);

const ListCard: React.FC<{
  title: string;
  color: string;
  items: string[];
  mark: "check" | "x";
  at: number;
}> = ({ title, color, items, mark, at }) => (
  <Appear at={at}>
    <Card accent={color} style={{ width: 720, boxSizing: "border-box", padding: "30px 48px 36px" }}>
      <Heading size={56} color={color} style={{ textAlign: "left", marginBottom: 10 }}>
        {title}
      </Heading>
      {items.map((it) => (
        <div key={it} style={{ display: "flex", alignItems: "center", gap: 20, marginTop: 18 }}>
          {mark === "check" ? <CheckIcon size={58} color={color} /> : <XMark size={58} color={color} />}
          <span style={{ fontSize: 50, fontWeight: 700, color: COLORS.navy, whiteSpace: "nowrap" }}>{it}</span>
        </div>
      ))}
    </Card>
  </Appear>
);

export const IncludedOrNot: React.FC<Beats> = ({ b }) => (
  <Stage style={{ gap: 40 }}>
    <Appear at={b[0]}>
      <Heading size={68}>
        여기서 <Hi>꼭</Hi> 알아 두실 점
      </Heading>
    </Appear>
    <div style={{ display: "flex", gap: 60, alignItems: "stretch" }}>
      <ListCard
        title="소득으로 잡혀요"
        color={COLORS.orange}
        items={["국민연금 같은 공적연금", "공무원·군인·사학연금"]}
        mark="check"
        at={b[1]}
      />
      <ListCard title="소득으로 안 봐요" color={COLORS.green} items={["개인연금", "퇴직연금"]} mark="x" at={b[2]} />
    </div>
    <Appear at={b[1] + 10}>
      <Heading size={44} color={COLORS.gray} weight={700}>
        공적연금은 받는 돈 <Hi>전부</Hi>가 소득입니다
      </Heading>
    </Appear>
  </Stage>
);

const RuleRow: React.FC<{ left: string; right: string; color: string; at: number }> = ({ left, right, color, at }) => (
  <Appear at={at}>
    <div
      style={{
        width: 1320,
        boxSizing: "border-box",
        display: "flex",
        alignItems: "center",
        gap: 34,
        background: COLORS.card,
        borderRadius: 28,
        borderLeft: `16px solid ${color}`,
        padding: "26px 48px",
        boxShadow: "0 10px 30px rgba(27, 47, 75, 0.1)",
      }}
    >
      <span style={{ fontSize: 60, fontWeight: 900, color: COLORS.navy, width: 560, whiteSpace: "nowrap" }}>{left}</span>
      <Arrow width={90} color={color} />
      <span style={{ fontSize: 58, fontWeight: 800, color, whiteSpace: "nowrap" }}>{right}</span>
    </div>
  </Appear>
);

export const InterestRule: React.FC<Beats> = ({ b }) => (
  <Stage style={{ gap: 34 }}>
    <Appear at={b[0]}>
      <Heading size={68}>
        예금 <Hi>이자</Hi> + <Hi>배당</Hi> (1년 합계)
      </Heading>
    </Appear>
    <RuleRow left="1,000만 원 이하" right="소득에서 빼 줘요" color={COLORS.green} at={b[1]} />
    <RuleRow left="1,000만 원 넘으면" right="전부 소득으로" color={COLORS.red} at={b[2]} />
  </Stage>
);

const SCALE_W = 1440;
const Zone: React.FC<{ width: number; color: string; label: string; at: number; radius: string }> = ({
  width,
  color,
  label,
  at,
  radius,
}) => {
  const p = useAppear(at, 22);
  return (
    <div
      style={{
        width,
        height: 120,
        background: color,
        borderRadius: radius,
        opacity: p,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <span style={{ fontSize: 52, fontWeight: 900, color: "white", whiteSpace: "nowrap" }}>{label}</span>
    </div>
  );
};

export const PropertyLimit: React.FC<Beats> = ({ b }) => {
  // 0 ~ 11억을 가로로: 5.4억 / 9억 경계
  const w1 = (SCALE_W * 5.4) / 11;
  const w2 = (SCALE_W * 3.6) / 11;
  const w3 = SCALE_W - w1 - w2;
  const tick: React.CSSProperties = {
    position: "absolute",
    top: 0,
    transform: "translateX(-50%)",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    whiteSpace: "nowrap",
  };
  return (
    <Stage style={{ gap: 26 }}>
      <Appear at={b[0]}>
        <Heading size={66}>
          또 하나는 재산: <Hi>재산세 과세표준</Hi>
        </Heading>
      </Appear>
      <div style={{ display: "flex", gap: 0, marginTop: 20 }}>
        <Zone width={w1} color={COLORS.green} label="가능" at={b[1]} radius="22px 0 0 22px" />
        <Zone width={w2} color={COLORS.orange} label="조건부" at={b[2]} radius="0" />
        <Zone width={w3} color={COLORS.red} label="안 됨" at={b[2] + 10} radius="0 22px 22px 0" />
      </div>
      <div style={{ position: "relative", width: SCALE_W, height: 150 }}>
        <Appear at={b[1]} style={{ ...tick, left: w1 }}>
          <div style={{ width: 6, height: 26, background: COLORS.navy, borderRadius: 3 }} />
          <span style={{ fontSize: 46, fontWeight: 800, color: COLORS.navy }}>5억 4,000만 원</span>
        </Appear>
        <Appear at={b[2]} style={{ ...tick, left: w1 + w2 }}>
          <div style={{ width: 6, height: 26, background: COLORS.navy, borderRadius: 3 }} />
          <span style={{ fontSize: 46, fontWeight: 800, color: COLORS.navy }}>9억 원</span>
        </Appear>
      </div>
      <Appear at={b[2] + 14}>
        <Chip color={COLORS.orange} size={46}>
          조건부: 5억 4,000만 원 ~ 9억 원이면 연 소득 1,000만 원 이하일 때만
        </Chip>
      </Appear>
    </Stage>
  );
};

const CompareBar: React.FC<{ label: string; h: number; color: string; at: number }> = ({ label, h, color, at }) => {
  const p = useAppear(at, 24);
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", width: 230 }}>
      <div style={{ height: 330, display: "flex", alignItems: "flex-end" }}>
        <div style={{ width: 150, height: h * p, background: color, borderRadius: "16px 16px 0 0" }} />
      </div>
      <div style={{ width: 210, height: 6, background: COLORS.navy, opacity: 0.25 }} />
      <span style={{ fontSize: 46, fontWeight: 800, color: COLORS.navy, marginTop: 12 }}>{label}</span>
    </div>
  );
};

export const TaxBaseTip: React.FC<Beats> = ({ b }) => (
  <Stage style={{ flexDirection: "row", gap: 90 }}>
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 18 }}>
      <div style={{ display: "flex", gap: 20, alignItems: "flex-end" }}>
        <CompareBar label="공시가격" h={320} color={MUTED} at={4} />
        <CompareBar label="과세표준" h={190} color={COLORS.green} at={14} />
      </div>
      <Appear at={24}>
        <Heading size={50}>
          보통 <Hi color={COLORS.green}>더 낮아요</Hi>
        </Heading>
      </Appear>
    </div>
    <Appear at={b[0]} pop>
      <Card style={{ display: "flex", alignItems: "center", gap: 34, padding: "40px 54px" }}>
        <DocIcon size={170} />
        <div>
          <Heading size={62} style={{ textAlign: "left" }}>
            <Hi>재산세 고지서</Hi>에서
          </Heading>
          <Heading size={62} style={{ textAlign: "left" }}>
            한번 확인해 보세요
          </Heading>
        </div>
      </Card>
    </Appear>
  </Stage>
);

export const CoupleBothOut: React.FC<Beats> = ({ b }) => {
  const over = useAppear(b[1], 18);
  const out = useAppear(b[2], 18);
  const PersonBox: React.FC<{ label: string; overLine: boolean }> = ({ label, overLine }) => (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 14 }}>
      <Crossed show={out} size={90}>
        <Person size={170} color={overLine ? interpolateColors(over, [0, 1], [COLORS.green, COLORS.red]) : COLORS.green} />
      </Crossed>
      <span style={{ fontSize: 54, fontWeight: 800, color: COLORS.navy }}>{label}</span>
      <div style={{ height: 64, display: "flex", alignItems: "center" }}>
        {overLine ? (
          <div style={{ opacity: over }}>
            <Chip color={COLORS.red} size={40}>
              기준 넘음
            </Chip>
          </div>
        ) : (
          <Chip color={COLORS.green} size={40}>
            조건 맞음
          </Chip>
        )}
      </div>
    </div>
  );
  return (
    <Stage style={{ gap: 30 }}>
      <Appear at={b[0]}>
        <Heading size={66}>
          부부는 <Hi>두 분 모두</Hi> 조건을 맞춰야 해요
        </Heading>
      </Appear>
      <Appear at={b[0] + 10}>
        <div style={{ display: "flex", gap: 200 }}>
          <PersonBox label="나" overLine={false} />
          <PersonBox label="배우자" overLine />
        </div>
      </Appear>
      <Appear at={b[2]} pop>
        <Chip color={COLORS.red} size={56}>
          한 분만 넘어도 두 분 함께 빠져요
        </Chip>
      </Appear>
    </Stage>
  );
};

export const PensionLine: React.FC<Beats> = ({ b }) => {
  const grow = useAppear(b[1], 40);
  const LINE_X = 820; // 167만 원 선 (막대 시작점 기준)
  const nowW = 640;
  const afterW = nowW + (960 - nowW) * grow;
  const crossed = afterW > LINE_X;
  const row = (label: string, w: number, color: string) => (
    <div style={{ display: "flex", alignItems: "center", gap: 30 }}>
      <span style={{ width: 260, fontSize: 50, fontWeight: 800, color: COLORS.navy, textAlign: "right" }}>{label}</span>
      <div style={{ width: w, height: 100, background: color, borderRadius: 18 }} />
    </div>
  );
  return (
    <Stage style={{ gap: 30 }}>
      <Appear at={b[0]}>
        <Heading size={62}>
          연금을 <Hi>늦게 받거나 추가로 내서</Hi> 늘릴 때
        </Heading>
      </Appear>
      <div style={{ position: "relative", width: 1300, marginTop: 56 }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 34 }}>
          {row("지금 연금", nowW, MUTED)}
          {row("늘린 연금", afterW, crossed ? COLORS.red : COLORS.green)}
        </div>
        <div
          style={{
            position: "absolute",
            left: 290 + LINE_X,
            top: -30,
            bottom: -30,
            borderLeft: `6px dashed ${COLORS.red}`,
          }}
        />
        <div
          style={{
            position: "absolute",
            left: 290 + LINE_X,
            top: -78,
            transform: "translateX(-50%)",
            fontSize: 42,
            fontWeight: 800,
            color: COLORS.red,
            whiteSpace: "nowrap",
          }}
        >
          월 약 167만 원 선
        </div>
      </div>
      <Appear at={b[2]}>
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <WarningIcon size={70} />
          <Heading size={54} style={{ textAlign: "left" }}>
            이 선을 넘는지 <Hi color={COLORS.red}>꼭 함께</Hi> 따져 보세요
          </Heading>
        </div>
      </Appear>
    </Stage>
  );
};

// ───────────── 장면 5. ② 임의계속가입 ─────────────

export const ContinueTimeline: React.FC<Beats> = ({ b }) => {
  const band = useAppear(b[1], 36);
  const W = 1300;
  return (
    <Stage style={{ gap: 34 }}>
      <Appear at={b[0]}>
        <Heading size={64}>
          퇴직한 뒤에도 <Hi>최대 3년</Hi> 동안
        </Heading>
      </Appear>
      <div style={{ position: "relative", width: W + 160, height: 200 }}>
        {/* 퇴직 표시 */}
        <div style={{ position: "absolute", left: 0, top: 30, display: "flex", flexDirection: "column", alignItems: "center", gap: 10 }}>
          <div style={{ width: 120, height: 120, borderRadius: 60, background: COLORS.navy, color: "white", fontSize: 40, fontWeight: 800, display: "flex", alignItems: "center", justifyContent: "center" }}>
            퇴직
          </div>
        </div>
        <div
          style={{
            position: "absolute",
            left: 150,
            top: 40,
            width: W * band,
            height: 100,
            background: COLORS.green,
            borderRadius: 20,
            display: "flex",
            alignItems: "center",
            paddingLeft: 40,
            boxSizing: "border-box",
            overflow: "hidden",
          }}
        >
          <span style={{ fontSize: 50, fontWeight: 800, color: "white", whiteSpace: "nowrap", opacity: band }}>
            직장 다닐 때 내던 만큼만 (최대 36개월)
          </span>
        </div>
      </div>
      <Appear at={b[2]}>
        <Heading size={56} color={COLORS.gray} weight={700}>
          지역가입자 보험료 대신, 직장 때 내던 보험료 그대로
        </Heading>
      </Appear>
      <Appear at={b[3]} pop>
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <CheckIcon size={70} />
          <Heading size={58}>
            부양하던 가족도 <Hi color={COLORS.green}>그대로 피부양자</Hi>
          </Heading>
        </div>
      </Appear>
    </Stage>
  );
};

export const Eligibility18: React.FC<Beats> = ({ b }) => {
  const fill = useAppear(b[1], 30);
  return (
    <Stage style={{ gap: 34 }}>
      <Appear at={b[0]}>
        <Heading size={64}>
          퇴직하기 전 <Hi>18개월</Hi> 가운데
        </Heading>
      </Appear>
      <Appear at={b[0] + 8}>
        <div style={{ display: "flex", alignItems: "flex-end", gap: 10 }}>
          {Array.from({ length: 18 }, (_, i) => {
            const on = i >= 6 && fill > (i - 6) / 12;
            return (
              <div
                key={i}
                style={{
                  width: 66,
                  height: 86,
                  borderRadius: 12,
                  background: on ? COLORS.green : COLORS.lightGray,
                }}
              />
            );
          })}
          <div style={{ marginLeft: 16, fontSize: 44, fontWeight: 800, color: COLORS.navy, whiteSpace: "nowrap" }}>← 퇴직</div>
        </div>
      </Appear>
      <Appear at={b[1]}>
        <Heading size={56} color={COLORS.gray} weight={700}>
          직장에서 건강보험에 가입한 기간이
        </Heading>
      </Appear>
      <Appear at={b[2]} pop>
        <Chip color={COLORS.green} size={60}>
          1년 이상이면 신청할 수 있어요
        </Chip>
      </Appear>
    </Stage>
  );
};

const StepCard: React.FC<{ title: string; sub?: string; color?: string; icon?: React.ReactNode; width?: number }> = ({
  title,
  sub,
  color = COLORS.navy,
  icon,
  width = 400,
}) => (
  <Card
    style={{
      width,
      boxSizing: "border-box",
      padding: "28px 30px",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      gap: 12,
      border: color === COLORS.red ? `6px solid ${COLORS.red}` : undefined,
    }}
  >
    {icon}
    <Heading size={48} color={color}>
      {title}
    </Heading>
    {sub ? (
      <Heading size={36} color={COLORS.gray} weight={700}>
        {sub}
      </Heading>
    ) : null}
  </Card>
);

export const Deadline: React.FC<Beats> = ({ b }) => (
  <Stage style={{ gap: 36 }}>
    <Appear at={b[0]} pop>
      <Chip color={COLORS.red} size={56}>
        다만, 기한이 짧아요!
      </Chip>
    </Appear>
    <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
      <Appear at={b[1]}>
        <StepCard title="퇴직" icon={<Person size={80} color={COLORS.navy} />} width={300} />
      </Appear>
      <Appear at={b[1] + 6}>
        <Arrow width={80} />
      </Appear>
      <Appear at={b[1] + 10}>
        <StepCard title="첫 지역보험료 고지서" sub="의 납부기한부터" icon={<EnvelopeIcon size={110} color={COLORS.navy} />} width={500} />
      </Appear>
      <Appear at={b[2] - 6}>
        <Arrow width={80} color={COLORS.red} />
      </Appear>
      <Appear at={b[2]} pop>
        <StepCard title="2개월 안에 신청" sub="이 기간을 놓치면 안 돼요" color={COLORS.red} icon={<WarningIcon size={90} />} width={500} />
      </Appear>
    </div>
    <Appear at={b[3]}>
      <Heading size={58}>
        기한이 지나면 신청 못 해요 → <Hi>퇴직 전에 미리</Hi> 알아 두기
      </Heading>
    </Appear>
  </Stage>
);

export const CompareBills: React.FC<Beats> = ({ b }) => (
  <Stage style={{ gap: 40 }}>
    <Appear at={b[0]}>
      <Heading size={64}>
        지역보험료가 <Hi>오히려 적게</Hi> 나오는 분도 있어요
      </Heading>
    </Appear>
    <div style={{ display: "flex", alignItems: "center", gap: 50 }}>
      <Appear at={b[0] + 8}>
        <StepCard title="지역보험료" sub="첫 고지서 금액" icon={<EnvelopeIcon size={120} color={COLORS.orange} />} width={520} />
      </Appear>
      <Appear at={b[0] + 14}>
        <Heading size={90} color={COLORS.gray}>
          VS
        </Heading>
      </Appear>
      <Appear at={b[0] + 20}>
        <StepCard title="임의계속가입" sub="직장 때 내던 보험료" icon={<DocIcon size={120} color={COLORS.green} />} width={520} />
      </Appear>
    </div>
    <Appear at={b[1]} pop>
      <Chip color={COLORS.navy} size={54}>
        비교해 보고 더 적은 쪽으로 정하기
      </Chip>
    </Appear>
  </Stage>
);

export const ApplyWhere: React.FC<Beats> = ({ b }) => (
  <Stage style={{ gap: 44 }}>
    <Appear at={b[0]}>
      <Heading size={70}>신청은 이렇게</Heading>
    </Appear>
    <div style={{ display: "flex", gap: 50 }}>
      <Appear at={b[0] + 8} pop>
        <Card style={{ display: "flex", alignItems: "center", gap: 30, padding: "40px 56px" }}>
          <PhoneIcon size={110} />
          <div>
            <Heading size={46} color={COLORS.gray} weight={700} style={{ textAlign: "left" }}>
              국민건강보험공단
            </Heading>
            <Heading size={84} weight={900} style={{ textAlign: "left" }}>
              <Hi>1577-1000</Hi>
            </Heading>
          </div>
        </Card>
      </Appear>
      <Appear at={b[1]} pop>
        <Card style={{ display: "flex", alignItems: "center", gap: 30, padding: "40px 56px" }}>
          <HouseIcon size={110} color={COLORS.blue} />
          <Heading size={64} style={{ textAlign: "left" }}>
            가까운 지사
          </Heading>
        </Card>
      </Appear>
    </div>
  </Stage>
);

// ───────────── 장면 6. ③ 조정 신청 ─────────────

export const LastYearIncome: React.FC<Beats> = ({ b }) => (
  <Stage style={{ gap: 40 }}>
    <div style={{ display: "flex", alignItems: "center", gap: 44 }}>
      <Appear at={b[0]}>
        <StepCard title="지난해 소득" sub="일할 때 번 돈" icon={<CoinIcon size={110} />} width={460} />
      </Appear>
      <Appear at={b[1]}>
        <Arrow width={120} />
      </Appear>
      <Appear at={b[1] + 6}>
        <StepCard title="올해 지역보험료" sub="지난해 소득으로 계산" icon={<EnvelopeIcon size={110} color={COLORS.orange} />} width={520} />
      </Appear>
    </div>
    <Appear at={b[2]} pop>
      <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
        <WarningIcon size={76} color={COLORS.orange} />
        <Heading size={58} style={{ textAlign: "left" }}>
          일을 그만뒀는데도 <Hi>일할 때 소득</Hi>으로 보험료가 나올 수 있어요
        </Heading>
      </div>
    </Appear>
  </Stage>
);

export const AdjustDocs: React.FC<Beats> = ({ b }) => (
  <Stage style={{ gap: 44 }}>
    <Appear at={b[0]}>
      <Heading size={66}>이럴 때는 서류를 내고</Heading>
    </Appear>
    <div style={{ display: "flex", alignItems: "center", gap: 40 }}>
      <Appear at={b[0] + 8}>
        <StepCard title="퇴직증명서" icon={<DocIcon size={120} />} width={400} />
      </Appear>
      <Appear at={b[1]}>
        <StepCard title="폐업 사실 증명" icon={<DocIcon size={120} />} width={440} />
      </Appear>
      <Appear at={b[2] - 6}>
        <Arrow width={110} color={COLORS.orange} />
      </Appear>
      <Appear at={b[2]} pop>
        <Chip color={COLORS.orange} size={66}>
          보험료 조정 신청
        </Chip>
      </Appear>
    </div>
  </Stage>
);

export const SoldProperty: React.FC<Beats> = ({ b }) => {
  const sold = useAppear(8, 18);
  return (
    <Stage style={{ flexDirection: "row", gap: 70 }}>
      <Appear>
        <div style={{ position: "relative" }}>
          <HouseIcon size={300} color={COLORS.blue} />
          <div style={{ position: "absolute", top: 20, right: -30, opacity: sold, transform: `rotate(-8deg) scale(${0.6 + 0.4 * sold})` }}>
            <Chip color={COLORS.red} size={50}>
              팔았어요
            </Chip>
          </div>
        </div>
      </Appear>
      <div style={{ display: "flex", flexDirection: "column", gap: 34 }}>
        <Appear at={b[0]}>
          <Heading size={64} style={{ textAlign: "left" }}>
            집·땅을 팔았는데
            <br />
            보험료가 <Hi color={COLORS.red}>그대로</Hi>라면?
          </Heading>
        </Appear>
        <Appear at={b[1]} pop>
          <Chip color={COLORS.orange} size={58}>
            재산 조정 신청할 수 있어요
          </Chip>
        </Appear>
      </div>
    </Stage>
  );
};

export const Changes2024: React.FC<Beats> = ({ b }) => {
  const carX = useAppear(b[1] + 10, 16);
  return (
    <Stage style={{ gap: 40 }}>
      <Appear at={b[0]}>
        <Chip color={COLORS.navy} size={54}>
          2024년부터 달라진 점
        </Chip>
      </Appear>
      <div style={{ display: "flex", gap: 60 }}>
        <Appear at={b[1]}>
          <Card style={{ width: 680, boxSizing: "border-box", display: "flex", alignItems: "center", gap: 56, padding: "40px 48px" }}>
            <Crossed show={carX} size={70}>
              <CarIcon size={170} />
            </Crossed>
            <div>
              <Heading size={56} style={{ textAlign: "left" }}>
                자동차
              </Heading>
              <Heading size={50} color={COLORS.green} style={{ textAlign: "left" }}>
                보험료 안 붙어요
              </Heading>
            </div>
          </Card>
        </Appear>
        <Appear at={b[2]}>
          <Card style={{ width: 680, boxSizing: "border-box", display: "flex", alignItems: "center", gap: 34, padding: "40px 48px" }}>
            <HouseIcon size={150} color={COLORS.blue} />
            <div>
              <Heading size={56} style={{ textAlign: "left" }}>
                재산
              </Heading>
              <Heading size={50} color={COLORS.green} style={{ textAlign: "left", whiteSpace: "nowrap" }}>
                1억 원까지 빼고 계산
              </Heading>
            </div>
          </Card>
        </Appear>
      </div>
      <Source>2024년 2월 시행 · 재산 기본공제 5,000만 원 → 1억 원</Source>
    </Stage>
  );
};

export const CallIfOdd: React.FC<Beats> = ({ b }) => (
  <Stage style={{ gap: 44 }}>
    <Appear at={b[0]}>
      <div style={{ display: "flex", alignItems: "center", gap: 26 }}>
        <EnvelopeIcon size={120} color={COLORS.orange} />
        <Heading size={76}>
          고지서 금액이 <Hi>이상하다</Hi> 싶으면
        </Heading>
      </div>
    </Appear>
    <Appear at={b[1]} pop>
      <Card style={{ display: "flex", alignItems: "center", gap: 34, padding: "36px 64px" }}>
        <PhoneIcon size={120} />
        <div>
          <Heading size={46} color={COLORS.gray} weight={700} style={{ textAlign: "left" }}>
            그냥 넘기지 말고 · 국민건강보험공단
          </Heading>
          <Heading size={100} weight={900} style={{ textAlign: "left" }}>
            <Hi>1577-1000</Hi>
          </Heading>
        </div>
      </Card>
    </Appear>
  </Stage>
);

// ───────────── 장면 7. 정리와 마무리 ─────────────

const SUMMARY = [
  { main: "자녀의 피부양자", sub: "연 소득 2,000만 원 · 부부 모두 확인" },
  { main: "임의계속가입", sub: "첫 고지서 납부기한부터 2개월 안에" },
  { main: "보험료 조정 신청", sub: "소득이 줄거나 재산을 팔았을 때" },
];

export const Summary: React.FC<Beats> = ({ b }) => (
  <Stage style={{ gap: 28 }}>
    <Appear at={b[0]}>
      <Heading size={72}>오늘의 정리</Heading>
    </Appear>
    <Card style={{ width: 1480, boxSizing: "border-box", padding: "26px 60px" }}>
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
            <span style={{ fontSize: 56, fontWeight: 800, color: COLORS.navy, width: 500, whiteSpace: "nowrap" }}>
              {s.main}
            </span>
            <span style={{ fontSize: 46, fontWeight: 700, color: COLORS.gray, whiteSpace: "nowrap" }}>{s.sub}</span>
          </div>
        </Appear>
      ))}
    </Card>
    <Appear at={b[4]} pop>
      <Heading size={66}>
        건강보험료는 <Hi>아는 만큼</Hi> 줄일 수 있습니다
      </Heading>
    </Appear>
  </Stage>
);

const NoteRow: React.FC<{ who: string }> = ({ who }) => (
  <div style={{ display: "flex", alignItems: "flex-end", gap: 24, padding: "18px 0" }}>
    <span style={{ width: 170, fontSize: 52, fontWeight: 800, color: COLORS.navy, whiteSpace: "nowrap" }}>{who}</span>
    <span style={{ flex: 1, borderBottom: `4px solid ${COLORS.navy}`, height: 44 }} />
    <span style={{ fontSize: 48, fontWeight: 700, color: COLORS.gray, whiteSpace: "nowrap" }}>만 원</span>
  </div>
);

export const ClosingMessage: React.FC<Beats> = ({ b }) => (
  <Stage style={{ flexDirection: "row", gap: 70 }}>
    <Appear at={b[0]}>
      <div style={{ display: "flex", flexDirection: "column", gap: 20, maxWidth: 640 }}>
        <Chip size={48}>오늘 저녁 할 일</Chip>
        <Heading size={78} style={{ textAlign: "left" }}>
          우리 집 연금 소득,
          <br />
          <Hi>부부 각각</Hi>
          <br />
          1년 치로 적어 보기
        </Heading>
      </div>
    </Appear>
    <Appear at={b[0] + 14}>
      <Card style={{ width: 760, boxSizing: "border-box", padding: "30px 50px 40px" }}>
        <Heading size={44} color={COLORS.gray} weight={700} style={{ textAlign: "left" }}>
          연금 소득 1년 치
        </Heading>
        <NoteRow who="나" />
        <NoteRow who="배우자" />
        <div style={{ marginTop: 26, display: "flex", alignItems: "center", gap: 18 }}>
          <CheckIcon size={56} color={COLORS.orange} />
          <span style={{ fontSize: 44, fontWeight: 800, color: COLORS.navy }}>
            각각 <Hi>2,000만 원</Hi> 이하인지 확인
          </span>
        </div>
      </Card>
    </Appear>
  </Stage>
);
