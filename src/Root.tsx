import { Composition, Folder } from "remotion";
import { Ep01, EP01_DURATION } from "./ep01/Ep01";
import { HelloWorld } from "./HelloWorld";
import { Shorts01, SHORTS01_DURATION } from "./shorts01/Shorts01";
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
      />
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
