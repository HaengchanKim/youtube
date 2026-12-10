import { Composition, Folder, Still } from "remotion";
import { Ep01, EP01_DURATION } from "./ep01/Ep01";
import { Ep02, EP02_DURATION } from "./ep02/Ep02";
import { Ep02Thumbnail } from "./ep02/Thumbnail";
import { Ep03Thumbnail } from "./ep03/Thumbnail";
import { Ep03, EP03_DURATION } from "./ep03/Ep03";
import { HelloWorld } from "./HelloWorld";
import { Shorts01, SHORTS01_DURATION } from "./shorts01/Shorts01";
import { Shorts02, SHORTS02_DURATION } from "./shorts02/Shorts02";
import { Shorts03, SHORTS03_DURATION } from "./shorts03/Shorts03";
import { Logo } from "./HelloWorld/Logo";
import { Title } from "./HelloWorld/Title";

// Each <Composition> is an entry in the sidebar!

export const RemotionRoot: React.FC = () => {
  return (
    <>
      {/* EP01. 노후 대비 전략 4가지 (음성: Vrew, 자막 타이밍: public/ep01/narration.srt) */}
      <Composition
        id="EP01-Retirement"
        component={Ep01}
        durationInFrames={EP01_DURATION}
        fps={30}
        width={1920}
        height={1080}
      />
      {/* EP01 쇼츠: 본편 내레이션 중 '국민연금 받는 시기' 부분 (세로 9:16) */}
      <Composition
        id="EP01-Shorts"
        component={Shorts01}
        durationInFrames={SHORTS01_DURATION}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{ subtitles: true }}
      />
      {/* EP02. 2027년 달라지는 기초연금 (음성: Vrew, 자막 타이밍: public/ep02/narration.srt) */}
      <Composition
        id="EP02-BasicPension"
        component={Ep02}
        durationInFrames={EP02_DURATION}
        fps={30}
        width={1920}
        height={1080}
      />
      {/* EP02 쇼츠: 본편 내레이션 중 '세 구간 개편' 부분 (세로 9:16) */}
      <Composition
        id="EP02-Shorts"
        component={Shorts02}
        durationInFrames={SHORTS02_DURATION}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{ subtitles: true }}
      />
      {/* EP02 썸네일 후보 3개 (1280×720): npx remotion still EP02-Thumb-A out/ep02-thumb-A.png */}
      <Folder name="EP02-Thumbnails">
        <Still id="EP02-Thumb-A" component={Ep02Thumbnail} width={1280} height={720} defaultProps={{ variant: "A" as const }} />
        <Still id="EP02-Thumb-B" component={Ep02Thumbnail} width={1280} height={720} defaultProps={{ variant: "B" as const }} />
        <Still id="EP02-Thumb-C" component={Ep02Thumbnail} width={1280} height={720} defaultProps={{ variant: "C" as const }} />
      </Folder>
      {/* EP03. 은퇴 후 건강보험료 줄이는 법 (음성: Vrew, 자막 타이밍: public/ep03/narration.srt) */}
      <Composition
        id="EP03-HealthInsurance"
        component={Ep03}
        durationInFrames={EP03_DURATION}
        fps={30}
        width={1920}
        height={1080}
      />
      {/* EP03 쇼츠: 본편 내레이션 중 '연금 때문에 피부양자 탈락' 부분 (세로 9:16) */}
      <Composition
        id="EP03-Shorts"
        component={Shorts03}
        durationInFrames={SHORTS03_DURATION}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{ subtitles: true }}
      />
      {/* EP03 썸네일 후보 3개 (1280×720): npx remotion still EP03-Thumb-A out/ep03-thumb-A.png */}
      <Folder name="EP03-Thumbnails">
        <Still id="EP03-Thumb-A" component={Ep03Thumbnail} width={1280} height={720} defaultProps={{ variant: "A" as const }} />
        <Still id="EP03-Thumb-B" component={Ep03Thumbnail} width={1280} height={720} defaultProps={{ variant: "B" as const }} />
        <Still id="EP03-Thumb-C" component={Ep03Thumbnail} width={1280} height={720} defaultProps={{ variant: "C" as const }} />
      </Folder>
      <Folder name="Elements">
        <Composition
          id="Logo"
          component={Logo}
          durationInFrames={150}
          fps={30}
          width={1920}
          height={1080}
          defaultProps={{
            logoColor1: "#91EAE4",
            logoColor2: "#86A8E7",
          }}
        />
        <Composition
          id="Title"
          component={Title}
          durationInFrames={115}
          fps={30}
          width={1920}
          height={1080}
          defaultProps={{
            titleText: "Welcome to Remotion",
            titleColor: "#000000",
          }}
        />
      </Folder>
      <Composition
        // You can take the "id" to render a video:
        // bunx remotion render HelloWorld
        id="HelloWorld"
        component={HelloWorld}
        durationInFrames={150}
        fps={30}
        width={1920}
        height={1080}
        // You can override these props for each render:
        // https://www.remotion.dev/docs/parametrized-rendering
        defaultProps={{
          titleText: "Welcome to Remotion",
          titleColor: "#000000",
        }}
      />

    </>
  );
};
