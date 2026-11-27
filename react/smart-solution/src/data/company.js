// ============================================================
// 역할: 회사 기본 정보 (메뉴, 연락처, 실적, 가치, 연혁, 조직)
// - 화면 코드에는 글자를 직접 쓰지 않고 이 파일에서 가져다 씁니다.
//   → 회사 정보가 바뀌면 이 파일만 고치면 됩니다.
// ============================================================

// 상단 메뉴 (path 는 App.jsx 의 Route 주소와 같아야 합니다)
export const MENUS = [
  { path: '/', label: '홈' },
  { path: '/about', label: '회사소개' },
  { path: '/business', label: '사업분야' },
  { path: '/service', label: '주요서비스' },
  { path: '/portfolio', label: '포트폴리오' },
  { path: '/contact', label: '고객문의' },
];

// 회사 연락처 (가상의 정보입니다)
export const COMPANY = {
  name: '주식회사 스마트솔루션',
  englishName: 'Smart Solution Co., Ltd.',
  ceo: '김민준',
  founded: '2015년 3월',
  address: '서울특별시 강남구 테헤란로 123 스마트타워 10층',
  phone: '02-1234-5678',
  fax: '02-1234-5679',
  email: 'contact@smartsolution.example',
  hours: '평일 09:00 ~ 18:00 (점심 12:00 ~ 13:00, 주말·공휴일 휴무)',
  businessNumber: '123-45-67890',
};

// 회사 핵심 정보 카드 (메인 화면)
export const CORE_ITEMS = [
  { icon: 'cpu', title: 'IT 시스템 개발', desc: '업무 환경에 꼭 맞는 안정적인 맞춤형 시스템을 설계하고 개발합니다.' },
  { icon: 'window-desktop', title: '웹사이트 구축', desc: '디자인부터 개발, 운영까지 책임지는 반응형 웹사이트를 만듭니다.' },
  { icon: 'cloud-check', title: '클라우드 서비스', desc: '빠르고 안전한 클라우드 인프라를 구축하고 안정적으로 운영합니다.' },
  { icon: 'robot', title: 'AI 솔루션', desc: '데이터 분석과 인공지능으로 업무 효율과 의사결정을 높여 드립니다.' },
];

// 회사 실적 (end: 숫자, suffix: 숫자 뒤에 붙는 글자)
export const STATS = [
  { end: 120, suffix: '+', label: '프로젝트 수행', icon: 'kanban' },
  { end: 85, suffix: '+', label: '고객사', icon: 'buildings' },
  { end: 10, suffix: '년+', label: '개발 경력', icon: 'award' },
  { end: 98, suffix: '%', label: '고객 만족도', icon: 'emoji-smile' },
];

// 비전 / 미션
export const VISION = '기술 혁신을 통해 더 나은 디지털 미래를 만들어 갑니다.';
export const MISSION =
  '고객의 비즈니스 문제를 깊이 이해하고, 신뢰할 수 있는 기술과 서비스로 지속 가능한 성장을 함께 만듭니다.';

// 핵심 가치
export const VALUES = [
  { icon: 'lightbulb', en: 'Innovation', ko: '혁신', desc: '새로운 기술과 아이디어로 더 나은 방법을 끊임없이 찾습니다.' },
  { icon: 'shield-check', en: 'Trust', ko: '신뢰', desc: '약속을 지키고 투명하게 소통하며 고객과 오래 함께합니다.' },
  { icon: 'rocket-takeoff', en: 'Challenge', ko: '도전', desc: '어려운 과제도 두려워하지 않고 해결책을 만들어 냅니다.' },
  { icon: 'people', en: 'Customer', ko: '고객 중심', desc: '모든 의사결정의 기준을 고객의 성공에 둡니다.' },
];

// 회사 연혁 (최신순으로 보여 주기 위해 아래에서 reverse 하지 않고 이 순서 그대로 출력)
export const HISTORY = [
  { year: '2026', items: ['AI 업무 자동화 플랫폼 정식 출시', '누적 프로젝트 120건 달성'] },
  { year: '2024', items: ['클라우드 전문 기업 인증 획득', '인공지능연구소 설립'] },
  { year: '2022', items: ['모바일 사업부 신설', '고객사 50곳 돌파'] },
  { year: '2020', items: ['본사 이전 (서울 강남구 스마트타워)', '시스템 통합(SI) 사업 본격 확대'] },
  { year: '2018', items: ['기업부설연구소 설립', '기업 홈페이지·쇼핑몰 구축 100건 달성'] },
  { year: '2015', items: ['주식회사 스마트솔루션 설립'] },
];

// 조직 구성 (대표이사 아래 부서와 팀)
export const ORGANIZATION = {
  top: '대표이사',
  departments: [
    { name: '개발본부', teams: ['웹개발팀', '모바일개발팀', '시스템개발팀'] },
    { name: '인프라본부', teams: ['클라우드팀', '서버·보안팀'] },
    { name: '인공지능연구소', teams: ['데이터분석팀', 'AI 모델팀'] },
    { name: '사업운영본부', teams: ['영업·마케팅팀', '경영지원팀'] },
  ],
};
