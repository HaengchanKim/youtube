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

// 각 장면은 b(beats) 배열을 받습니다: 이 장면이 시작한 뒤 몇 프레임째에 요소를 띄울지.
type Beats = { b: number[] };

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const formatNumber = (n: number) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ",");

const Hi: React.FC<{ color?: string; children: React.ReactNode }> = ({
  color = COLORS.orange,
  children,
}) => <span style={{ color }}>{children}</span>;

export const MUTED = "#9AA1AB";

export const SECTIONS = [
  { n: 1, title: "무엇이 바뀌나", sub: "같은 금액에서 세 구간으로", short: "바뀌는 점" },
  { n: 2, title: "나는 받을 수 있을까?", sub: "소득인정액으로 확인하기", short: "자격 확인" },
  { n: 3, title: "국민연금 받으면 깎일까?", sub: "많이 물어보시는 질문", short: "국민연금 감액" },
  { n: 4, title: "신청해야 받습니다", sub: "가장 중요한 이야기", short: "신청 방법" },
];

const ORDINALS = ["첫 번째", "두 번째", "세 번째", "네 번째"];

/** 작은 사람 아이콘 (머리 + 몸) */
export const Person: React.FC<{ size?: number; color: string }> = ({ size = 100, color }) => (
  <svg width={size} height={size * 1.3} viewBox="0 0 20 26">
    <circle cx="10" cy="6" r="5" fill={color} />
    <rect x="1.5" y="12.5" width="17" height="13.5" rx="7" fill={color} />
  </svg>
);

export const XMark: React.FC<{ size?: number; color?: string }> = ({ size = 72, color = COLORS.red }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" style={{ flexShrink: 0 }}>
    <circle cx="12" cy="12" r="12" fill={color} />
    <path d="M7.5 7.5l9 9M16.5 7.5l-9 9" stroke="white" strokeWidth="2.6" strokeLinecap="round" />
  </svg>
);

export const Arrow: React.FC<{ width?: number; color?: string }> = ({ width = 90, color = COLORS.gray }) => (
  <svg width={width} height={50} viewBox="0 0 90 50" style={{ flexShrink: 0 }}>
    <path d="M4 25h70" stroke={color} strokeWidth="8" strokeLinecap="round" />
    <path d="M58 8l22 17-22 17" stroke={color} strokeWidth="8" fill="none" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

// ───────────── 장면 1. 시작 ─────────────

const AmountCard: React.FC<{ label: string; amount: string; color: string }> = ({
  label,
  amount,
  color,
}) => (
  <Card accent={color} style={{ width: 720, boxSizing: "border-box", textAlign: "center", padding: "36px 30px" }}>
    <Heading size={50} color={COLORS.gray} weight={700}>
      {label}
    </Heading>
    <Heading size={100} color={color} style={{ marginTop: 6, whiteSpace: "nowrap" }}>
      {amount}
    </Heading>
  </Card>
);

export const HookCompare: React.FC<Beats> = ({ b }) => (
  <Stage style={{ gap: 34 }}>
    <Appear>
      <Chip>2027년 기초연금</Chip>
    </Appear>
    <Appear at={6}>
      <Heading size={66} color={COLORS.gray} weight={700}>
        같은 기초연금인데, 한 달에…
      </Heading>
    </Appear>
    <div style={{ display: "flex", gap: 60 }}>
      <Appear at={b[0]} pop>
        <AmountCard label="누구는" amount="38만 원" color={COLORS.green} />
      </Appear>
      <Appear at={b[1]} pop>
        <AmountCard label="누구는 지금 그대로" amount="34만 9,700원" color={MUTED} />
      </Appear>
    </div>
    <Appear at={b[2]}>
      <Heading size={64}>
        소득에 따라 <Hi>세 구간</Hi>으로 나뉩니다
      </Heading>
    </Appear>
    <Source>정부 계획 · 2027년 4월부터 (예정)</Source>
  </Stage>
);

export const HookQuestion: React.FC<Beats> = ({ b }) => (
  <Stage style={{ gap: 50 }}>
    <Appear pop>
      <Heading size={136}>
        나는 <Hi>어디</Hi>에 해당할까?
      </Heading>
    </Appear>
    <Appear at={b[0]}>
      <Heading size={66} color={COLORS.gray} weight={700}>
        혹시 받을 수 있는데 놓치고 있진 않을까?
      </Heading>
    </Appear>
  </Stage>
);

export const HookTitle: React.FC = () => (
  <Stage style={{ gap: 44 }}>
    <Appear>
      <Chip color={COLORS.navy}>2027년 4월부터 (예정)</Chip>
    </Appear>
    <Appear at={6}>
      <Heading size={128}>
        달라지는 <Hi>기초연금</Hi>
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
          본인이나 부모님이 곧 <Hi>만 65세</Hi>라면
          <br />
          끝까지 꼭 봐 주세요
        </Heading>
      </Card>
    </Appear>
  </Stage>
);

// ───────────── 구간 제목 카드 (공통) ─────────────

export type SectionInfo = { n: number; title: string; sub: string };

/** sections를 주지 않으면 EP02 구간 목록을 씁니다. */
export const SectionTitle: React.FC<{ n: number; sections?: SectionInfo[] }> = ({ n, sections = SECTIONS }) => {
  const p = useAppear(0, 24);
  const s = sections[n - 1];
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
          <div style={{ fontSize: 54, fontWeight: 800, color: COLORS.orange }}>{ORDINALS[n - 1]}</div>
        </Appear>
        <Appear at={10}>
          <div
            style={{
              fontSize: 92,
              fontWeight: 800,
              color: COLORS.navy,
              letterSpacing: "-0.03em",
              lineHeight: 1.15,
              whiteSpace: "nowrap",
            }}
          >
            {s.title}
          </div>
        </Appear>
        <Appear at={18}>
          <div style={{ fontSize: 52, fontWeight: 600, color: COLORS.gray }}>{s.sub}</div>
        </Appear>
      </div>
    </Stage>
  );
};

// ───────────── 장면 3. ① 무엇이 바뀌나 ─────────────

export const WhoGets: React.FC<Beats> = ({ b }) => {
  const people = Array.from({ length: 10 }, (_, i) => i);
  return (
    <Stage style={{ gap: 40 }}>
      <Appear at={b[0]}>
        <Heading size={70}>
          기초연금은 누가 받나요?
        </Heading>
      </Appear>
      <Appear at={b[0] + 8}>
        <Chip color={COLORS.navy} size={48}>
          만 65세 이상 어르신
        </Chip>
      </Appear>
      <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 18 }}>
        <div style={{ display: "flex", gap: 30 }}>
          {people.map((i) => (
            <Appear key={i} at={b[1] + i * 3} y={20}>
              <Person size={104} color={i < 7 ? COLORS.orange : COLORS.lightGray} />
            </Appear>
          ))}
        </div>
        <Appear at={b[2]}>
          <div
            style={{
              width: 7 * 104 + 6 * 30,
              borderTop: `8px solid ${COLORS.orange}`,
              textAlign: "center",
              paddingTop: 14,
              fontSize: 56,
              fontWeight: 800,
              color: COLORS.orange,
            }}
          >
            소득·재산 하위 70%
          </div>
        </Appear>
      </div>
    </Stage>
  );
};

// 구간별 금액 (만 원). 막대 높이는 0원부터 비례 (부풀리지 않음).
const TIERS = [
  { label: "하위 30%", share: 30, amount: 38, text: "38만 원", color: COLORS.green, note: "+3만 원" },
  { label: "30~45%", share: 15, amount: 35.9, text: "약 35만 9천 원", color: COLORS.blue, note: "" },
  { label: "45~70%", share: 25, amount: 34.97, text: "34만 9,700원", color: MUTED, note: "그대로" },
];
const NOW_AMOUNT = 34.97;
const CHART_W = 1500;
const PX_PER_MANWON = 8.2;

export const TierChart: React.FC<Beats> = ({ b }) => {
  const split = useAppear(b[1], 24);
  const rise = [useAppear(b[2], 28), useAppear(b[3], 28), useAppear(b[4], 28)];
  const gap = 14 * split;
  const widths = TIERS.map((t) => (CHART_W - 2 * gap) * (t.share / 70));
  const nowH = NOW_AMOUNT * PX_PER_MANWON;

  return (
    <Stage style={{ gap: 18, justifyContent: "flex-start", paddingTop: 10 }}>
      <div style={{ position: "relative", height: 90, width: "100%" }}>
        <div style={{ position: "absolute", inset: 0, opacity: 1 - split }}>
          <Heading size={64}>
            지금은 하위 70%면 <Hi>모두 같은 금액</Hi>
          </Heading>
        </div>
        <div style={{ position: "absolute", inset: 0, opacity: split }}>
          <Heading size={64}>
            2027년 4월부터: <Hi>세 구간</Hi>으로 <span style={{ fontSize: 44, color: COLORS.gray }}>(예정)</span>
          </Heading>
        </div>
      </div>
      <div style={{ position: "relative", width: CHART_W, height: 430 }}>
        {/* 지금: 한 덩어리 막대 */}
        <div
          style={{
            position: "absolute",
            left: 0,
            bottom: 0,
            width: CHART_W,
            height: nowH,
            background: COLORS.navy,
            borderRadius: "18px 18px 0 0",
            opacity: 1 - split,
          }}
        />
        <div
          style={{
            position: "absolute",
            left: 0,
            width: CHART_W,
            bottom: nowH + 14,
            textAlign: "center",
            fontSize: 70,
            fontWeight: 800,
            color: COLORS.navy,
            opacity: 1 - split,
          }}
        >
          최대 34만 9,700원
        </div>
        {/* 바뀐 뒤: 세 구간 */}
        {TIERS.map((t, i) => {
          const left = widths.slice(0, i).reduce((a, w) => a + w + gap, 0);
          const h = (NOW_AMOUNT + (t.amount - NOW_AMOUNT) * rise[i]) * PX_PER_MANWON;
          const color = interpolateColors(rise[i], [0, 1], [COLORS.navy, t.color]);
          return (
            <React.Fragment key={t.label}>
              <div
                style={{
                  position: "absolute",
                  left,
                  bottom: 0,
                  width: widths[i],
                  height: h,
                  background: color,
                  borderRadius: "18px 18px 0 0",
                  opacity: split,
                }}
              />
              <div
                style={{
                  position: "absolute",
                  left,
                  width: widths[i],
                  bottom: h + 12,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  opacity: rise[i],
                  transform: `translateY(${(1 - rise[i]) * 20}px)`,
                }}
              >
                {t.note ? (
                  <div
                    style={{
                      fontSize: 38,
                      fontWeight: 800,
                      color: "white",
                      background: t.color,
                      borderRadius: 999,
                      padding: "4px 22px",
                      marginBottom: 6,
                    }}
                  >
                    {t.note}
                  </div>
                ) : null}
                <div style={{ fontSize: i === 0 ? 66 : 50, fontWeight: 800, color: t.color, whiteSpace: "nowrap" }}>
                  {t.text}
                </div>
              </div>
            </React.Fragment>
          );
        })}
      </div>
      {/* 아래 축 이름 */}
      <div style={{ position: "relative", width: CHART_W, height: 70 }}>
        <div
          style={{
            position: "absolute",
            inset: 0,
            textAlign: "center",
            fontSize: 48,
            fontWeight: 700,
            color: COLORS.navy,
            opacity: 1 - split,
          }}
        >
          소득·재산 하위 70%
        </div>
        {TIERS.map((t, i) => {
          const left = widths.slice(0, i).reduce((a, w) => a + w + gap, 0);
          return (
            <div
              key={t.label}
              style={{
                position: "absolute",
                left,
                width: widths[i],
                textAlign: "center",
                fontSize: 48,
                fontWeight: 800,
                color: COLORS.navy,
                opacity: split,
              }}
            >
              {t.label}
            </div>
          );
        })}
      </div>
      <Source>혼자 받을 때 기준 · 국회 심의 중 (2026년 12월)</Source>
    </Stage>
  );
};

export const CoupleCut: React.FC<Beats> = ({ b }) => {
  const strike = useAppear(b[1], 16);
  return (
    <Stage style={{ gap: 46 }}>
      <Appear at={b[0]}>
        <Heading size={68}>부부가 함께 받으면 깎는 비율</Heading>
      </Appear>
      <div style={{ display: "flex", alignItems: "center", gap: 60 }}>
        <Appear at={b[0] + 8}>
          <div style={{ position: "relative" }}>
            <Heading size={200} color={COLORS.red}>
              20%
            </Heading>
            <div
              style={{
                position: "absolute",
                left: -10,
                top: "52%",
                height: 16,
                width: `${strike * 104}%`,
                background: COLORS.navy,
                borderRadius: 8,
              }}
            />
          </div>
        </Appear>
        <Appear at={b[1]}>
          <Arrow width={150} color={COLORS.gray} />
        </Appear>
        <Appear at={b[1] + 8} pop>
          <Heading size={200} color={COLORS.green}>
            10%
          </Heading>
        </Appear>
      </div>
      <Appear at={b[1] + 14}>
        <Chip color={COLORS.green} size={50}>
          소득 하위 45% 부부까지 (예정)
        </Chip>
      </Appear>
    </Stage>
  );
};

const HBar: React.FC<{ label: string; value: number; text: string; color: string; at: number }> = ({
  label,
  value,
  text,
  color,
  at,
}) => {
  const p = useAppear(at, 28);
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 36, opacity: Math.min(1, p * 2) }}>
      <div style={{ width: 230, fontSize: 54, fontWeight: 800, color: COLORS.navy, textAlign: "right" }}>
        {label}
      </div>
      <div
        style={{
          width: value * 15 * p,
          height: 110,
          background: color,
          borderRadius: 18,
          display: "flex",
          alignItems: "center",
          justifyContent: "flex-end",
          paddingRight: 30,
          boxSizing: "border-box",
          overflow: "hidden",
        }}
      >
        <span style={{ fontSize: 60, fontWeight: 800, color: "white", whiteSpace: "nowrap", opacity: p }}>
          {text}
        </span>
      </div>
    </div>
  );
};

export const CoupleExample: React.FC<Beats> = ({ b }) => (
  <Stage style={{ gap: 40 }}>
    <Appear>
      <Heading size={64}>
        하위 30% 부부, <Hi>둘이 합쳐</Hi> 한 달
      </Heading>
    </Appear>
    <div style={{ display: "flex", flexDirection: "column", gap: 30, width: 1300 }}>
      <HBar label="지금" value={56} text="약 56만 원" color={MUTED} at={b[0]} />
      <HBar label="바뀐 뒤" value={68.4} text="약 68만 원" color={COLORS.green} at={b[1]} />
    </div>
    <Appear at={b[2]} pop>
      <Chip color={COLORS.orange} size={56}>
        한 달 +12만 원 넘게 (예정)
      </Chip>
    </Appear>
    <Source>34만 9,700원 × 2명 × 80% → 38만 원 × 2명 × 90% (예정)</Source>
  </Stage>
);

export const Retro: React.FC<Beats> = ({ b }) => (
  <Stage style={{ gap: 44 }}>
    <Appear at={b[0]}>
      <Chip color={COLORS.green}>소득 하위 45%라면</Chip>
    </Appear>
    <div style={{ display: "flex", alignItems: "center", gap: 50 }}>
      <div style={{ display: "flex", gap: 24 }}>
        {["1월", "2월", "3월"].map((m, i) => (
          <Appear key={m} at={b[1] + i * 6}>
            <Card style={{ width: 210, padding: "26px 0 30px", textAlign: "center", boxSizing: "border-box" }}>
              <div style={{ fontSize: 64, fontWeight: 800, color: COLORS.navy }}>{m}</div>
              <div style={{ display: "flex", justifyContent: "center", marginTop: 10 }}>
                <CoinIcon size={86} />
              </div>
            </Card>
          </Appear>
        ))}
      </div>
      <Appear at={b[2]}>
        <Arrow width={120} />
      </Appear>
      <Appear at={b[2] + 6}>
        <Card accent={COLORS.green} style={{ width: 640, boxSizing: "border-box" }}>
          <Heading size={60} style={{ textAlign: "left" }}>
            물가 인상분,
            <br />
            <Hi color={COLORS.green}>나중에 한꺼번에</Hi>
          </Heading>
          <div style={{ fontSize: 42, fontWeight: 700, color: COLORS.gray, marginTop: 16 }}>
            한 달 9,090원씩 · 석 달 치
          </div>
        </Card>
      </Appear>
    </div>
    <Source>국회 예산 확정 (2026년 12월) · 세계일보 보도</Source>
  </Stage>
);

const StatusRow: React.FC<{ when: string; ok: boolean; text: React.ReactNode; at: number }> = ({
  when,
  ok,
  text,
  at,
}) => (
  <Appear at={at}>
    <div style={{ display: "flex", alignItems: "center", gap: 30, padding: "18px 0" }}>
      <div style={{ width: 190, fontSize: 52, fontWeight: 800, color: COLORS.gray }}>{when}</div>
      {ok ? <CheckIcon size={84} /> : <XMark size={84} />}
      <div style={{ fontSize: 60, fontWeight: 800, color: ok ? COLORS.green : COLORS.red }}>{text}</div>
    </div>
  </Appear>
);

export const Occupational: React.FC<Beats> = ({ b }) => (
  <Stage style={{ gap: 30 }}>
    <Appear at={b[0]}>
      <Heading size={70}>공무원 · 군인 · 사학연금을 받는 분</Heading>
    </Appear>
    <Card style={{ padding: "30px 70px" }}>
      <StatusRow when="지금" ok={false} text="기초연금 못 받음" at={b[0] + 10} />
      <div style={{ height: 3, background: COLORS.lightGray }} />
      <StatusRow
        when="바뀐 뒤"
        ok
        text={
          <>
            하위 45%면 <Hi>7월부터</Hi> 받을 수 있게
          </>
        }
        at={b[1]}
      />
    </Card>
    <Source>2027년 7월 시행 예정 · 법 개정 필요</Source>
  </Stage>
);

const Step: React.FC<{ n: number; name: string; status: string; done: boolean; at: number }> = ({
  n,
  name,
  status,
  done,
  at,
}) => (
  <Appear at={at}>
    <div
      style={{
        width: 440,
        boxSizing: "border-box",
        borderRadius: 30,
        padding: "34px 20px",
        textAlign: "center",
        background: done ? COLORS.green : COLORS.card,
        border: done ? "none" : `6px dashed ${COLORS.lightGray}`,
        boxShadow: done ? "0 14px 40px rgba(46, 158, 106, 0.3)" : undefined,
      }}
    >
      <div style={{ display: "flex", justifyContent: "center", marginBottom: 14 }}>
        <NumberCircle n={n} size={70} color={done ? COLORS.navy : MUTED} />
      </div>
      <div style={{ fontSize: 52, fontWeight: 800, color: done ? "white" : COLORS.navy }}>{name}</div>
      <div style={{ fontSize: 42, fontWeight: 700, color: done ? "white" : COLORS.gray, marginTop: 8 }}>
        {status}
      </div>
    </div>
  </Appear>
);

export const Pending: React.FC<Beats> = ({ b }) => (
  <Stage style={{ gap: 44 }}>
    <Appear at={b[0]}>
      <Heading size={70}>지금은 국회 마지막 절차 중</Heading>
    </Appear>
    <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
      <Step n={1} name="보건복지위원회" status="12월 7일 통과 ✓" done at={b[0] + 8} />
      <Arrow width={70} />
      <Step n={2} name="법제사법위원회" status="남음" done={false} at={b[0] + 16} />
      <Arrow width={70} />
      <Step n={3} name="본회의" status="남음" done={false} at={b[0] + 24} />
    </div>
    <Appear at={b[1]}>
      <Chip color={COLORS.orange} size={52}>
        날짜와 금액은 조금 달라질 수 있어요
      </Chip>
    </Appear>
  </Stage>
);

// ───────────── 장면 4. ② 나는 받을 수 있을까 ─────────────

const FormulaBox: React.FC<{ color: string; filled?: boolean; children: React.ReactNode }> = ({
  color,
  filled = false,
  children,
}) => (
  <div
    style={{
      width: 440,
      minHeight: 220,
      boxSizing: "border-box",
      borderRadius: 30,
      padding: "30px 30px",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      textAlign: "center",
      fontSize: 58,
      fontWeight: 800,
      lineHeight: 1.25,
      wordBreak: "keep-all",
      background: filled ? color : COLORS.card,
      color: filled ? "white" : color,
      border: filled ? "none" : `6px solid ${color}`,
      boxShadow: "0 14px 40px rgba(27, 47, 75, 0.12)",
    }}
  >
    {children}
  </div>
);

const Op: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div style={{ fontSize: 110, fontWeight: 800, color: COLORS.gray, width: 80, textAlign: "center" }}>
    {children}
  </div>
);

export const IncomeFormula: React.FC<Beats> = ({ b }) => (
  <Stage style={{ gap: 60 }}>
    <Appear at={b[0]}>
      <Heading size={84}>
        기준은 <Hi>‘소득인정액’</Hi>
      </Heading>
    </Appear>
    <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
      <Appear at={b[1]}>
        <FormulaBox color={COLORS.blue}>한 달 소득</FormulaBox>
      </Appear>
      <Appear at={b[2] - 6}>
        <Op>+</Op>
      </Appear>
      <Appear at={b[2]}>
        <FormulaBox color={COLORS.orange}>
          재산을 소득으로
          <br />
          바꾼 금액
        </FormulaBox>
      </Appear>
      <Appear at={b[3] - 6}>
        <Op>=</Op>
      </Appear>
      <Appear at={b[3]} pop>
        <FormulaBox color={COLORS.navy} filled>
          소득인정액
        </FormulaBox>
      </Appear>
    </div>
  </Stage>
);

export const Threshold: React.FC<Beats> = ({ b }) => (
  <Stage style={{ gap: 44 }}>
    <Appear at={b[0]}>
      <Heading size={64}>
        소득인정액이 이만큼 <Hi>이하</Hi>면 받습니다
      </Heading>
    </Appear>
    <div style={{ display: "flex", gap: 60 }}>
      <Appear at={b[1]}>
        <AmountCard label="혼자 사시면" amount="247만 원" color={COLORS.blue} />
      </Appear>
      <Appear at={b[2]}>
        <AmountCard label="부부라면" amount="395만 2천 원" color={COLORS.navy} />
      </Appear>
    </div>
    <Source>2026년 기준 · 2027년 기준은 연말·연초에 발표</Source>
  </Stage>
);

export const HouseThought: React.FC<Beats> = ({ b }) => {
  const x = useAppear(b[1], 14);
  return (
    <Stage style={{ flexDirection: "row", gap: 70 }}>
      <Appear at={b[0]} pop>
        <HouseIcon size={320} />
      </Appear>
      <div style={{ display: "flex", flexDirection: "column", gap: 40, alignItems: "flex-start" }}>
        <Appear at={b[0] + 8}>
          <div style={{ position: "relative" }}>
            <div
              style={{
                background: COLORS.card,
                border: `5px solid ${COLORS.lightGray}`,
                borderRadius: 60,
                padding: "40px 64px",
                fontSize: 70,
                fontWeight: 800,
                color: COLORS.navy,
              }}
            >
              “집이 있으니까 나는 안 되겠지…”
            </div>
            <div
              style={{
                position: "absolute",
                right: -40,
                top: -40,
                opacity: x,
                transform: `scale(${0.5 + 0.5 * x})`,
              }}
            >
              <XMark size={130} />
            </div>
          </div>
        </Appear>
        <Appear at={b[1]}>
          <Heading size={64} color={COLORS.red} style={{ textAlign: "left" }}>
            신청조차 안 하시는 분이 많습니다
          </Heading>
        </Appear>
      </div>
    </Stage>
  );
};

const DeductCard: React.FC<{ title: string; big: string; sub: string; color: string }> = ({
  title,
  big,
  sub,
  color,
}) => (
  <Card accent={color} style={{ width: 520, minHeight: 290, boxSizing: "border-box", textAlign: "center", padding: "34px 24px" }}>
    <Heading size={54} color={COLORS.gray} weight={700}>
      {title}
    </Heading>
    <Heading size={66} color={color} style={{ marginTop: 14, whiteSpace: "nowrap" }}>
      {big}
    </Heading>
    <Heading size={42} weight={700} style={{ marginTop: 12, whiteSpace: "nowrap" }}>
      {sub}
    </Heading>
  </Card>
);

export const Deductions: React.FC<Beats> = ({ b }) => (
  <Stage style={{ gap: 44 }}>
    <Appear at={b[0]}>
      <Heading size={70}>
        계산할 때 <Hi>빼 주는 금액</Hi>이 큽니다
      </Heading>
    </Appear>
    <div style={{ display: "flex", gap: 40 }}>
      <Appear at={b[1]}>
        <DeductCard title="일해서 번 돈" big="116만 원" sub="빼고, 나머지의 30% 더" color={COLORS.blue} />
      </Appear>
      <Appear at={b[2]}>
        <DeductCard title="집 같은 재산" big="1억 3,500만 원" sub="까지 빼기 (대도시)" color={COLORS.orange} />
      </Appear>
      <Appear at={b[3]}>
        <DeductCard title="예금" big="2,000만 원" sub="까지 빼기" color={COLORS.green} />
      </Appear>
    </div>
    <Source>2026년 기준 · 보건복지부 고시</Source>
  </Stage>
);

const WayCard: React.FC<{ title: string; children: React.ReactNode; accent: string }> = ({
  title,
  children,
  accent,
}) => (
  <Card accent={accent} style={{ width: 520, minHeight: 250, boxSizing: "border-box", textAlign: "center", padding: "36px 26px" }}>
    <Heading size={50} color={COLORS.gray} weight={700}>
      {title}
    </Heading>
    <div style={{ marginTop: 16, fontSize: 58, fontWeight: 800, color: COLORS.navy }}>{children}</div>
  </Card>
);

export const CheckByNumbers: React.FC<Beats> = ({ b }) => (
  <Stage style={{ gap: 50 }}>
    <Appear at={b[0]}>
      <Heading size={84}>
        짐작 말고, <Hi>숫자로</Hi> 확인하세요
      </Heading>
    </Appear>
    <div style={{ display: "flex", gap: 40 }}>
      <Appear at={b[1]}>
        <WayCard title="복지로 홈페이지" accent={COLORS.orange}>
          ‘기초연금 모의계산’
        </WayCard>
      </Appear>
      <Appear at={b[2]}>
        <WayCard title="국민연금공단" accent={COLORS.navy}>
          <span style={{ display: "inline-flex", alignItems: "center", gap: 14 }}>
            <PhoneIcon size={64} /> 1355
          </span>
        </WayCard>
      </Appear>
      <Appear at={b[3]}>
        <WayCard title="가까운 주민센터" accent={COLORS.green}>
          직접 물어보기
        </WayCard>
      </Appear>
    </div>
  </Stage>
);

export const TierNotice: React.FC = () => (
  <Stage style={{ gap: 44 }}>
    <Appear>
      <Card style={{ textAlign: "center", padding: "50px 90px" }}>
        <Heading size={60} color={COLORS.gray} weight={700}>
          30%와 45%를 나누는 정확한 금액은
        </Heading>
        <Heading size={96} style={{ marginTop: 16 }}>
          법이 통과된 뒤 <Hi>발표</Hi>
        </Heading>
      </Card>
    </Appear>
    <Appear at={30}>
      <Chip color={COLORS.navy} size={54}>
        그때 한 번 더 확인하세요
      </Chip>
    </Appear>
  </Stage>
);

// ───────────── 장면 5. ③ 국민연금 받으면 깎일까 ─────────────

const Badge: React.FC<{ label: string; color: string }> = ({ label, color }) => (
  <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 16 }}>
    <CoinIcon size={210} color={color} />
    <div style={{ fontSize: 64, fontWeight: 800, color }}>{label}</div>
  </div>
);

export const BothOk: React.FC = () => (
  <Stage style={{ gap: 50 }}>
    <div style={{ display: "flex", alignItems: "center", gap: 60 }}>
      <Appear pop>
        <Badge label="국민연금" color={COLORS.navy} />
      </Appear>
      <Appear at={8}>
        <div style={{ fontSize: 140, fontWeight: 800, color: COLORS.gray }}>+</div>
      </Appear>
      <Appear at={14} pop>
        <Badge label="기초연금" color={COLORS.orange} />
      </Appear>
    </div>
    <Appear at={30}>
      <div style={{ display: "flex", alignItems: "center", gap: 26 }}>
        <CheckIcon size={96} />
        <Heading size={84} color={COLORS.green}>
          함께 받을 수 있습니다
        </Heading>
      </div>
    </Appear>
  </Stage>
);

export const Threshold52: React.FC = () => (
  <Stage style={{ gap: 30 }}>
    <Appear>
      <Heading size={64} color={COLORS.gray} weight={700}>
        다만, 국민연금이 한 달
      </Heading>
    </Appear>
    <Appear at={10} pop>
      <Heading size={150}>
        약 <Hi>52만 원</Hi> 넘으면
      </Heading>
    </Appear>
    <Appear at={26}>
      <Heading size={70} color={COLORS.red}>
        기초연금이 일부 줄어들 수 있어요
      </Heading>
    </Appear>
    <Source>2026년 기준: 기준연금액의 150% (52만 4,550원)</Source>
  </Stage>
);

export const ReducedCounter: React.FC = () => {
  const frame = useCurrentFrame();
  const value = interpolate(frame, [4, 54], [0, 842000], {
    ...clamp,
    easing: Easing.out(Easing.cubic),
  });
  return (
    <Stage>
      <Heading size={210} style={{ fontVariantNumeric: "tabular-nums" }}>
        {formatNumber(Math.round(value / 1000) * 1000)}
        <span style={{ fontSize: 120 }}>명</span>
      </Heading>
      <Appear at={24}>
        <Heading size={56} color={COLORS.gray} weight={700}>
          국민연금 때문에 기초연금이 줄어든 분 · 2025년
        </Heading>
      </Appear>
      <Source>출처: 보건복지부 자료 (SBS Biz 보도, 2026)</Source>
    </Stage>
  );
};

export const HalfGuarantee: React.FC<Beats> = ({ b }) => {
  const p = useAppear(b[0] + 10, 30);
  return (
    <Stage style={{ flexDirection: "row", gap: 90 }}>
      <Appear at={b[0]} pop>
        <svg width={330} height={330} viewBox="0 0 100 100">
          <circle cx="50" cy="50" r="46" fill={COLORS.lightGray} />
          <path d="M50 4 A46 46 0 0 0 50 96 Z" fill={COLORS.orange} opacity={p} />
          <line x1="50" y1="2" x2="50" y2="98" stroke="white" strokeWidth="2.5" />
          <text x="27" y="57" textAnchor="middle" fontSize="16" fontWeight="800" fill="white" fontFamily="Pretendard" opacity={p}>
            50%
          </text>
        </svg>
      </Appear>
      <div style={{ display: "flex", flexDirection: "column", gap: 40, alignItems: "flex-start" }}>
        <Appear at={b[0] + 4}>
          <Heading size={64} color={COLORS.gray} weight={700} style={{ textAlign: "left" }}>
            아무리 많이 줄어도
          </Heading>
        </Appear>
        <Appear at={b[0] + 12}>
          <Heading size={110} style={{ textAlign: "left" }}>
            <Hi>절반</Hi>은 받습니다
          </Heading>
        </Appear>
        <Appear at={b[1]}>
          <Card style={{ display: "flex", alignItems: "center", gap: 24, padding: "28px 44px" }}>
            <PhoneIcon size={70} />
            <Heading size={48} weight={700} style={{ textAlign: "left" }}>
              얼마나 줄지는 → 모의계산 · 1355
            </Heading>
          </Card>
        </Appear>
      </div>
    </Stage>
  );
};

// ───────────── 장면 6. ④ 신청해야 받습니다 ─────────────

export const NotAutomatic: React.FC = () => (
  <Stage style={{ gap: 44 }}>
    <Appear pop>
      <WarningIcon size={150} color={COLORS.orange} />
    </Appear>
    <Appear at={8}>
      <Heading size={84}>
        자격이 돼도 <Hi>신청하지 않으면</Hi>
      </Heading>
    </Appear>
    <Appear at={22}>
      <Heading size={84} color={COLORS.red}>
        알아서 들어오지 않습니다
      </Heading>
    </Appear>
  </Stage>
);

// 예시: 생일이 6월인 분
const MONTHS = [4, 5, 6, 7, 8, 9];

export const CalendarTimeline: React.FC<Beats> = ({ b }) => {
  const start = useAppear(b[1], 18);
  const late = useAppear(b[2], 18);
  const lost = useAppear(b[3], 18);
  return (
    <Stage style={{ gap: 36 }}>
      <div style={{ position: "relative", height: 90, width: "100%" }}>
        <div style={{ position: "absolute", inset: 0, opacity: 1 - late }}>
          <Heading size={64}>
            예) 생일이 <Hi>6월</Hi>이라면
          </Heading>
        </div>
        <div style={{ position: "absolute", inset: 0, opacity: late }}>
          <Heading size={64}>
            늦게 신청하면 <Hi color={COLORS.red}>신청한 달부터만</Hi>
          </Heading>
        </div>
      </div>
      <div style={{ display: "flex", gap: 22 }}>
        {MONTHS.map((m) => {
          const isBirth = m === 6;
          const isStart = m === 5;
          const isLate = m === 8;
          const isLost = m === 6 || m === 7;
          const startBg = interpolateColors(start * (1 - late), [0, 1], [COLORS.card, COLORS.green]);
          const bg = isStart
            ? startBg
            : isLate
              ? interpolateColors(late, [0, 1], [COLORS.card, COLORS.red])
              : isLost
                ? interpolateColors(lost, [0, 1], [COLORS.card, "#FDECEC"])
                : COLORS.card;
          const fg = (isStart && start * (1 - late) > 0.5) || (isLate && late > 0.5) ? "white" : COLORS.navy;
          return (
            <div key={m} style={{ position: "relative" }}>
              <div
                style={{
                  width: 240,
                  height: 230,
                  borderRadius: 30,
                  background: bg,
                  border: isBirth ? `8px solid ${COLORS.orange}` : `4px solid ${COLORS.lightGray}`,
                  boxSizing: "border-box",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  boxShadow: "0 10px 30px rgba(27, 47, 75, 0.1)",
                }}
              >
                <div style={{ fontSize: 76, fontWeight: 800, color: fg }}>{m}월</div>
                <div
                  style={{
                    fontSize: 36,
                    fontWeight: 800,
                    color: isLost && lost > 0.5 ? COLORS.red : isBirth ? COLORS.orange : fg,
                    height: 44,
                  }}
                >
                  {isLost && lost > 0.5
                    ? "못 받음"
                    : isBirth
                      ? "만 65세 생일"
                      : isStart
                        ? start * (1 - late) > 0.5
                          ? "신청 시작"
                          : ""
                        : isLate
                          ? late > 0.5
                            ? "여기서 신청"
                            : ""
                          : ""}
                </div>
              </div>
              {isLost ? (
                <div
                  style={{
                    position: "absolute",
                    top: -26,
                    right: -22,
                    opacity: lost,
                    transform: `scale(${0.6 + 0.4 * lost})`,
                  }}
                >
                  <XMark size={76} />
                </div>
              ) : null}
            </div>
          );
        })}
      </div>
      <div style={{ position: "relative", height: 80, width: "100%" }}>
        <div style={{ position: "absolute", inset: 0, opacity: start * (1 - late) }}>
          <Heading size={56} color={COLORS.green}>
            생일 한 달 전(5월)부터 신청 → 6월부터 받아요
          </Heading>
        </div>
        <div style={{ position: "absolute", inset: 0, opacity: lost }}>
          <Heading size={56} color={COLORS.red}>
            8월에 신청하면 6월·7월 치는 못 받아요
          </Heading>
        </div>
      </div>
    </Stage>
  );
};

const PlaceCard: React.FC<{ name: string; sub: string; color: string }> = ({ name, sub, color }) => (
  <Card accent={color} style={{ width: 500, boxSizing: "border-box", textAlign: "center", padding: "34px 24px" }}>
    <Heading size={60}>{name}</Heading>
    <Heading size={42} color={COLORS.gray} weight={700} style={{ marginTop: 10 }}>
      {sub}
    </Heading>
  </Card>
);

export const WhereToApply: React.FC<Beats> = ({ b }) => (
  <Stage style={{ gap: 36 }}>
    <Appear at={b[0]}>
      <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
        <span style={{ fontSize: 54, fontWeight: 800, color: COLORS.navy }}>준비물</span>
        <Chip color={COLORS.navy} size={48}>
          신분증
        </Chip>
        <Chip color={COLORS.navy} size={48}>
          본인 통장
        </Chip>
      </div>
    </Appear>
    <div style={{ display: "flex", gap: 40 }}>
      <Appear at={b[1]}>
        <PlaceCard name="주민센터" sub="가까운 곳으로" color={COLORS.orange} />
      </Appear>
      <Appear at={b[2]}>
        <PlaceCard name="국민연금공단" sub="가까운 지사" color={COLORS.navy} />
      </Appear>
      <Appear at={b[3]}>
        <PlaceCard name="복지로" sub="홈페이지에서 온라인" color={COLORS.green} />
      </Appear>
    </div>
    <Appear at={b[4]}>
      <Card style={{ display: "flex", alignItems: "center", gap: 26, padding: "26px 50px" }}>
        <HouseIcon size={80} color={COLORS.orange} />
        <Heading size={50} weight={700} style={{ textAlign: "left" }}>
          몸이 불편하시면 → <Hi>집으로 찾아와 달라고</Hi> 요청 (국민연금공단)
        </Heading>
      </Card>
    </Appear>
  </Stage>
);

export const HistoryManage: React.FC<Beats> = ({ b }) => {
  const years = [1, 2, 3, 4, 5];
  return (
    <Stage style={{ gap: 40 }}>
      <Appear at={b[0]}>
        <Heading size={64} color={COLORS.gray} weight={700}>
          혹시 떨어지셨다면?
        </Heading>
      </Appear>
      <Appear at={b[0] + 8} pop>
        <Card accent={COLORS.orange} style={{ textAlign: "center", padding: "34px 80px" }}>
          <Heading size={80}>
            <Hi>‘수급희망 이력관리’</Hi>도 함께 신청
          </Heading>
        </Card>
      </Appear>
      <Appear at={b[1]}>
        <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
          {years.map((y) => (
            <Appear key={y} at={b[1] + y * 5}>
              <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
                <div
                  style={{
                    width: 130,
                    height: 130,
                    borderRadius: 65,
                    background: COLORS.navy,
                    color: "white",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 50,
                    fontWeight: 800,
                  }}
                >
                  {y}년
                </div>
                {y < 5 ? <div style={{ width: 40, height: 8, background: COLORS.lightGray, borderRadius: 4 }} /> : null}
              </div>
            </Appear>
          ))}
          <Appear at={b[1] + 30}>
            <Heading size={56} style={{ marginLeft: 20 }}>
              다시 확인해서 <Hi>알려 줍니다</Hi>
            </Heading>
          </Appear>
        </div>
      </Appear>
      <Appear at={b[2]}>
        <Chip color={COLORS.green} size={50}>
          기준은 해마다 바뀝니다 → 예전에 떨어졌어도 다시 확인!
        </Chip>
      </Appear>
    </Stage>
  );
};

// ───────────── 장면 7. 정리와 마무리 ─────────────

const SUMMARY = [
  { main: "4월부터 세 구간", sub: "어려울수록 더 받아요 (예정)" },
  { main: "집 있어도 포기 말기", sub: "모의계산으로 확인" },
  { main: "국민연금과 함께", sub: "줄어도 절반은 받아요" },
  { main: "신청해야 받아요", sub: "생일 한 달 전에 미리" },
];

export const Summary: React.FC<Beats> = ({ b }) => (
  <Stage style={{ gap: 30 }}>
    <Appear at={b[0]}>
      <Heading size={76}>오늘의 정리</Heading>
    </Appear>
    <Card style={{ width: 1400, boxSizing: "border-box", padding: "34px 60px" }}>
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
            <span style={{ fontSize: 56, fontWeight: 800, color: COLORS.navy, width: 560 }}>{s.main}</span>
            <span style={{ fontSize: 46, fontWeight: 700, color: COLORS.gray }}>{s.sub}</span>
          </div>
        </Appear>
      ))}
    </Card>
  </Stage>
);

export const ClosingMessage: React.FC<Beats> = ({ b }) => (
  <Stage style={{ gap: 50 }}>
    <Appear at={b[0]} pop>
      <Card style={{ display: "flex", alignItems: "center", gap: 34, padding: "40px 64px" }}>
        <CheckIcon size={100} color={COLORS.orange} />
        <div>
          <Heading size={70} style={{ textAlign: "left" }}>
            오늘 저녁, 복지로 <Hi>모의계산</Hi>부터!
          </Heading>
          <Heading size={46} color={COLORS.gray} weight={700} style={{ textAlign: "left", marginTop: 6 }}>
            내 소득인정액 확인하기 · 국민연금공단 1355
          </Heading>
        </div>
      </Card>
    </Appear>
    <Appear at={b[1]}>
      <div style={{ display: "flex", alignItems: "center", gap: 30 }}>
        <PeopleIcon size={170} />
        <Heading size={60} style={{ textAlign: "left" }}>
          곧 65세가 되시는 분께 <Hi>이 영상을 알려 주세요</Hi>
        </Heading>
      </div>
    </Appear>
  </Stage>
);

const OUTRO_NOTE =
  "이 영상은 일반적인 정보 제공을 위한 것으로, 개인 상황과 국회 심의 결과에 따라 달라질 수 있습니다. (2026년 12월 기준)";

/** note를 주지 않으면 EP02 안내 문구를 씁니다. */
export const Outro: React.FC<Beats & { note?: string }> = ({ b, note = OUTRO_NOTE }) => (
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
      {note}
    </div>
  </Stage>
);
