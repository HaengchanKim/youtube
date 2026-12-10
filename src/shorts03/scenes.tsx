import React from "react";
import { interpolateColors } from "remotion";
import { COLORS } from "../ep01/theme";
import { Appear, Card, CheckIcon, Chip, Heading, WarningIcon, useAppear } from "../ep01/ui";
import { MUTED, Person, XMark } from "../ep02/visuals";
import { type Beats, Col, Hi, Small } from "../shorts/kit";

// EP03 쇼츠 가운데 크림색 카드(안쪽 약 880×630) 안에 들어가는 장면들.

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

// ───── 1. 시작: 표지로도 쓰이도록 첫 프레임부터 다 보이게 ─────
export const S1Dropouts: React.FC = () => (
  <Col gap={18}>
    <Heading size={50} color={COLORS.gray} weight={700}>
      연금을 받기 시작해서
    </Heading>
    <Heading size={60}>
      <Hi>자녀의 피부양자</Hi>에서 빠진 분
    </Heading>
    <Heading size={150} weight={900} style={{ lineHeight: 1.15, letterSpacing: "-0.02em" }}>
      314,474<span style={{ fontSize: 92 }}>명</span>
    </Heading>
    <Heading size={48} color={COLORS.gray} weight={700}>
      건강보험료를 새로 내게 됐어요
    </Heading>
    <Small>2022년 9월 ~ 2025년 2월 · 국민건강보험공단 자료</Small>
  </Col>
);

// ───── 2. 열에 네 명 가까이는 배우자 때문에 ─────
export const S2Spouse: React.FC<Beats> = ({ b }) => {
  const spouse = useAppear(b[0], 22);
  return (
    <Col gap={36}>
      <Appear>
        <Heading size={64}>그중 열에 네 명 가까이는</Heading>
      </Appear>
      <Appear at={6}>
        <div style={{ display: "flex", gap: 18 }}>
          {Array.from({ length: 10 }, (_, i) => (
            <Person
              key={i}
              size={66}
              color={i < 4 ? interpolateColors(spouse, [0, 1], [COLORS.navy, COLORS.orange]) : COLORS.navy}
            />
          ))}
        </div>
      </Appear>
      <Appear at={b[0]} pop>
        <Heading size={76} weight={900}>
          본인이 아니라
          <br />
          <Hi>배우자 연금</Hi> 때문에 함께
        </Heading>
      </Appear>
      <Appear at={b[0] + 8}>
        <Chip color={COLORS.orange} size={46}>
          37%
        </Chip>
      </Appear>
    </Col>
  );
};

// ───── 3. 소득 기준 2,000만 원 ─────
export const S3Income: React.FC<Beats> = ({ b }) => (
  <Col gap={20}>
    <Appear>
      <Chip color={COLORS.navy} size={42}>
        피부양자 소득 조건
      </Chip>
    </Appear>
    <Appear at={4}>
      <Heading size={58} color={COLORS.gray} weight={700}>
        1년 소득을 모두 합쳐
      </Heading>
    </Appear>
    <Appear at={b[0]} pop>
      <Heading size={128} weight={900} style={{ lineHeight: 1.15 }}>
        <Hi>2,000만 원</Hi> <span style={{ fontSize: 76 }}>이하</span>
      </Heading>
    </Appear>
    <Appear at={b[1]}>
      <Card style={{ width: 820, boxSizing: "border-box", padding: "22px 36px" }}>
        <Heading size={44} color={COLORS.gray} weight={700}>
          국민연금만 받는다면
        </Heading>
        <Heading size={72} weight={900}>
          한 달 약 <Hi>167만 원</Hi>
        </Heading>
      </Card>
    </Appear>
  </Col>
);

// ───── 4. 소득으로 잡히는 연금, 안 잡히는 연금 ─────
const KindRow: React.FC<{ name: string; verdict: string; color: string; mark: "check" | "x"; at: number }> = ({
  name,
  verdict,
  color,
  mark,
  at,
}) => (
  <Appear at={at}>
    <div
      style={{
        width: 860,
        boxSizing: "border-box",
        padding: "24px 34px",
        background: COLORS.card,
        borderRadius: 28,
        borderLeft: `16px solid ${color}`,
        boxShadow: "0 10px 30px rgba(27, 47, 75, 0.12)",
      }}
    >
      <div style={{ fontSize: 52, fontWeight: 800, color: COLORS.navy, whiteSpace: "nowrap" }}>{name}</div>
      <div style={{ display: "flex", alignItems: "center", gap: 16, marginTop: 10 }}>
        {mark === "check" ? <CheckIcon size={58} color={color} /> : <XMark size={58} color={color} />}
        <span style={{ fontSize: 60, fontWeight: 900, color, whiteSpace: "nowrap" }}>{verdict}</span>
      </div>
    </div>
  </Appear>
);

export const S4Counted: React.FC<Beats> = ({ b }) => (
  <Col gap={30}>
    <Appear>
      <Heading size={62}>연금, 소득으로 잡힐까?</Heading>
    </Appear>
    <KindRow name="국민연금 같은 공적연금" verdict="전부 소득으로 잡혀요" color={COLORS.orange} mark="check" at={b[0]} />
    <KindRow name="개인연금 · 퇴직연금" verdict="소득으로 안 봐요" color={COLORS.green} mark="x" at={b[1]} />
  </Col>
);

// ───── 5. 부부는 두 분 모두 ─────
export const S5Couple: React.FC<Beats> = ({ b }) => {
  const over = useAppear(b[0], 18);
  const out = useAppear(b[1], 18);
  const PersonBox: React.FC<{ label: string; overLine: boolean }> = ({ label, overLine }) => (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
      <Crossed show={out} size={60}>
        <Person
          size={124}
          color={overLine ? interpolateColors(over, [0, 1], [COLORS.green, COLORS.red]) : COLORS.green}
        />
      </Crossed>
      <span style={{ fontSize: 46, fontWeight: 800, color: COLORS.navy }}>{label}</span>
      <div style={{ height: 54, display: "flex", alignItems: "center" }}>
        {overLine ? (
          <div style={{ opacity: over }}>
            <Chip color={COLORS.red} size={36}>
              기준 넘음
            </Chip>
          </div>
        ) : (
          <Chip color={COLORS.green} size={36}>
            조건 맞음
          </Chip>
        )}
      </div>
    </div>
  );
  return (
    <Col gap={30}>
      <Appear>
        <Heading size={58}>
          부부는 <Hi>두 분 모두</Hi>
          <br />
          조건을 맞춰야 해요
        </Heading>
      </Appear>
      <Appear at={8}>
        <div style={{ display: "flex", gap: 170 }}>
          <PersonBox label="나" overLine={false} />
          <PersonBox label="배우자" overLine />
        </div>
      </Appear>
      <Appear at={b[1]} pop>
        <Chip color={COLORS.red} size={46}>
          한 분만 넘어도 두 분 함께 빠져요
        </Chip>
      </Appear>
    </Col>
  );
};

// ───── 6. 연금을 늘릴 때 167만 원 선 ─────
export const S6Line: React.FC<Beats> = ({ b }) => {
  const grow = useAppear(b[0], 40);
  const LABEL_W = 200;
  const LINE_X = 470; // 막대 시작점부터 167만 원 선까지
  const nowW = 370;
  const afterW = nowW + (600 - nowW) * grow;
  const crossed = afterW > LINE_X;
  const row = (label: string, w: number, color: string) => (
    <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
      <span style={{ width: LABEL_W, fontSize: 44, fontWeight: 800, color: COLORS.navy, textAlign: "right" }}>
        {label}
      </span>
      <div style={{ width: w, height: 80, background: color, borderRadius: 16 }} />
    </div>
  );
  return (
    <Col gap={22}>
      <Appear>
        <Heading size={54}>
          연금을 <Hi>늦게 받거나</Hi>
          <br />
          <Hi>추가로 내서</Hi> 늘릴 때
        </Heading>
      </Appear>
      <div style={{ position: "relative", width: 820, marginTop: 78 }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
          {row("지금 연금", nowW, MUTED)}
          {row("늘린 연금", afterW, crossed ? COLORS.red : COLORS.green)}
        </div>
        <div
          style={{
            position: "absolute",
            left: LABEL_W + 20 + LINE_X,
            top: -26,
            bottom: -26,
            borderLeft: `6px dashed ${COLORS.red}`,
          }}
        />
        <div
          style={{
            position: "absolute",
            left: LABEL_W + 20 + LINE_X,
            top: -70,
            transform: "translateX(-50%)",
            fontSize: 38,
            fontWeight: 800,
            color: COLORS.red,
            whiteSpace: "nowrap",
          }}
        >
          월 약 167만 원 선
        </div>
      </div>
      <Appear at={b[1]}>
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <WarningIcon size={60} />
          <Heading size={48} style={{ textAlign: "left" }}>
            이 선을 넘는지 <Hi color={COLORS.red}>꼭</Hi> 따져 보세요
          </Heading>
        </div>
      </Appear>
    </Col>
  );
};

// ───── 7. 오늘 저녁 할 일 ─────
const NoteRow: React.FC<{ who: string }> = ({ who }) => (
  <div style={{ display: "flex", alignItems: "flex-end", gap: 20, padding: "12px 0" }}>
    <span style={{ width: 150, fontSize: 46, fontWeight: 800, color: COLORS.navy, whiteSpace: "nowrap" }}>{who}</span>
    <span style={{ flex: 1, borderBottom: `4px solid ${COLORS.navy}`, height: 40 }} />
    <span style={{ fontSize: 42, fontWeight: 700, color: COLORS.gray, whiteSpace: "nowrap" }}>만 원</span>
  </div>
);

export const S7Tonight: React.FC<Beats> = ({ b }) => (
  <Col gap={22}>
    <Appear>
      <Chip size={44}>오늘 저녁 할 일</Chip>
    </Appear>
    <Appear at={6}>
      <Heading size={66} weight={900}>
        우리 집 연금 소득,
        <br />
        <Hi>부부 각각</Hi> 1년 치로 적어 보기
      </Heading>
    </Appear>
    <Appear at={b[0]}>
      <Card style={{ width: 760, boxSizing: "border-box", padding: "14px 44px 22px" }}>
        <NoteRow who="나" />
        <NoteRow who="배우자" />
        <div style={{ marginTop: 14, display: "flex", alignItems: "center", justifyContent: "center", gap: 14 }}>
          <CheckIcon size={48} color={COLORS.orange} />
          <span style={{ fontSize: 40, fontWeight: 800, color: COLORS.navy }}>
            각각 <Hi>2,000만 원</Hi> 이하인지
          </span>
        </div>
      </Card>
    </Appear>
  </Col>
);
