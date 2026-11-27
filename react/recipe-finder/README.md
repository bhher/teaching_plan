# MY RECIPE (음식 레시피 검색 사이트)

React + Vite + [TheMealDB API](https://www.themealdb.com/api.php) 로 만든 레시피 검색 사이트입니다.
검색, 카테고리별 조회, 상세 모달(재료/조리법/유튜브), 즐겨찾기(localStorage)를 제공합니다.

- **API 키가 필요 없습니다.** (공개 테스트 키 `1` 사용)
- Bootstrap 은 npm 설치 없이 CDN 으로 불러옵니다. (인터넷 연결 필요)
- 설치한 라이브러리는 React, Vite 뿐입니다.

> 처음부터 단계별로 만들어 보고 싶다면 [docs/만드는순서.md](docs/만드는순서.md) 를 보세요.
> 실습 문제는 [docs/01-문제.md](docs/01-문제.md), 정답은 [docs/02-답.md](docs/02-답.md) 에 있습니다.

## 실행 방법

```bash
cd react/recipe-finder
npm install
npm run dev
```

브라우저에서 `http://localhost:5173` 을 엽니다.

> 검색은 **영어**로 해야 합니다. (예: `chicken`, `pasta`, `soup`, `cake`) 한글로는 결과가 나오지 않습니다. (API 가 영어 이름만 지원)

## 폴더 구조

```
recipe-finder/
├── index.html                 # Bootstrap CDN, 폰트, #root
├── package.json
├── vite.config.js
└── src/
    ├── main.jsx               # 앱 시작점
    ├── App.jsx                # 공유 state(화면, 검색어, 카테고리, 즐겨찾기, 모달) 관리
    ├── index.css              # 크림/오렌지/브라운 테마, 카드, 모달 스타일
    ├── api/
    │   └── recipeApi.js       # API 호출 함수 모음 + 재료 목록 만들기
    ├── utils/
    │   └── favoriteStorage.js # localStorage 저장/읽기
    ├── components/            # 화면 조각 (재사용)
    │   ├── Header.jsx         # 로고 + 메뉴
    │   ├── SearchBar.jsx      # 검색창 (홈, 검색 화면 공용)
    │   ├── RecipeList.jsx     # 카드 격자 + 로딩/오류/없음 문구
    │   ├── RecipeCard.jsx     # 음식 카드 1개
    │   └── RecipeDetail.jsx   # 상세 모달
    └── pages/                 # 메뉴별 화면
        ├── Home.jsx           # 소개, 검색, 랜덤 버튼, 추천 음식, 카테고리
        ├── Search.jsx         # 음식 이름 검색 결과
        ├── Categories.jsx     # 카테고리 목록 + 선택한 카테고리의 음식
        └── Favorites.jsx      # 즐겨찾기 목록, 삭제
```

## API 함수 (`recipeApi.js`)

| 함수 | 호출 주소 | 비고 |
|---|---|---|
| `searchMeals(keyword)` | `/search.php?s=` | 검색어가 비면 API 를 호출하지 않고 `[]` |
| `getCategories()` | `/categories.php` | |
| `getMealsByCategory(category)` | `/filter.php?c=` | 일부 정보만 옴 (카테고리 배지 없음, 국가는 일부만) |
| `getMealDetail(id)` | `/lookup.php?i=` | 재료·조리법 포함, 없으면 `null` |
| `getRandomMeal()` | `/random.php` | 매번 새로 받도록 `cache: 'no-store'` |
| `getIngredients(meal)` | (API 호출 아님) | `strIngredient1~20`, `strMeasure1~20` → `[{name, measure}]` |

- 오류가 나면 `throw new Error('한글 메시지')` 로 던지고, 화면에서 `try/catch` 로 받아 `error.message` 를 보여 줍니다.
- 결과가 없을 때 API 는 `meals: null` 을 주므로 `|| []` 로 처리합니다.

## 데이터 흐름

```
App.jsx  (page, keyword, category, favorites, selectedMealId)
 ├─ Header          ← currentPage, onChangePage, favoritesCount
 ├─ Home            ← 검색하면 App 의 keyword 를 바꾸고 'search' 화면으로 이동
 │                  ← 카테고리를 누르면 App 의 category 를 바꾸고 'categories' 화면으로 이동
 ├─ Search          ← keyword 가 바뀌면 useEffect 가 searchMeals 호출
 ├─ Categories      ← category 가 바뀌면 useEffect 가 getMealsByCategory 호출
 ├─ Favorites       ← favorites 배열을 RecipeList 로 출력
 └─ RecipeDetail    ← 모달이 열리면 getMealDetail 호출 (selectedMealId 가 있을 때만 표시)
```

- **화면 전환**: 라우터 없이 `page` state 와 조건부 렌더링 (`{page === 'home' && <Home />}`)
- **즐겨찾기**: `favorites` state 가 바뀔 때마다 `useEffect` 로 localStorage 에 저장, 처음 켤 때 `useState(() => loadFavorites())` 로 읽어 옴
- **모달**: 바깥 클릭 → 닫기, `Esc` → 닫기, 안쪽 클릭 → `stopPropagation()` 으로 닫히지 않음

## 사용한 React 기능

| 기능 | 사용한 곳 |
|---|---|
| `useState` | 검색어, 목록, 로딩, 오류, 선택한 음식, 즐겨찾기 |
| `useEffect` | 추천 음식/카테고리 최초 조회, 검색어·카테고리 변경 시 조회, 모달 상세 조회, ESC 이벤트, localStorage 저장 |
| props | 부모 → 자식 데이터/함수 전달 (모든 컴포넌트) |
| `map()` | 카드 목록, 재료 목록, 메뉴, 카테고리 |
| `filter()` | 즐겨찾기 삭제, 추천 음식 중복/null 제거 |
| `async/await` | 모든 API 호출 |
| 조건부 렌더링 | 로딩 / 오류 / 결과 없음 / 모달 / 배지 |
| localStorage | 즐겨찾기 저장 |

## 기능 확인 목록

- [x] 홈: 제목, 검색창, 랜덤 레시피 버튼, 추천 음식 4개, 카테고리
- [x] 음식 검색 (Enter 키/버튼), 카드에 이미지·이름·카테고리·국가·상세보기
- [x] 검색 결과 없음 / 로딩 / 오류 메시지
- [x] 카테고리 목록 → 카테고리 선택 → 음식 목록 → 카드 클릭 시 모달
- [x] 모달: 이미지, 이름, 카테고리, 국가, 재료와 용량, 조리 방법, 유튜브 링크, 즐겨찾기, 닫기
- [x] 즐겨찾기 추가/삭제, 새로고침 후에도 유지
- [x] 반응형 (Bootstrap 격자: 모바일 1개, 태블릿 2개, PC 3~4개)

## 자주 나는 문제

| 증상 | 해결 |
|---|---|
| 한글로 검색했더니 결과 없음 | 영어로 검색 (`chicken` 등) |
| 스타일이 깨짐 (Bootstrap 안 먹음) | CDN 을 불러오므로 인터넷 연결 확인 |
| 카테고리의 음식 카드에 카테고리/국가 표시가 없을 수 있음 | 카테고리별 API 가 일부 정보만 주기 때문. 상세보기 모달에서는 모두 표시됨 |
| 국가가 비어 있는 음식이 있음 | API 가 국가를 `strArea` 또는 `strCountry` 에 나눠 담아서, 코드에서 `strArea \|\| strCountry` 로 둘 다 확인함 |
| 즐겨찾기가 사라짐 | 시크릿 모드이거나 브라우저 저장소를 삭제한 경우 |
