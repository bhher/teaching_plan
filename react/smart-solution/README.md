# SMART SOLUTION — 기업 홈페이지

가상의 IT 회사 **주식회사 스마트솔루션**의 기업 소개 홈페이지입니다.
React + Vite + React Router + Bootstrap 5 + Bootstrap Icons 로 만들었고, 백엔드와 로그인은 없습니다.

## 실행

```bash
cd react/smart-solution
npm install
npm run dev        # http://localhost:5173
npm run build      # 배포용 빌드 (오류가 없는지 확인)
```

※ Bootstrap, Bootstrap Icons, 폰트는 CDN 으로 불러오므로 인터넷 연결이 필요합니다.

## 페이지

| 주소 | 페이지 | 주요 내용 |
|---|---|---|
| `/` | Home | Hero, 핵심 정보 카드, 실적(숫자 카운트), 사업 분야, 서비스, 최신 소식, 문의 영역 |
| `/about` | About | 회사 소개, 비전·미션, 핵심 가치 4개, 연혁 타임라인, 조직 구성 |
| `/business` | Business | 사업 분야 4개 (이미지, 설명, 주요 기술, 자세히 보기) |
| `/service` | Service | 서비스 5개 카드 (이미지, 제목, 설명, 문의하기) |
| `/portfolio` | Portfolio | 프로젝트 6개, 카테고리 필터, 상세 보기 모달 |
| `/contact` | Contact | 문의 폼(유효성 검사), 접수 완료 화면, 연락처 안내 |

## 폴더 구조

```
smart-solution/
├─ index.html                 Bootstrap / Icons / 폰트 CDN
└─ src/
   ├─ main.jsx                시작점 (BrowserRouter 적용)
   ├─ App.jsx                 Header + Routes + Footer
   ├─ index.css               네이비/블루 테마, 반응형
   ├─ data/
   │  ├─ company.js           메뉴, 회사 정보, 실적, 가치, 연혁, 조직
   │  └─ content.js           사업분야, 서비스, 소식, 포트폴리오, 문의 유형
   ├─ hooks/usePageTitle.js   페이지별 탭 제목
   ├─ components/
   │  ├─ Header.jsx           로고, 메뉴, 스크롤 고정, 햄버거 메뉴, 활성 메뉴
   │  ├─ Footer.jsx
   │  ├─ ScrollToTop.jsx      페이지 이동 시 맨 위로
   │  ├─ PageHero.jsx         하위 페이지 제목 배너
   │  ├─ SectionTitle.jsx     섹션 제목
   │  ├─ CoverImage.jsx       대표 이미지 (사진 또는 그라데이션+아이콘)
   │  ├─ CountUp.jsx          숫자 올라가는 효과
   │  └─ ProjectModal.jsx     포트폴리오 상세 모달
   └─ pages/ Home, About, Business, Service, Portfolio, Contact, NotFound
```

## 내용 바꾸는 방법

- **회사 정보, 메뉴, 연혁, 실적**: `src/data/company.js`
- **사업분야, 서비스, 소식, 포트폴리오, 문의 유형**: `src/data/content.js`
- **색상**: `src/index.css` 맨 위 `:root` 의 `--navy`, `--blue` 값
- **실제 사진 사용**: 각 항목에 `image: '사진 주소'` 를 추가하면 그라데이션 이미지 대신 사진이 나옵니다.
  (예: `PROJECTS` 의 항목, `CoverImage` 의 `image` 속성)

## 구현 포인트

- **활성 메뉴**: `NavLink` 가 현재 주소와 같은 메뉴에 자동으로 `active` 를 붙입니다. 홈(`/`)은 `end` 로 정확히 일치할 때만 활성화합니다.
- **상단 고정**: CSS `position: sticky`, 스크롤하면 그림자가 생깁니다.
- **햄버거 메뉴**: 992px 미만에서 `open` 상태(state)로 메뉴를 펼치고 접으며, 페이지를 이동하면 자동으로 접힙니다.
- **포트폴리오 필터**: 선택한 카테고리를 주소(`?category=모바일`)에 저장합니다. 사업분야 페이지의 [자세히 보기]에서 해당 카테고리로 바로 열립니다.
- **문의 유형 미리 선택**: 서비스 페이지의 [이 서비스 문의하기]는 `/contact?type=홈페이지 제작` 으로 이동합니다.
- **문의 폼**: 회사명·이름·이메일 형식·연락처 형식(자동 하이픈)·유형·제목·내용 10자 이상·개인정보 동의를 검사합니다. 접수하면 접수번호가 나오며 내용은 `localStorage` 에 저장됩니다. (데모용)

## 문의 유형

요청 내용이 일부 잘려서 "홈페이지 제작", "시스템 개발" 이후는 서비스 페이지 항목에 맞춰 추가했습니다.
홈페이지 제작 / 시스템 개발 / 쇼핑몰 구축 / 클라우드 구축 / AI 서비스 개발 / 기타 문의 → `src/data/content.js` 의 `INQUIRY_TYPES` 에서 수정할 수 있습니다.
