# WORD STUDY — 영어 단어 암기 프로그램

React + Vite + Bootstrap 5 로 만든 영어 단어 암기 앱입니다. 백엔드 없이 **localStorage** 에 데이터를 저장합니다.

## 실행 방법

```bash
cd react/word-study
npm install
npm run dev        # 개발 서버: http://localhost:5173
npm run build      # 배포용 빌드 (오류가 없는지 확인)
```

※ Bootstrap 과 폰트는 CDN 으로 불러오므로 인터넷 연결이 필요합니다.

## 폴더 구조

```
word-study/
├─ index.html                 Bootstrap CDN, 폰트 연결
├─ package.json / vite.config.js
└─ src/
   ├─ main.jsx                앱 시작점
   ├─ App.jsx                 전체 화면 전환 + 모든 상태(state) 관리
   ├─ index.css               파란색 포인트 테마
   ├─ components/
   │  ├─ Header.jsx           상단 메뉴 (홈 / 단어 관리 / 단어 학습 / 오답 노트)
   │  ├─ Home.jsx             메인 대시보드 (통계, 오늘 학습하기, 최근 단어)
   │  ├─ Stats.jsx            학습 통계 카드 + 오늘의 진행률
   │  ├─ WordForm.jsx         단어 등록·수정 폼 (빈 값 검사, 중복 확인)
   │  ├─ WordList.jsx         단어 테이블 (검색, 수정, 삭제)
   │  ├─ FlashCard.jsx        플래시 카드 학습 (정답 확인, 알아요/몰라요, 섞기)
   │  └─ WrongNote.jsx        오답 노트 (다시 학습)
   └─ utils/
      ├─ wordStorage.js       localStorage 읽기/쓰기, 기본 단어 5개
      └─ studyUtils.js        통계·정답률·오답 목록·섞기·입력 검사 계산 함수
```

## 데이터 구조 (localStorage)

| 키 | 내용 |
|---|---|
| `word_study_words` | `[{ id, english, korean, example }]` |
| `word_study_records` | `{ 단어id: { total, correct, wrong, lastStudied, lastResult } }` |

- 정답률 = `correct / total × 100`
- 오답 노트 = 가장 최근 결과(`lastResult`)가 `wrong` 인 단어. 다시 **알아요** 를 누르면 자동으로 빠집니다.
- 정답 단어 / 오답 단어 수 = 가장 최근 결과가 알아요 / 몰라요 인 단어 수
- 오늘의 학습 진행률 = 오늘 학습한 단어 수 / 전체 단어 수 × 100

## 초기화 방법

브라우저 F12 → Application → Local Storage 에서 `word_study_words`, `word_study_records` 를 삭제하고 새로고침하면 기본 단어 5개로 다시 시작합니다.
