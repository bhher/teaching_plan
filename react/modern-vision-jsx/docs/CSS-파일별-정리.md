# Modern Vision JSX — CSS 통합 정리 (파일별)

이 프로젝트는 **별도 CSS 모듈이 거의 없고**, 스타일의 대부분이 **Tailwind CSS 유틸리티 클래스**입니다.

| 구분 | 위치 |
|------|------|
| Tailwind CDN | `index.html` → `https://cdn.tailwindcss.com` |
| 커스텀 CSS | `index.html` `<style>` (body, `.glass-effect`) |
| 인라인 style | `HeroSlider.jsx` (배경 이미지·scale) |
| className | 각 JSX 파일 |

아이콘은 CSS가 아니라 **lucide-react** 컴포넌트입니다.

---

## 목차

1. [index.html](#1-indexhtml)
2. [App.jsx](#2-appjsx)
3. [Header.jsx](#3-headerjsx)
4. [HeroSlider.jsx](#4-herosliderjsx)
5. [CardSection.jsx](#5-cardsectionjsx)
6. [Footer.jsx](#6-footerjsx)
7. [constants.js (색 클래스)](#7-constantsjs-색-클래스)
8. [자주 쓰는 Tailwind 패턴](#8-자주-쓰는-tailwind-패턴)

---

## 1. index.html

### 로드

```html
<script src="https://cdn.tailwindcss.com"></script>
<link href="https://fonts.googleapis.com/css2?family=Inter:..." rel="stylesheet" />
```

### body 클래스

| 클래스 | 의미 |
|--------|------|
| `bg-slate-50` | 페이지 배경 연한 회색 |
| `text-slate-900` | 기본 글자 어두운 회색 |

### 커스텀 CSS (`<style>`)

```css
body {
  font-family: 'Inter', sans-serif;
  scroll-behavior: smooth; /* 앵커 이동 부드럽게 */
}

.glass-effect {
  background: rgba(255, 255, 255, 0.7);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
}
```

| 이름 | 사용처 | 의미 |
|------|--------|------|
| `.glass-effect` | `Header.jsx` (스크롤 후) | 반투명 + 블러(유리 느낌) |

---

## 2. App.jsx

### 레이아웃 루트

| 클래스 | 의미 |
|--------|------|
| `min-h-screen` | 최소 높이 화면 전체 |
| `flex flex-col` | 세로 플렉스 (Header / main / Footer) |
| `flex-grow` (main) | main이 남는 세로 공간 차지 |

### 브랜드 로고 줄

| 클래스 | 의미 |
|--------|------|
| `bg-white py-12` | 흰 배경, 위아래 패딩 |
| `border-b border-slate-100` | 아래 얇은 테두리 |
| `container mx-auto px-6` | 가운데 컨테이너 + 좌우 패딩 |
| `flex flex-wrap` | 줄바꿈 가능 가로 배치 |
| `justify-center md:justify-between` | 모바일 가운데 / md↑ 양끝 |
| `items-center gap-8` | 세로 가운데, 간격 |
| `grayscale opacity-50` | 흑백 + 반투명 |
| `hover:grayscale-0 hover:opacity-100` | 호버 시 컬러·불투명 |
| `transition-all duration-500` | 0.5초 전환 |
| `text-2xl font-black text-slate-800` | 브랜드명 굵은 글씨 |

### CTA 섹션 (남색 배너)

| 클래스 | 의미 |
|--------|------|
| `py-24 bg-indigo-600` | 큰 패딩 + 남색 배경 |
| `relative overflow-hidden` | 장식 원용 기준점, 넘침 숨김 |
| `absolute ... w-96 h-96` | 큰 원형 장식 |
| `bg-white/10` / `bg-indigo-400/20` | 반투명 색 |
| `rounded-full blur-3xl` | 원 + 강한 블러 |
| `animate-pulse` | 맥박 애니메이션 |
| `-mt-20 -mr-20` / `-mb-20 -ml-20` | 모서리 밖으로 살짝 뺌 |
| `relative z-10 text-center` | 글이 장식 위에, 가운데 |
| `text-4xl md:text-5xl font-bold text-white` | 제목 |
| `text-indigo-100 text-xl` | 본문 연한 남색 |
| `max-w-2xl mx-auto` | 최대 너비 + 가운데 |
| `flex flex-col sm:flex-row gap-4 justify-center` | 버튼 세로→가로 |
| `px-10 py-4 rounded-full font-bold text-lg` | 큰 알약 버튼 |
| `bg-white text-indigo-600` | 흰 버튼 |
| `border-2 border-white/30 text-white` | 테두리만 있는 버튼 |
| `hover:shadow-xl` / `hover:bg-white/10` | 호버 |

---

## 3. Header.jsx

### 헤더 껍데기 (스크롤 분기)

공통:

| 클래스 | 의미 |
|--------|------|
| `fixed top-0 left-0 right-0` | 상단 고정 |
| `z-50` | 최상단 레이어 |
| `transition-all duration-300` | 0.3초 전환 |

| 상태 | 클래스 | 의미 |
|------|--------|------|
| 스크롤 전 | `bg-transparent py-6` | 투명, 두꺼운 패딩 |
| 스크롤 후 | `glass-effect py-3 shadow-md border-b border-white/20` | 유리 배경, 얇아짐, 그림자 |

### 안쪽 줄

| 클래스 | 의미 |
|--------|------|
| `container mx-auto px-6` | 컨테이너 |
| `flex items-center justify-between` | 로고↔메뉴↔아이콘 |

### 로고

| 클래스 | 의미 |
|--------|------|
| `w-10 h-10 bg-indigo-600 rounded-lg` | 남색 사각 로고 |
| `flex items-center justify-center text-white font-bold text-xl` | V 가운데 |
| `text-xl font-bold tracking-tight` | VISION 글자 |
| 스크롤 전 | `text-white shadow-sm` |
| 스크롤 후 | `text-slate-900` |

### PC 메뉴

| 클래스 | 의미 |
|--------|------|
| `hidden md:flex` | md 이상만 표시 |
| `gap-8` | 메뉴 간격 |
| `text-sm font-medium transition-colors` | 링크 |
| 스크롤 전 | `text-white/90 hover:text-white` |
| 스크롤 후 | `text-slate-600 hover:text-indigo-600` |

### 아이콘 버튼

| 클래스 | 의미 |
|--------|------|
| `p-2 rounded-full transition-colors` | 원형 호버 영역 |
| 스크롤 전 | `hover:bg-white/10 text-white` |
| 스크롤 후 | `hover:bg-slate-200 text-slate-700` |
| `md:hidden` | 햄버거는 모바일만 |

### 모바일 패널

| 클래스 | 의미 |
|--------|------|
| `md:hidden absolute top-full left-0 right-0` | 헤더 아래 전체 폭 |
| `bg-white border-t shadow-xl` | 흰 패널 |
| `py-6 px-6 flex flex-col gap-4` | 세로 메뉴 |
| `text-lg font-medium text-slate-800 border-b ... pb-2` | 항목 |
| `bg-indigo-600 text-white py-3 rounded-xl` | 시작하기 버튼 |

---

## 4. HeroSlider.jsx

### 섹션

| 클래스 | 의미 |
|--------|------|
| `relative h-screen w-full` | 화면 높이 전체 슬라이더 |
| `overflow-hidden bg-slate-900` | 넘침 숨김, 어두운 배경 |

### 슬라이드 레이어

| 클래스 | 의미 |
|--------|------|
| `absolute inset-0` | 부모 꽉 채움 |
| `transition-opacity duration-1000 ease-in-out` | 1초 페이드 |
| 활성 | `opacity-100 z-10` |
| 비활성 | `opacity-0 z-0` |

### 배경 이미지 + 인라인 style

| 클래스 / style | 의미 |
|----------------|------|
| `bg-cover bg-center` | 배경 채우기·가운데 |
| `transition-transform duration-[6000ms] scale-110` | 기본 약간 확대 |
| `style.backgroundImage` | 슬라이드 이미지 URL |
| `transform: scale(1)` (활성) | 줌인 연출 |
| `scale(1.1)` (비활성) | 확대 상태 |

### 그라데이션 오버레이

| 클래스 | 의미 |
|--------|------|
| `bg-gradient-to-r from-black/80 via-black/40 to-transparent` | 왼쪽 어둡게 → 오른쪽 투명 |

### 카피·버튼

| 클래스 | 의미 |
|--------|------|
| `h-full ... flex flex-col justify-center items-start` | 세로 가운데, 왼쪽 정렬 |
| `px-4 py-1 rounded-full text-white text-sm` | 뱃지 |
| `${slide.accentColor}` | constants의 `bg-*-600` |
| `text-5xl md:text-7xl font-bold text-white` | 큰 제목 |
| `text-xl md:text-2xl text-white/80` | 부제 |
| `px-8 py-4 rounded-full font-bold` | CTA 버튼 |
| `bg-white ... hover:bg-indigo-600 hover:scale-105` | 흰→남색 + 살짝 확대 |
| `border-2 border-white ... hover:bg-white/10` | 아웃라인 버튼 |

### 좌우·닷 컨트롤

| 클래스 | 의미 |
|--------|------|
| `absolute bottom-10 right-10 z-20` | 우측 하단 화살표 |
| `w-12 h-12 rounded-full border border-white/30` | 원형 버튼 |
| `hover:bg-white hover:text-slate-900` | 호버 반전 |
| `bottom-12 left-1/2 -translate-x-1/2` | 닷 가운데 |
| 활성 닷 | `w-12 bg-white` |
| 비활성 닷 | `w-3 bg-white/40` |
| `h-1.5 rounded-full transition-all` | 얇은 막대 닷 |

---

## 5. CardSection.jsx

### 섹션·헤더

| 클래스 | 의미 |
|--------|------|
| `py-24 bg-slate-50 overflow-hidden` | 연한 배경 섹션 |
| `flex flex-col md:flex-row justify-between items-end` | 제목/설명 배치 |
| `text-indigo-600 font-bold tracking-widest uppercase text-sm` | OUR SERVICES |
| `text-4xl md:text-5xl font-bold text-slate-900` | 섹션 제목 |
| `text-slate-500 max-w-sm` | 우측 설명 |

### 카드 그리드

| 클래스 | 의미 |
|--------|------|
| `grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8` | 1→2→4열 |
| `group` | 자식 `group-hover:` 트리거 |
| `bg-white rounded-3xl overflow-hidden` | 둥근 카드 |
| `shadow-sm hover:shadow-2xl` | 호버 그림자 |
| `transition-all duration-500` | 0.5초 |
| `border border-slate-100 flex flex-col` | 테두리 + 세로 레이아웃 |

### 카드 이미지·본문

| 클래스 | 의미 |
|--------|------|
| `relative h-64 overflow-hidden` | 이미지 영역 |
| `w-full h-full object-cover` | 이미지 채움 |
| `group-hover:scale-110 duration-700` | 호버 줌 |
| `bg-white/90 backdrop-blur-md ... rounded-full` | 카테고리 칩 |
| `p-8 flex-grow flex flex-col` | 본문 영역 |
| `group-hover:text-indigo-600` | 제목 호버 색 |
| `text-slate-600 text-sm leading-relaxed` | 설명 |
| `border-t border-slate-50` | 가격 줄 구분 |
| `w-10 h-10 rounded-full bg-slate-100` | 화살 버튼 |
| `group-hover:bg-indigo-600 group-hover:text-white` | 호버 남색 |

### 하단 CTA

| 클래스 | 의미 |
|--------|------|
| `mt-20 text-center` | 여백·가운데 |
| `px-10 py-4 bg-slate-900 text-white rounded-full` | 검정 버튼 |
| `inline-flex items-center gap-2 group` | 아이콘과 한 줄 |
| `group-hover:translate-x-1 group-hover:-translate-y-1` | 아이콘 대각선 이동 |

---

## 6. Footer.jsx

| 클래스 | 의미 |
|--------|------|
| `bg-slate-900 text-slate-300` | 어두운 푸터 |
| `pt-20 pb-10` | 위 패딩 큼 |
| `grid ... lg:grid-cols-4 gap-12` | 4열 정보 |
| `space-y-6` / `space-y-4` | 세로 간격 |
| `w-8 h-8 bg-indigo-500 rounded` | 작은 로고 |
| `text-white text-xl font-bold` | VISION |
| `text-slate-400 leading-relaxed` | 소개 문단 |
| `w-10 h-10 rounded-full bg-slate-800` | SNS 원형 |
| `hover:bg-indigo-600 hover:text-white` | SNS 호버 |
| `text-white font-bold mb-6 text-lg` | 컬럼 제목 |
| `hover:text-indigo-400` | 링크 호버 |
| `flex items-start/center gap-3` | 주소·전화·메일 |
| `text-indigo-500 shrink-0` | 아이콘 색, 줄어들지 않음 |
| `pt-10 border-t border-slate-800` | 저작권 구분선 |
| `flex flex-col md:flex-row justify-between` | 하단 줄 |
| `text-sm text-slate-500 italic` | 카피라이트 |
| `hover:text-white` | 약관 링크 호버 |

---

## 7. constants.js (색 클래스)

슬라이드 뱃지에 쓰이는 Tailwind 배경색:

| `SLIDES[].accentColor` | 의미 |
|------------------------|------|
| `bg-blue-600` | 파랑 |
| `bg-purple-600` | 보라 |
| `bg-emerald-600` | 초록 |

---

## 8. 자주 쓰는 Tailwind 패턴

| 패턴 | 의미 |
|------|------|
| `md:` / `lg:` / `sm:` | 반응형 분기 |
| `/10` `/20` `/30` `/80` `/90` | 투명도 (색/흰색) |
| `hover:` | 마우스 올렸을 때 |
| `group` + `group-hover:` | 부모 호버 시 자식 변화 |
| `flex` / `grid` | 레이아웃 |
| `absolute` + `inset-0` | 부모 꽉 채우는 레이어 |
| `rounded-full` | 알약·원 |
| `transition-all` / `duration-*` | 애니메이션 시간 |
| `container mx-auto px-6` | 공통 페이지 폭 |

---

## 파일 ↔ 스타일 한눈에

| 파일 | 스타일 성격 |
|------|-------------|
| `index.html` | CDN, 폰트, `.glass-effect`, body 기본색 |
| `App.jsx` | 페이지 골격, 브랜드 줄, CTA 배너 |
| `Header.jsx` | 고정 헤더, 스크롤/모바일 분기 |
| `HeroSlider.jsx` | 풀스크린 슬라이더, 페이드·줌, 컨트롤 |
| `CardSection.jsx` | 서비스 카드 그리드, group-hover |
| `Footer.jsx` | 다크 푸터 4열 |
| `constants.js` | 뱃지용 `bg-*-600` |

---

*프로젝트: `react/modern-vision-jsx`*
