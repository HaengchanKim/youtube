# 프로젝트 메모

- 50~70대 시청자를 위한 유튜브 채널 영상 프로젝트입니다. 사용자와는 한국어로 대화합니다.
- 에피소드별 대본·업로드 정보는 `episodes/<에피소드>/`에 둡니다.
- 메인 영상 썸네일은 `episodes/THUMBNAIL_STYLE.md`의 스타일(따뜻한 거실, 웃는 시니어 부부, 왼쪽 큰 노랑·흰 글씨, 골드 테두리)을 따릅니다.
- 메인 영상을 만들 때는 **쇼츠 영상과 쇼츠 썸네일도 함께** 만듭니다.
  - 쇼츠: 1080×1920, 약 1분. 본편 내레이션에서 핵심 한 주제의 자막 구간만 골라 이어 붙이고, `src/shorts/`의 공통 틀(`ShortsLayout`, `makeShortsTiming`)을 씁니다. 예: `src/shorts02/`, Remotion id `EP0N-Shorts`.
  - 쇼츠 썸네일: 쇼츠 영상에서 내용을 가장 잘 보여 주는 장면의 프레임을 뽑아 만듭니다(자막만 빼고). 예: `npx remotion still EP02-Shorts out/ep02-shorts-thumb.png --frame=900 --props='{"subtitles":false}'` → `episodes/<에피소드>/shorts-thumbnail.jpg`.
  - 업로드 정보는 `episodes/<에피소드>/shorts-upload.md`에 둡니다.
