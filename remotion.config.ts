// See all configuration options: https://remotion.dev/docs/config
// Each option also is available as a CLI flag: https://remotion.dev/docs/cli

// Note: When using the Node.JS APIs, the config file doesn't apply. Instead, pass options directly to the APIs

import { Config } from "@remotion/cli/config";
import fs from "node:fs";

Config.setRspack(true);
Config.setVideoImageFormat("jpeg");
Config.setOverwriteOutput(true);

// 렌더링용 브라우저 지정.
// 1) REMOTION_BROWSER_EXECUTABLE 환경변수가 있으면 그 경로를 사용
// 2) 없으면 클라우드 세션에 미리 설치된 Chromium 헤드리스 셸을 사용
//    (클라우드 세션에서는 Remotion의 브라우저 자동 다운로드가 막혀 있음)
// 3) 둘 다 없으면(예: 내 PC) Remotion이 브라우저를 자동으로 내려받음
const preinstalledHeadlessShell = "/opt/pw-browsers/chromium_headless_shell";
const browserExecutable =
  process.env.REMOTION_BROWSER_EXECUTABLE ??
  (fs.existsSync(preinstalledHeadlessShell) ? preinstalledHeadlessShell : null);

if (browserExecutable) {
  Config.setBrowserExecutable(browserExecutable);
}
