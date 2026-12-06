# YouTube 영상 (Remotion)

[Remotion](https://www.remotion.dev)으로 유튜브 영상을 코드(React)로 만드는 프로젝트입니다.

- 기본 규격: **1920×1080 (16:9), 30fps**
- 영상 목록(Composition)은 `src/Root.tsx`에 등록합니다.
- 이미지·음악 같은 소스 파일은 `public/`에 넣고 `staticFile("파일명")`으로 불러옵니다.
- 렌더링 결과물은 `out/`에 저장되며 Git에는 올라가지 않습니다.

## 명령어

의존성 설치

```bash
npm ci
```

미리보기(Remotion Studio, 브라우저에서 열림)

```bash
npm run dev
```

영상 렌더링 (예: `HelloWorld` → `out/hello-world.mp4`)

```bash
npx remotion render HelloWorld out/hello-world.mp4
```

특정 프레임을 이미지로 저장 (썸네일 확인용)

```bash
npx remotion still HelloWorld out/frame.png --frame=60
```

코드 검사

```bash
npm run lint
```

## 렌더링용 브라우저

Remotion은 헤드리스 Chrome으로 프레임을 그립니다. `remotion.config.ts`가 다음 순서로 브라우저를 고릅니다.

1. 환경변수 `REMOTION_BROWSER_EXECUTABLE`에 적힌 경로
2. 클라우드 세션에 미리 설치된 Chromium (`/opt/pw-browsers/chromium_headless_shell`)
3. 둘 다 없으면 Remotion이 처음 렌더링할 때 자동으로 내려받음 (내 PC에서는 보통 이 경우)

## 참고

- [Remotion 기초 문서](https://www.remotion.dev/docs/the-fundamentals)
- 일부 회사는 Remotion 회사 라이선스가 필요합니다: [라이선스 안내](https://www.remotion.dev/docs/license)
