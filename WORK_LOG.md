# 작업 내역 (Work Log)

이 문서는 향후 세션에서 컨텍스트 연속성을 위해 지금까지의 작업을 정리한 기록이다. 규칙(convention)은 `CLAUDE.md`에 있고, 이 문서는 "무엇을 왜 만들었는지"의 히스토리에 집중한다.

## 프로젝트 개요

순수 HTML/CSS/JS 미니 앱 모음. 빌드 도구 없음, GitHub Pages(`https://chs2147.github.io/mini-apps/`)로 배포. 저장소: [chs2147/mini-apps](https://github.com/chs2147/mini-apps).

## 타임라인

| 날짜 | 작업 |
|---|---|
| 2026-06-30 | 초기 3개 앱(MBTI, 기괴한 테트리스, 포모도로 타이머) + 애플풍 랜딩 페이지(그라디언트 메시, 3D tilt 카드) 최초 커밋 |
| 2026-07-01 | 던전 카드 크롤(카드-라이크 던전크롤러) 추가 → 이후 같은 날 네오퓨처 사이버펑크 톤으로 카드 디자인 리스타일 (Updated 판정의 첫 사례) |
| 2026-07-02 | 네온사인 메이커, QR코드 생성기(자체 구현 QR 인코더, 외부 API 无), 2048, 주사위 연대기(중세풍 Roll & Write) 4개 앱 동시 추가. README 갱신 규칙을 `CLAUDE.md`로 명문화 |
| 2026-07-04 | 슬라이딩 넘버 퍼즐(3×3~8×8) 추가. 파비콘(`favicon.svg`, `icon-512.png`) + OG 공유 썸네일(`og-image.png`, 헤드리스 Chrome으로 캔버스 렌더링해 생성) 전체 페이지 적용 |
| 2026-07-05 | 정각 맞추기(고정밀 타이밍 게임 + 방해 효과 시스템), 사다리 타기(아미다쿠지 알고리즘) 추가. 이후 랜딩 페이지를 카드 그리드 → **Featured/Updated/카테고리 섹션 슬라이더** 구조로 대규모 개편 |
| 2026-07-07 | 슬라이더 화살표를 오버플로 기반으로 수정(기존엔 데스크탑 폭에서만 강제 표시), 기괴한 테트리스 타이틀 정렬 버그 수정. 앱 카드에 **데스크탑/모바일 지원 뱃지** 추가. 이어서 섹션 제목 아이콘을 이모지 → **모노그램**(글자+그라디언트)으로 교체, Updated와 게임 사이에 **Exclusive 카테고리**(외부 링크 앱 전용, 새 탭으로 열림) 신설하고 첫 외부 앱 2종(PDF 파일 분할기, 이미지 분할기) 추가 |
| 2026-07-08 | Exclusive에 외부 앱 3번째 추가: 마크다운 메이커 (`markdown-maker-production.up.railway.app`), 데스크탑/모바일 모두 지원(사용자 명시). 이어서 4번째로 KOSPI 예측기(`kospi-predictor.onrender.com`) 추가 — 제작자가 본인이 아닌 지인(TJ.Choi)이라 카드에 "Made by TJ.Choi" 뱃지를 눈에 띄게 표시하는 `author`/`authorBadgeHtml()` 패턴 신설 |
| 2026-07-12 | Exclusive에 외부 앱 5번째 추가: PDF 페이지 캡처기(`capture-docs-production.up.railway.app`) — PDF에서 원하는 페이지를 이미지로 캡처해 ZIP 다운로드, 데스크탑/모바일 모두 지원(사용자 명시) |
| 2026-07-14 | 랜딩 페이지 헤더에 외부 무료 카운터 서비스(`api.counterapi.dev`) 기반 누적 방문자 수 뱃지 추가. 백엔드가 없는 정적 사이트라 진짜 누적 카운트를 모든 방문자에게 동일하게 보여주려면 외부 서비스가 불가피함 — `api.countapi.xyz`는 서비스 중단 확인되어 제외, counterapi.dev로 대체. 실패 시 뱃지를 조용히 숨기는 fallback 처리. 이후 카운터가 헤더에서 너무 도드라진다는 피드백으로 풋터로 이동, 풋터 문구도 저작권 표기로 변경 |
| 2026-07-18 | Exclusive에 외부 앱 6번째 추가: 3D 체스(`threedchess-mpjo.onrender.com`) — 제작자가 본인이 아닌 지인(TJ.Choi)이라 "Made by TJ.Choi" 뱃지 표시, devices 미지정으로 기기 뱃지 없음. 이후 사용자가 지원 스펙(데스크탑/모바일/온라인 대전)을 뒤늦게 알려줘 devices를 채우고, "온라인 대전"처럼 기기 지원과 성격이 다른 항목을 위해 `features`/`FEATURE_META`/`featureBadgesHtml()` — device-badge와 다른 시안색 "기능 배지" — 를 신설. 앞으로 신규 앱 추가 시 지원 스펙이 누락되면 추가 전에 먼저 질문하도록 규칙화 |
| 2026-12-28 | **JINI Apps Collection 전면 디자인 개편** (`redesign/jini-apps-collection` 브랜치): 보라색 글래스 초기 디자인을 옵시디언(`#0B0C0F`) + 샴페인 샌드(`#E8C589`) + 민트 틸(`#5EEAD4`) 스튜디오 컨셉(시안 C)으로 개편. 공통 스타일/런타임을 `portal.css`·`portal.js`로 분리하고, 전용 2×2 벤토 타일 엠블럼(헤더·`favicon.svg`) 및 공식 산본지니 `M1` 화이트 모노크롬 크레딧(푸터) 적용. `Space Grotesk` + `SUIT Variable` + `JetBrains Mono` 서체 도입, GPU 가속 CSS+SVG 배경 모션 패턴, 3단 플렉스 Pick 카드 덱, 무한 앱 티커, 실시간 검색(`⌘K`)·카테고리/기기 필터, 슬롯머신 랜덤 앱 런처, 3D 미세 틸트/리플 효과 구현. 기존 섹션 카운트 불일치 및 `category.html` 동적 타이틀/OG 메타데이터 누락도 함께 해결 |
| 2026-12-28 | Exclusive 외부 앱 **3D 체스**(`threedchess-mpjo.onrender.com`) 서비스 종료 확인으로 `apps-data.js` 및 `README.md`에서 카드 내림 (`apps-data.js?v=9` 갱신) |
| 2026-12-28 | Exclusive 외부 앱 2종 추가: **Typhoon Lens**(`chs2147.github.io/zoom-earth/`), **Marble Circuits**(`marble-circuits-championship.vercel.app/`) — 모두 본인 제작(`author` 미표기), 데스크탑·모바일 지원(사용자 명시), Featured/Pick 최신 추천 자동 배치 (`apps-data.js?v=10` 갱신) |
| 2026-12-28 | Exclusive 외부 앱 **CAROMBO ARENA**(`carombo-arena.vercel.app/`) 추가 — 본인 제작(`author` 미표기), 데스크탑·모바일 지원 + `🌐 온라인 대전` 기능 배지 적용 (`apps-data.js?v=11` 갱신) |
| 2026-12-28 | 개편 디자인(JINI Apps Collection)에 맞춰 `icon-512.png`(512×512, 2×2 벤토 타일 엠블럼) 및 `og-image.png`(1200×630, 옵시디언+패턴+주요 앱 프리뷰) 재생성. 전체 페이지(`index.html`, `category.html`, `apps/*/index.html`)에 파비콘·OG 캐시 무효화 쿼리(`?v=2`) 일괄 적용 (메타데이터성 변경이라 앱 `updated` 미갱신) |
| 2026-12-29 | 섹션 제목 앞의 구버전 그라디언트 이니셜 뱃지(`F/U/E/G/T/L`)를 제거하고, 사이트 팔레트(sand/mint/sky/ivory)에 맞춘 통일된 미니멀 SVG 라인 아이콘(`SECTION_ICONS`)으로 전면 교체 (`apps-data.js?v=12`, `portal.css?v=3`) |
| 2026-12-29 | 사용자 피드백 반영: 섹션 제목 앞 아이콘을 완전히 제거하고, 긴 스크롤에서도 카테고리가 묻히지 않도록 **상단 헤어라인 구분선 + 좌측 3px 수직 악센트 바 + 모노스페이스 키커(`CATEGORY 01~04`)** 에디토리얼 헤더와 **하단 플로팅 ScrollSpy 카테고리 빠른 이동 바**(`cat-jump-bar`) 도입 (`SECTION_META`, `apps-data.js?v=13`, `portal.css?v=4`) |

## 현재 앱 목록 (19개, 자체 제작 11 + 외부 링크 8)

`apps-data.js`가 단일 소스(source of truth). 카테고리·출시일·업데이트일·기기지원 여부를 여기서 관리한다.

| id | 제목 | 카테고리 | devices |
|---|---|---|---|
| mbti | MBTI 테스트 | lifestyle | desktop, mobile |
| tetris | 기괴한 테트리스 | games | desktop, mobile *(2026-07-05 업데이트: 타이틀 정렬 수정)* |
| pomodoro | 포모도로 타이머 | lifestyle | desktop, mobile |
| card-crawl | 던전 카드 크롤 | games | desktop, mobile *(2026-07-01 업데이트: 네오퓨처 리스타일)* |
| neon-sign | 네온사인 메이커 | tools | desktop, mobile |
| qr-generator | QR코드 생성기 | tools | desktop, mobile |
| 2048 | 2048 | games | desktop, mobile |
| dice-chronicle | 주사위 연대기 | games | desktop, mobile |
| slide-puzzle | 슬라이딩 넘버 퍼즐 | games | desktop, mobile |
| perfect-timing | 정각 맞추기 | games | desktop, mobile |
| ladder-game | 사다리 타기 | tools | desktop, mobile |
| pdf-file-splitter | PDF 파일 분할기 *(외부 링크)* | exclusive | desktop, mobile |
| image-splitter | 이미지 분할기 *(외부 링크)* | exclusive | desktop |
| markdown-maker | 마크다운 메이커 *(외부 링크)* | exclusive | desktop, mobile |
| kospi-predictor | KOSPI 예측기 *(외부 링크, Made by TJ.Choi)* | exclusive | desktop, mobile |
| capture-docs | PDF 페이지 캡처기 *(외부 링크)* | exclusive | desktop, mobile |
| typhoon-lens | Typhoon Lens *(외부 링크)* | exclusive | desktop, mobile |
| marble-circuits | Marble Circuits *(외부 링크)* | exclusive | desktop, mobile |
| carombo-arena | CAROMBO ARENA *(외부 링크)* | exclusive | desktop, mobile · 🌐 온라인 대전 |

카테고리: ⭐ Exclusive(8, 외부 링크 전용) · 🎮 게임(6) · 🛠️ 도구 & 크리에이티브(3) · 🧘 라이프스타일(2).

## 랜딩 페이지 구조 (현재)

- `portal.css` / `portal.js`: `index.html`과 `category.html`이 공유하는 디자인 시스템, GPU 가속 CSS+SVG 배경 모션 패턴, 헤더(전용 2×2 벤토 타일 엠블럼 + `JINI Apps Collection` + `⌘K` 검색 + 랜덤 런처), 푸터(공식 산본지니 `M1` 화이트 모노크롬 크레딧 + 방문자 수), 카드 렌더링/3D 틸트/클릭 리플 런타임
- `index.html`: 히어로(타이틀 + 통계 + 3단 플렉스 Pick 카드 덱) → 무한 앱 티커 → 카테고리·기기 필터 독 → `#catalog-sections`
  - **Featured**: 출시일 최신순 4개를 비대칭 벤토(1대형 리드 + 3컴팩트 카드)로 노출. Exclusive(외부 링크) 앱도 `released` 기준으로 동일하게 경쟁
  - **Updated**: `apps-data.js`의 `updated` 필드가 있는 앱만 최신순 노출
  - **카테고리 섹션**(Exclusive/게임/도구/라이프스타일): 출시일 오름차순, 헤더에 실제 전체 앱 수 표시 + 최대 6개 노출 + `category.html?cat=<key>` 이동 링크
- `category.html`: `?cat=exclusive|games|tools|lifestyle` 쿼리로 해당 카테고리 전체 목록을 그리드로 표시. 동적 `document.title`, OG/Twitter 메타태그, 상단 카테고리 탭 전환 및 검색/기기 필터 지원
- `apps-data.js`: 두 페이지가 공유하는 앱 메타데이터 단일 소스 + 헬퍼 함수. 캐시 무효화를 위해 `<script src="apps-data.js?v=N">` 버전 쿼리 유지

## 공통 기술 패턴

- 각 앱은 완전히 독립된 단일 `apps/<name>/index.html` (인라인 `<style>`/`<script>`, 외부 의존성 없음 — 폰트는 Google Fonts `@import`만 예외적으로 허용)
- 공통 다크 글래스모피즘 팔레트(`--glass-bg`, `--glass-border`, 앱별 accent 색) + 랜딩과 통일된 그라디언트 메시 배경
- 캔버스/동적 크기가 필요한 앱(테트리스, 던전 카드 크롤, 슬라이딩 퍼즐 등)은 `calcLayout()` 패턴 사용: **실제 DOM 요소의 `offsetHeight`를 측정**해서 헤더/컨트롤 영역을 제외한 가용 공간 기준으로 크기 산출 (뷰포트 % 어림값만으로는 오버플로 버그가 자주 났던 경험 반영)
- 모바일: `pointer: coarse` 미디어쿼리로 터치 컨트롤 노출, 스와이프 제스처 지원
- 새 미니앱 추가 시 랜딩 카드(현재는 `apps-data.js` 항목 추가로 대체), README, `apps-data.js`의 `devices`/`released` 반영까지 같은 커밋에 포함 (`CLAUDE.md` 규칙)

## 검증하며 발견한 특이사항 (재발 방지용 메모)

- **`.page { align-items:center }` 안의 자식 요소가 `width:100%`만으로는 부모 폭에 맞춰지지 않고 콘텐츠 크기로 늘어나는 flexbox 함정**: column-flex 컨테이너에서 `align-items:center`는 교차축(가로) stretch를 없애버리므로, 자식에 `width:100%`뿐 아니라 `min-width:0`까지 명시해야 오버플로 감지가 정확해짐 (슬라이더 화살표 버그의 원인)
- **정적 JS 데이터 파일(`apps-data.js`)의 브라우저 캐시**: 쿼리 버전 없이 `<script src="apps-data.js">`만 쓰면 실사용자가 배포 후에도 구버전을 볼 수 있음 → `?v=N` 버전 쿼리 필수
- **헤드리스 프리뷰 브라우저에서 `scroll-behavior: smooth` 애니메이션이 프레임을 그리지 않는 경우가 있음**: 스크롤 로직 자체(클릭 핸들러 호출, `scrollBy` 실행)는 몽키패치로 검증 가능하지만, 최종 `scrollLeft` 값 확인은 `behavior:'instant'`로 강제하거나 실브라우저에서 확인해야 신뢰 가능
- **PNG 자산이 필요할 때 브라우저 다운로드 트리거는 이 환경에서 비신뢰적**: 파비콘/OG 이미지는 캔버스로 그린 뒤 헤드리스 Chrome(`--headless --screenshot`)으로 직접 렌더링해 파일로 저장하는 방식이 훨씬 안정적이었음
- **QR 인코더는 자체 구현 후 반드시 실제 디코딩으로 검증**: 브라우저 `BarcodeDetector` API로 왕복 디코딩해 한글/이모지(서로게이트 페어) 포함 케이스까지 확인함
