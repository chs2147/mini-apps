/* Shared app registry for index.html and category.html.
   `released`/`updated` are ISO timestamps used purely for sort order —
   ties within the same commit are broken with a stable synthetic offset.
   `devices` lists which layouts the app has been verified to support:
   'desktop' and/or 'mobile'. Only include 'mobile' once the app has
   actually been checked at a narrow (~375px) viewport with no overflow
   and usable touch controls. */
const APPS = [
  { id: 'mbti', title: 'MBTI 테스트', desc: '나는 어떤 유형일까? 16가지 성격 유형 중 당신의 유형을 찾아보세요.', icon: '🧠', color: 'purple', href: 'apps/mbti/index.html', category: 'lifestyle', released: '2026-06-30T23:04:50', devices: ['desktop', 'mobile'] },
  { id: 'tetris', title: '기괴한 테트리스', desc: '뭔가 잘못된 테트리스. 블록이 제멋대로 굴고 중력도 믿을 수 없어요.', icon: '🎮', color: 'blue', href: 'apps/tetris/index.html', category: 'games', released: '2026-06-30T23:04:51', updated: '2026-07-05T22:05:03', devices: ['desktop', 'mobile'] },
  { id: 'pomodoro', title: '포모도로 타이머', desc: '집중과 휴식의 리듬. 25분 집중, 5분 휴식으로 생산성을 높이세요.', icon: '🍅', color: 'mint', href: 'apps/pomodoro/index.html', category: 'lifestyle', released: '2026-06-30T23:04:52', devices: ['desktop', 'mobile'] },
  { id: 'card-crawl', title: '던전 카드 크롤', desc: '체력을 지키며 던전을 끝까지 클리어하는 1인용 카드 게임.', icon: '🗡️', color: 'gold', href: 'apps/card-crawl/index.html', category: 'games', released: '2026-07-01T21:23:25', updated: '2026-07-01T23:02:02', devices: ['desktop', 'mobile'] },
  { id: 'neon-sign', title: '네온사인 메이커', desc: '문구를 입력하면 실시간으로 빛나는 네온사인으로 변환해드려요.', icon: '💡', color: 'pink', href: 'apps/neon-sign/index.html', category: 'tools', released: '2026-07-02T20:52:48', devices: ['desktop', 'mobile'] },
  { id: 'qr-generator', title: 'QR코드 생성기', desc: '텍스트나 URL을 입력하면 즉시 QR코드를 만들어 다운로드할 수 있어요.', icon: '🔳', color: 'cyan', href: 'apps/qr-generator/index.html', category: 'tools', released: '2026-07-02T20:52:49', devices: ['desktop', 'mobile'] },
  { id: '2048', title: '2048', desc: '같은 숫자 타일을 합쳐 2048을 만드는 클래식 퍼즐 게임.', icon: '🔢', color: 'orange', href: 'apps/2048/index.html', category: 'games', released: '2026-07-02T20:52:50', devices: ['desktop', 'mobile'] },
  { id: 'dice-chronicle', title: '주사위 연대기', desc: '왕실 서기관이 되어 주사위를 기록하는 중세풍 1인용 Roll & Write 게임.', icon: '🎲', color: 'amber', href: 'apps/dice-chronicle/index.html', category: 'games', released: '2026-07-02T20:52:51', devices: ['desktop', 'mobile'] },
  { id: 'slide-puzzle', title: '슬라이딩 넘버 퍼즐', desc: '숫자를 순서대로 정렬하는 클래식 퍼즐. 3×3부터 8×8까지 크기 선택 가능.', icon: '🧩', color: 'rose', href: 'apps/slide-puzzle/index.html', category: 'games', released: '2026-07-04T00:51:24', devices: ['desktop', 'mobile'] },
  { id: 'perfect-timing', title: '정각 맞추기', desc: '8시 59분 50초부터 흘러가는 시계를 보며 정확히 9시 정각에 클릭하는 타이밍 게임.', icon: '⏰', color: 'indigo', href: 'apps/perfect-timing/index.html', category: 'games', released: '2026-07-05T17:51:15', devices: ['desktop', 'mobile'] },
  { id: 'ladder-game', title: '사다리 타기', desc: '인원수와 이름을 설정하고 결과를 배정하는 사다리 타기. 1/3/5배속 애니메이션 지원.', icon: '🪜', color: 'teal', href: 'apps/ladder-game/index.html', category: 'tools', released: '2026-07-05T21:09:44', devices: ['desktop', 'mobile'] },

  /* ── Exclusive: 외부 링크로 제공되는 앱. 새 탭으로 열리며(external:true),
     devices는 명시적으로 확인된 것만 적는다 — 비워두면 뱃지 없음. ── */
  { id: 'pdf-file-splitter', title: 'PDF 파일 분할기', desc: 'PDF 파일을 원하는 페이지 단위로 손쉽게 분할할 수 있는 도구.', icon: '📄', color: 'cyan', href: 'https://pdf-file-splitter.vercel.app', category: 'exclusive', external: true, released: '2026-07-07T22:43:40', devices: ['desktop', 'mobile'] },
  { id: 'image-splitter', title: '이미지 분할기', desc: '이미지를 여러 조각으로 분할해주는 도구.', icon: '🖼️', color: 'rose', href: 'https://chs2147.github.io/image-splitter/', category: 'exclusive', external: true, released: '2026-07-07T22:43:41', devices: ['desktop'] },
  { id: 'markdown-maker', title: '마크다운 메이커', desc: 'PPTX, DOCX, XLSX, PDF, URL 콘텐츠를 마크다운으로 변환해주는 도구.', icon: '📝', color: 'mint', href: 'https://markdown-maker-production.up.railway.app', category: 'exclusive', external: true, released: '2026-07-08T10:00:00', devices: ['desktop', 'mobile'] },
  { id: 'kospi-predictor', title: 'KOSPI 예측기', desc: 'KOSPI, KOSDAQ 현황을 시각화로 제공하는 서비스.', icon: '📈', color: 'blue', href: 'https://kospi-predictor.onrender.com', category: 'exclusive', external: true, author: 'TJ.Choi', released: '2026-07-08T11:00:00', devices: ['desktop', 'mobile'] },
  { id: 'capture-docs', title: 'PDF 페이지 캡처기', desc: 'PDF 파일에서 원하는 페이지를 이미지로 캡처해 ZIP으로 다운로드할 수 있는 도구.', icon: '📸', color: 'amber', href: 'https://capture-docs-production.up.railway.app/', category: 'exclusive', external: true, released: '2026-07-12T09:00:00', devices: ['desktop', 'mobile'] },
  { id: 'typhoon-lens', title: 'Typhoon Lens', desc: 'JTWC 공식 태풍 진로와 GFS 16일·ICON 7.5일 바람·강수·위성 예보를 한눈에 보는 날씨 지도.', icon: '🌀', color: 'cyan', href: 'https://chs2147.github.io/zoom-earth/', category: 'exclusive', external: true, released: '2026-12-28T14:50:00', devices: ['desktop', 'mobile'] },
  { id: 'marble-circuits', title: 'Marble Circuits', desc: '6개 팀의 구슬이 9개 3D 물리 서킷에서 펼치는 실시간 마블 레이싱 챔피언십.', icon: '🏁', color: 'mint', href: 'https://marble-circuits-championship.vercel.app/', category: 'exclusive', external: true, released: '2026-12-28T14:50:01', devices: ['desktop', 'mobile'] },
  { id: 'carombo-arena', title: 'CAROMBO ARENA', desc: '당겨서 놓으면 판 밖으로! AI 연습·친구 방 코드·랭크전·레이드까지 즐기는 실시간 알까기 대전 게임.', icon: '🎯', color: 'orange', href: 'https://carombo-arena.vercel.app/', category: 'exclusive', external: true, released: '2026-12-28T16:25:00', devices: ['desktop', 'mobile'], features: ['online'] },
];

const CATEGORY_META = {
  exclusive: { label: 'Exclusive', icon: '⭐' },
  games:     { label: '게임', icon: '🎮' },
  tools:     { label: '도구 & 크리에이티브', icon: '🛠️' },
  lifestyle: { label: '라이프스타일', icon: '🧘' },
};

const CATEGORY_ORDER = ['exclusive', 'games', 'tools', 'lifestyle'];

const DEVICE_META = {
  desktop: { label: '데스크탑', icon: '🖥️' },
  mobile:  { label: '모바일', icon: '📱' },
};

/* Feature badges are distinct from device badges — they describe a
   capability of the app itself (e.g. online multiplayer), not which
   screen sizes it renders on. Rendered in a different accent color
   so the two badge types are never confused at a glance. */
const FEATURE_META = {
  online: { label: '온라인 대전', icon: '🌐' },
};

/* Unified minimal SVG line icons for section headers (Featured/Updated/
   category titles). Keeps a single cohesive stroke style matching the
   obsidian/sand/mint palette instead of rainbow initial letters. */
const SECTION_ICONS = {
  featured: {
    tone: 'sand',
    svg: '<path d="M12 3l2.1 6.4L20.5 11.5l-6.4 2.1L12 20l-2.1-6.4L3.5 11.5l6.4-2.1z"/>',
  },
  updated: {
    tone: 'sky',
    svg: '<path d="M20 12a8 8 0 1 1-2.35-5.65"/><path d="M20 4.5V9h-4.5"/>',
  },
  exclusive: {
    tone: 'sand',
    svg: '<path d="M12 3.5l7.5 6-7.5 11-7.5-11 7.5-6z"/><path d="M4.5 9.5h15"/>',
  },
  games: {
    tone: 'mint',
    svg: '<rect x="3" y="7" width="18" height="10" rx="4.5"/><path d="M8 10v4M6 12h4"/><circle cx="15.2" cy="11.1" r="0.85" fill="currentColor" stroke="none"/><circle cx="17.6" cy="13.1" r="0.85" fill="currentColor" stroke="none"/>',
  },
  tools: {
    tone: 'mint',
    svg: '<path d="M4 7h16M4 12h16M4 17h16"/><circle cx="9" cy="7" r="2" fill="#0B0C0F"/><circle cx="15.5" cy="12" r="2" fill="#0B0C0F"/><circle cx="10.5" cy="17" r="2" fill="#0B0C0F"/>',
  },
  lifestyle: {
    tone: 'ivory',
    svg: '<circle cx="12" cy="12" r="4"/><path d="M12 3.5v2M12 18.5v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M3.5 12h2M18.5 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
  },
};

function monogramHtml(key) {
  const item = SECTION_ICONS[key];
  if (!item) return '';
  return `<span class="section-monogram tone-${item.tone}" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round">${item.svg}</svg></span>`;
}

function deviceBadgesHtml(app) {
  const devices = app.devices || [];
  return devices.map(d => {
    const meta = DEVICE_META[d];
    if (!meta) return '';
    return `<span class="device-badge" title="${meta.label} 지원">${meta.icon} ${meta.label}</span>`;
  }).join('');
}

function featureBadgesHtml(app) {
  const features = app.features || [];
  return features.map(f => {
    const meta = FEATURE_META[f];
    if (!meta) return '';
    return `<span class="feature-badge" title="${meta.label}">${meta.icon} ${meta.label}</span>`;
  }).join('');
}

function cardLinkAttrs(app) {
  return app.external ? 'target="_blank" rel="noopener noreferrer"' : '';
}

/* Exclusive apps built by someone other than the site owner get a visible
   "Made by <author>" badge so authorship is never ambiguous. */
function authorBadgeHtml(app) {
  if (!app.author) return '';
  return `<div class="author-badge">👤 Made by ${app.author}</div>`;
}
