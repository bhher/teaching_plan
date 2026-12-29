# MOVIE FINDER

React + Vite + TMDB API로 만든 영화 검색 사이트입니다. 인기 영화 10개 보기, 제목 검색, 상세 정보 모달을 제공합니다. 별도의 백엔드와 DB는 없습니다.

> 처음부터 단계별로 만들어 보고 싶다면 [docs/만드는순서.md](docs/만드는순서.md) 를 보세요.

> 실습 문제: [docs/01-문제.md](docs/01-문제.md) / 정답: [docs/02-답.md](docs/02-답.md)

## 폴더 구조

```
movie-finder/
├── index.html                  # 브라우저가 처음 여는 HTML (#root, main.jsx 연결)
├── package.json                # 사용 라이브러리와 실행 명령
├── vite.config.js              # Vite + React 설정
├── .env                        # API 키 (Git 제외)
├── .env.example                # 키 이름 예시
└── src/
    ├── main.jsx                # 앱 시작점
    ├── App.jsx                 # 상태 관리 + 화면 조립
    ├── App.css                 # 전체 스타일 (다크 테마, 반응형)
    ├── api/
    │   └── movieApi.js         # TMDB 호출 함수 모음
    └── components/
        ├── Header.jsx          # 로고 + 메뉴
        ├── SearchBar.jsx       # 검색창
        ├── MovieList.jsx       # 카드 격자 + 로딩/오류/없음 문구
        ├── MovieCard.jsx       # 영화 카드 1개
        └── MovieDetail.jsx     # 상세 정보 모달
```

> 요청하신 예시 구조에 `MovieList.jsx` 를 하나 더 추가했습니다. 인기 영화와 검색 결과가 같은 격자·안내 문구를 쓰므로 한 곳에서 처리하려는 목적입니다.

---

## 1. 프로젝트 생성 및 실행 방법

### 처음부터 만들 때

```bash
npm create vite@latest movie-finder -- --template react
cd movie-finder
npm install
```

이후 `src/` 와 `index.html`, `.env` 를 이 프로젝트의 파일 내용으로 바꿉니다. 추가로 설치할 라이브러리는 없습니다.

### 이 프로젝트를 바로 실행할 때

```bash
cd react/movie-finder
npm install
```

`.env` 파일을 열어 발급받은 키를 입력합니다. (아래 2번 참고)

```env
VITE_TMDB_API_KEY=발급받은_API_키
```

```bash
npm run dev
```

브라우저에서 `http://localhost:5173` 을 엽니다.

> `.env` 를 수정한 뒤에는 `npm run dev` 를 **껐다가 다시 실행**해야 반영됩니다.
> 변수 이름은 반드시 `VITE_` 로 시작해야 하고, `=` 앞뒤에 공백이나 따옴표를 넣지 마세요.

### 배포용 빌드

```bash
npm run build     # dist/ 폴더 생성
npm run preview   # 빌드 결과 미리보기
```

---

## 2. TMDB API 키 발급 방법

1. https://www.themoviedb.org/ 에서 회원가입 후 이메일 인증
2. 로그인 후 오른쪽 위 프로필 → **Settings(설정)** → 왼쪽 메뉴 **API**
   (직접 주소: https://www.themoviedb.org/settings/api)
3. **Create(생성)** → **Developer** 선택 → 약관 동의
4. 신청 양식 작성
   - Type of Use: `Education` 또는 `Personal`
   - Application Name: `Movie Finder`
   - Application URL: `http://localhost`
   - Summary: `React 수업용 영화 검색 사이트`
   - 이름, 주소, 전화번호 등 필수 입력
5. 완료되면 **API Key (v3 auth)** 항목에 32자리 영문/숫자 키가 보입니다. 이 값을 `.env` 에 붙여 넣습니다.

> 페이지에는 두 종류가 보입니다.
> - **API Key (v3 auth)** : 이 프로젝트에서 사용합니다. 주소 뒤에 `?api_key=키` 로 붙입니다.
> - **API Read Access Token (v4)** : 아주 긴 문자열입니다. 이 프로젝트에서는 사용하지 않습니다.
>
> `VITE_` 키는 브라우저 코드에 포함되어 누구나 볼 수 있습니다. 수업용으로는 괜찮지만, 키를 GitHub 등에 올리지 마세요. (`.gitignore` 에 `.env` 가 들어 있습니다.)

---

## 3. API가 데이터를 가져오는 과정

```
[사용자 동작]            [App.jsx]                [movieApi.js]              [TMDB 서버]
 페이지 접속  ───────► useEffect 실행 ───────► getPopularMovies() ───────► GET /movie/popular
                                                  fetch(url)                        │
                         setPopularMovies ◄─── response.json() ◄──── JSON 응답 ◄───┘
```

1. **주소 만들기**: `movieApi.js` 의 `request` 함수가 `기본주소 + 경로 + ?api_key=키&language=ko-KR&...` 형태의 URL을 만듭니다. `URLSearchParams` 가 한글 검색어를 자동으로 인코딩합니다.
2. **요청 보내기**: `fetch(url)` 은 서버에 요청을 보내고 `Promise` 를 돌려줍니다. `await` 로 응답이 올 때까지 기다립니다.
3. **상태 확인**: `response.ok` 가 false 이면 (401: 키 오류, 404: 없음 등) 오류 메시지를 담아 `throw new Error(...)` 합니다.
4. **JSON 변환**: `response.json()` 이 응답 본문 문자열을 자바스크립트 객체로 바꿉니다.
5. **상태에 저장**: `App.jsx` 가 결과를 `setPopularMovies(movies)` 로 저장합니다. 상태가 바뀌면 React가 화면을 다시 그립니다.
6. **로딩/오류 처리**: `try / catch / finally` 로 감쌉니다. `finally` 에서 `setLoading(false)` 를 호출해 성공/실패와 관계없이 로딩 문구를 끕니다.

사용하는 API 3개

| 기능 | 경로 | 호출 함수 |
|---|---|---|
| 인기 영화 | `/movie/popular` | `getPopularMovies()` (결과 20개 중 10개 사용) |
| 영화 검색 | `/search/movie?query=제목` | `searchMovies(query)` |
| 영화 상세 | `/movie/{movie_id}` | `getMovieDetail(id)` |

---

## 4. React에서 JSON 데이터를 화면에 출력하는 과정

TMDB가 돌려주는 인기 영화 응답은 대략 이런 모양입니다.

```json
{
  "page": 1,
  "results": [
    {
      "id": 550,
      "title": "파이트 클럽",
      "poster_path": "/abc123.jpg",
      "release_date": "1999-10-15",
      "vote_average": 8.4
    }
  ]
}
```

화면에 나오기까지의 순서입니다.

1. **데이터 꺼내기**: `data.results` 배열만 꺼내 `popularMovies` state에 저장합니다.
2. **리스트로 전달**: `App` → `<MovieList movies={popularMovies} />` 로 props 전달
3. **반복 출력**: `MovieList` 가 `movies.map(...)` 으로 배열 요소마다 `<MovieCard>` 를 만듭니다. `key={movie.id}` 는 React가 항목을 구분하기 위한 고유값입니다.
4. **값 표시**: `MovieCard` 는 JSX 안에서 `{movie.title}`, `{movie.release_date}` 처럼 중괄호로 값을 출력합니다.
5. **이미지 주소 완성**: `poster_path` 는 `/abc123.jpg` 처럼 일부만 오므로 `https://image.tmdb.org/t/p/w500` 을 앞에 붙여 `<img src>` 에 넣습니다. 값이 없으면(`null`) "이미지 없음" 박스를 보여 줍니다.
6. **상세 정보**: 카드를 누르면 `selectedMovieId` 가 바뀌고, `MovieDetail` 모달이 열리면서 `/movie/{id}` 를 다시 호출해 장르·줄거리까지 출력합니다. 장르는 `genres: [{id, name}]` 배열이라 다시 `map` 으로 출력합니다.

핵심 개념: **데이터(state)가 바뀌면 → 화면이 자동으로 다시 그려진다.**

---

## 5. 각 컴포넌트의 역할

| 파일 | 역할 | 주요 props / state |
|---|---|---|
| `main.jsx` | React 앱을 `#root` 에 연결 | - |
| `App.jsx` | 모든 state 관리, API 호출, 화면 전환(home/popular/search), 컴포넌트 조립 | `view`, `popularMovies`, `searchResults`, `selectedMovieId` 등 |
| `api/movieApi.js` | TMDB 호출 함수 모음(`fetch`), 오류 메시지 처리, 포스터 주소 변환 | `getPopularMovies`, `searchMovies`, `getMovieDetail` |
| `Header.jsx` | 로고와 메뉴, 현재 메뉴 강조 | `currentView`, `onChangeView` |
| `SearchBar.jsx` | 검색창. `<form onSubmit>` 이라 Enter 키도 동작 | `query`, `onChange`, `onSearch` |
| `MovieList.jsx` | 카드 격자 출력, 로딩 / 오류 / 결과 없음 문구 처리 | `movies`, `loading`, `error`, `emptyMessage`, `onSelect` |
| `MovieCard.jsx` | 영화 한 편의 포스터·제목·개봉일·평점, 클릭 시 id 전달 | `movie`, `onClick` |
| `MovieDetail.jsx` | 상세 모달. 열릴 때 상세 API 호출, 닫기 버튼·바깥 클릭·ESC 지원 | `movieId`, `onClose` |
| `App.css` | 다크 테마, 카드 hover 확대, 반응형(PC 5 / 태블릿 3 / 모바일 2) | - |

### 컴포넌트 관계

```
App
├─ Header
├─ (홈) 소개 문구
├─ SearchBar
├─ MovieList ── MovieCard × N      ← 검색 결과
├─ MovieList ── MovieCard × 10     ← 인기 영화
└─ MovieDetail (카드 클릭 시 모달)
```

### 사용한 React 개념

- `useState` : 화면에 쓰이는 값(영화 목록, 로딩, 오류, 선택한 영화 등) 저장
- `useEffect` : 처음 접속할 때 인기 영화 호출, 모달이 열릴 때 상세 호출, ESC 키 이벤트 등록/해제
- `props` : 부모 → 자식으로 데이터와 함수 전달
- 조건부 렌더링 : `{loading && ...}`, 삼항 연산자
- 리스트 렌더링 : `map` + `key`

---

## 6. 기능 요구사항 체크

| 요구사항 | 구현 위치 |
|---|---|
| 접속하면 인기 영화 자동 출력 | `App.jsx` `useEffect` |
| 제목 검색, Enter 키 검색 | `SearchBar.jsx` (`form onSubmit`) |
| 카드 클릭 시 상세 정보 | `MovieCard` → `App.selectedMovieId` → `MovieDetail` |
| 로딩 메시지 | `MovieList.jsx`, `MovieDetail.jsx` |
| 오류 메시지 | `movieApi.js` 에서 throw → `error` state → 화면 표시 |
| 검색 결과 없음 문구 | `MovieList` 의 `emptyMessage="검색 결과가 없습니다."` |

## 7. 자주 나는 문제

| 증상 | 해결 |
|---|---|
| "API 키가 없습니다" | `.env` 에 `VITE_TMDB_API_KEY=키` 입력 후 서버 재시작 |
| "API 키가 올바르지 않습니다" (401) | v3 API Key를 복사했는지 확인 (v4 Read Access Token 아님) |
| 포스터가 안 보임 | 인터넷 연결 확인. 포스터가 없는 영화는 "이미지 없음"으로 표시됨 |
| 한국에서 TMDB 접속이 느리거나 실패 | 네트워크/DNS 문제일 수 있으니 다른 네트워크에서 시도 |
