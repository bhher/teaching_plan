// ============================================================
// 역할: 사업분야, 서비스, 소식, 포트폴리오, 문의 유형 데이터
//
// 이미지에 대해
//  - 각 항목의 icon / tone 으로 "그라데이션 + 아이콘" 이미지를 만들어 보여 줍니다. (인터넷 없이도 표시됨)
//  - 실제 사진을 쓰고 싶으면 항목에 image: '사진 주소' 를 추가하세요.
//    (CoverImage 컴포넌트가 image 가 있으면 사진을, 없으면 그라데이션 이미지를 보여 줍니다.)
// ============================================================

// ----- 메인 화면 "주요 사업 분야" 카드 -----
export const HOME_BUSINESSES = [
  { icon: 'phone', tone: 0, title: '웹 및 모바일 개발', desc: '반응형 웹과 iOS·Android 앱을 한 번에 기획·개발합니다.' },
  { icon: 'diagram-3', tone: 1, title: '시스템 통합(SI)', desc: '흩어진 업무 시스템을 연결해 하나의 흐름으로 통합합니다.' },
  { icon: 'hdd-network', tone: 2, title: '클라우드 및 서버 구축', desc: '확장 가능하고 안전한 클라우드·서버 환경을 설계합니다.' },
  { icon: 'graph-up-arrow', tone: 3, title: 'AI 및 데이터 분석', desc: '데이터를 모아 분석하고 예측 모델로 활용합니다.' },
];

// ----- 사업분야 페이지 (category : 포트폴리오 카테고리와 연결) -----
export const BUSINESSES = [
  {
    id: 'web-system',
    icon: 'window-stack',
    tone: 0,
    title: '웹사이트 및 시스템 개발',
    category: '웹 개발',
    desc: '기업 홈페이지, 쇼핑몰, 업무 관리 시스템까지 비즈니스에 필요한 웹 서비스를 기획부터 운영까지 책임집니다. 사용자 경험을 최우선으로 설계하고, 유지보수가 쉬운 구조로 개발합니다.',
    points: ['요구사항 분석과 화면 설계', '반응형 웹 · 웹 표준 · 접근성', '관리자 페이지와 통계 기능', '구축 후 운영·유지보수'],
    techs: ['React', 'Spring Boot', 'Node.js', 'MySQL', 'TypeScript'],
  },
  {
    id: 'mobile-app',
    icon: 'phone-vibrate',
    tone: 1,
    title: '모바일 애플리케이션 개발',
    category: '모바일',
    desc: 'iOS와 Android를 모두 지원하는 모바일 앱을 개발합니다. 예약, 주문, 알림 등 모바일에 최적화된 기능을 빠르고 안정적으로 구현합니다.',
    points: ['iOS · Android 동시 개발', '푸시 알림과 위치 기반 서비스', '결제 · 간편 로그인 연동', '앱 스토어 등록 대행'],
    techs: ['React Native', 'Flutter', 'Kotlin', 'Swift', 'Firebase'],
  },
  {
    id: 'cloud-infra',
    icon: 'cloud-arrow-up',
    tone: 2,
    title: '클라우드 인프라 구축',
    category: '시스템 구축',
    desc: '서비스 규모에 맞는 클라우드 환경을 설계하고 구축합니다. 자동 확장, 백업, 보안 설정까지 갖춘 안정적인 인프라로 24시간 서비스를 지원합니다.',
    points: ['AWS · Azure 인프라 설계', '무중단 배포(CI/CD) 구성', '모니터링과 장애 대응', '보안 점검과 백업 체계'],
    techs: ['AWS', 'Azure', 'Docker', 'Kubernetes', 'Linux'],
  },
  {
    id: 'ai-data',
    icon: 'cpu',
    tone: 3,
    title: 'AI 및 데이터 솔루션',
    category: 'AI 서비스',
    desc: '업무 데이터를 분석하고 인공지능으로 반복 업무를 자동화합니다. 문서 분류, 수요 예측, 챗봇 등 현업에서 바로 쓰는 AI 서비스를 개발합니다.',
    points: ['데이터 수집 · 정제 · 시각화', '문서 · 이미지 인식 모델', '업무 자동화 · 챗봇 개발', '모델 운영과 성능 개선'],
    techs: ['Python', 'TensorFlow', 'PyTorch', 'Pandas', 'LLM API'],
  },
];

// ----- 서비스 (type : 문의 페이지의 문의 유형과 같은 글자) -----
export const SERVICES = [
  {
    icon: 'window',
    tone: 0,
    title: '기업 홈페이지 제작',
    type: '홈페이지 제작',
    desc: '회사의 첫인상을 결정하는 홈페이지를 브랜드에 맞게 디자인하고 반응형으로 제작합니다.',
    features: ['브랜드 맞춤 디자인', '모바일 · 태블릿 최적화', '검색 노출(SEO) 기본 설정'],
  },
  {
    icon: 'cart4',
    tone: 1,
    title: '쇼핑몰 구축',
    type: '쇼핑몰 구축',
    desc: '상품 관리, 주문, 결제, 배송까지 한 번에 운영할 수 있는 온라인 쇼핑몰을 구축합니다.',
    features: ['간편 결제 · 카드 결제 연동', '상품 · 재고 · 주문 관리', '회원 · 쿠폰 · 적립금'],
  },
  {
    icon: 'clipboard-data',
    tone: 2,
    title: 'ERP 및 업무 시스템 개발',
    type: '시스템 개발',
    desc: '회사의 업무 방식에 맞춘 ERP, 그룹웨어, 관리 시스템을 개발해 업무 효율을 높입니다.',
    features: ['업무 프로세스 분석', '권한 · 결재 · 통계 기능', '기존 시스템 연동'],
  },
  {
    icon: 'cloud-haze2',
    tone: 3,
    title: '클라우드 서버 구축',
    type: '클라우드 구축',
    desc: '온프레미스 서버를 클라우드로 이전하거나 새로운 클라우드 환경을 안전하게 구축합니다.',
    features: ['서버 이전 · 마이그레이션', '자동 백업 · 장애 복구', '24시간 모니터링'],
  },
  {
    icon: 'robot',
    tone: 4,
    title: 'AI 서비스 개발',
    type: 'AI 서비스 개발',
    desc: '업무 자동화, 데이터 예측, 챗봇 등 비즈니스에 바로 적용 가능한 AI 서비스를 개발합니다.',
    features: ['업무 자동화 · RPA', '데이터 분석 · 예측 모델', '고객 응대 챗봇'],
  },
];

// ----- 최신 소식 -----
export const NEWS = [
  { id: 1, tag: '공지', date: '2026.11.20', title: '2026년 연말 휴무 및 고객 지원 일정 안내' },
  { id: 2, tag: '뉴스', date: '2026.11.12', title: '스마트솔루션, AI 기반 업무 자동화 플랫폼 정식 출시' },
  { id: 3, tag: '수상', date: '2026.10.28', title: '2026 대한민국 디지털 혁신 대상 우수기업상 수상' },
  { id: 4, tag: '뉴스', date: '2026.10.05', title: '공공기관 통합 업무 시스템 구축 사업 수주' },
  { id: 5, tag: '공지', date: '2026.09.15', title: '신규 클라우드 운영 서비스 요금제 개편 안내' },
];

// ----- 포트폴리오 -----
export const PORTFOLIO_CATEGORIES = ['전체', '웹 개발', '모바일', '시스템 구축', 'AI 서비스'];

export const PROJECTS = [
  {
    id: 1,
    category: '웹 개발',
    icon: 'building',
    tone: 0,
    title: '기업 홈페이지 구축',
    summary: '제조 기업의 브랜드 홈페이지를 반응형으로 새롭게 구축했습니다.',
    description:
      '노후된 홈페이지를 전면 개편한 프로젝트입니다. 제품 소개, 채용, 문의 기능을 정리하고 모바일 접속 비율이 높은 사용자 환경에 맞춰 반응형으로 제작했습니다.',
    client: '(주)한울제조',
    period: '2026.03 ~ 2026.05 (3개월)',
    techs: ['React', 'Bootstrap', 'Node.js'],
    results: ['모바일 이탈률 35% 감소', '온라인 문의 건수 2배 증가', '페이지 로딩 속도 50% 개선'],
  },
  {
    id: 2,
    category: '웹 개발',
    icon: 'bag-check',
    tone: 1,
    title: '온라인 쇼핑몰 개발',
    summary: '패션 브랜드를 위한 상품·주문·결제 통합 쇼핑몰입니다.',
    description:
      '상품 등록부터 주문, 결제, 배송 추적까지 한 곳에서 관리하는 쇼핑몰입니다. 쿠폰과 적립금, 회원 등급 기능으로 재구매율을 높였습니다.',
    client: '모던스타일',
    period: '2025.09 ~ 2026.01 (5개월)',
    techs: ['Spring Boot', 'MySQL', 'Thymeleaf', 'AWS'],
    results: ['오픈 3개월 만에 월 매출 2배 성장', '간편 결제 도입으로 결제 완료율 향상', '관리자 주문 처리 시간 40% 단축'],
  },
  {
    id: 3,
    category: '시스템 구축',
    icon: 'mortarboard',
    tone: 2,
    title: '학원 관리 시스템',
    summary: '수강생·출결·수납을 한 번에 관리하는 학원 전용 시스템입니다.',
    description:
      '엑셀로 관리하던 수강생 정보, 출결, 수납 내역을 하나의 시스템으로 통합했습니다. 학부모에게 출결 알림을 자동으로 발송합니다.',
    client: '비전아카데미',
    period: '2025.05 ~ 2025.08 (4개월)',
    techs: ['Spring Boot', 'JPA', 'MySQL', 'Bootstrap'],
    results: ['행정 업무 시간 60% 절감', '학부모 알림 자동화', '수납 누락 0건 달성'],
  },
  {
    id: 4,
    category: '시스템 구축',
    icon: 'briefcase',
    tone: 3,
    title: '사내 업무 관리 시스템',
    summary: '결재·일정·문서를 통합한 사내 업무 포털입니다.',
    description:
      '부서마다 따로 쓰던 결재, 일정, 문서 관리를 사내 포털로 통합했습니다. 권한별 화면과 결재 라인을 자유롭게 설정할 수 있습니다.',
    client: '대성물류',
    period: '2025.01 ~ 2025.06 (6개월)',
    techs: ['React', 'Spring Boot', 'PostgreSQL', 'Docker'],
    results: ['결재 처리 기간 3일 → 1일 단축', '문서 검색 시간 대폭 감소', '전 직원 800명 사용 중'],
  },
  {
    id: 5,
    category: '모바일',
    icon: 'calendar-check',
    tone: 4,
    title: '모바일 예약 서비스',
    summary: '미용실·병원 등을 위한 실시간 예약 모바일 앱입니다.',
    description:
      '고객이 앱에서 시간과 담당자를 고르고 바로 예약하는 서비스입니다. 예약 확정·변경 알림을 푸시로 보내 노쇼를 줄였습니다.',
    client: '뷰티플러스',
    period: '2025.10 ~ 2026.02 (5개월)',
    techs: ['React Native', 'Firebase', 'Node.js'],
    results: ['앱 다운로드 5만 건 돌파', '노쇼 비율 30% 감소', '앱 스토어 평점 4.7'],
  },
  {
    id: 6,
    category: 'AI 서비스',
    icon: 'robot',
    tone: 5,
    title: 'AI 기반 업무 자동화 시스템',
    summary: '문서 분류와 데이터 입력을 AI로 자동 처리하는 시스템입니다.',
    description:
      '이메일과 PDF로 들어오는 주문서를 AI가 읽고 분류해 시스템에 자동 입력합니다. 사람이 확인해야 하는 건만 따로 모아 보여 줍니다.',
    client: '글로벌트레이드',
    period: '2026.01 ~ 2026.06 (6개월)',
    techs: ['Python', 'TensorFlow', 'FastAPI', 'AWS'],
    results: ['수기 입력 업무 80% 자동화', '문서 분류 정확도 96%', '월 200시간 업무 시간 절감'],
  },
];

// ----- 문의 유형 (서비스 이름과 맞춰 두었습니다) -----
export const INQUIRY_TYPES = [
  '홈페이지 제작',
  '시스템 개발',
  '쇼핑몰 구축',
  '클라우드 구축',
  'AI 서비스 개발',
  '기타 문의',
];
