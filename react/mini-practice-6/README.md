# React 미니 실습 6 — Firebase Todo

`mini-practice-5`를 복사한 뒤, **④ Todo만 Cloud Firestore에 저장**하도록 바꾼 버전입니다.

| 실습 | 저장 방식 |
|------|-----------|
| ①~③, ⑤ | 로컬 state (5번과 동일) |
| **④ Todo** | **Firebase Firestore** (새로고침해도 유지) |

---

## 실행 (설정 후)

```bash
cd react/mini-practice-6
npm install
npm run dev
```

브라우저에서 **④ Todo+FB** 탭을 엽니다.

---

## Firebase 설정 방법 (단계별)

### 1) Firebase 프로젝트 만들기

1. [Firebase Console](https://console.firebase.google.com/) 접속 (Google 계정)
2. **프로젝트 추가** → 이름 입력 (예: `mini-practice-todo`)
3. Google Analytics는 꺼도 됩니다 → 프로젝트 만들기

### 2) 웹 앱 등록 & 설정값 복사

1. 프로젝트 개요 → **웹(</>)** 아이콘 → 앱 닉네임 입력 → 앱 등록  
2. `firebaseConfig` 객체에 나오는 값을 복사합니다.

```js
const firebaseConfig = {
  apiKey: "...",
  authDomain: "...",
  projectId: "...",
  storageBucket: "...",
  messagingSenderId: "...",
  appId: "..."
};
```

### 3) `.env.local` 만들기

프로젝트 루트(`mini-practice-6/`)에서:

```bash
# PowerShell
Copy-Item .env.example .env.local
```

`.env.local`을 열어 값을 채웁니다.

```env
VITE_FIREBASE_API_KEY=AIza...
VITE_FIREBASE_AUTH_DOMAIN=mini-practice-todo.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=mini-practice-todo
VITE_FIREBASE_STORAGE_BUCKET=mini-practice-todo.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=123456789
VITE_FIREBASE_APP_ID=1:123456789:web:abcdef
```

> Vite는 **`VITE_`로 시작하는 변수만** 프론트에서 읽을 수 있습니다.  
> `.env.local`을 수정한 뒤에는 **반드시 `npm run dev`를 다시 실행**하세요.

### 4) Firestore 데이터베이스 만들기

1. Console 왼쪽 **Build → Firestore Database**  
2. **데이터베이스 만들기**  
3. 위치: `asia-northeast3` (서울) 등 가까운 곳  
4. 시작 모드는 일단 **테스트 모드**로 시작해도 됩니다 (아래 규칙 참고)

### 5) 보안 규칙 (수업용)

**Firestore → 규칙** 탭:

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // 수업용: todos 컬렉션 읽기/쓰기 허용
    // (실제 서비스에서는 로그인 사용자만 허용해야 함)
    match /todos/{todoId} {
      allow read, write: if true;
    }
  }
}
```

**게시**를 눌러 저장합니다.

> 테스트 모드 기본 규칙은 30일 후 만료될 수 있습니다.  
> 위처럼 `todos`만 열어 두는 편이 수업용으로 명확합니다.

### 6) 동작 확인

1. `npm run dev`  
2. **④ Todo+FB** → 초록 배너「Firebase 연결됨」  
3. 할 일 추가 → Firebase Console **Firestore → todos**에 문서가 생기는지 확인  
4. 브라우저 새로고침 → 목록이 그대로인지 확인  
5. 체크/삭제 → Console 데이터도 같이 바뀌는지 확인  

---

## 코드 구조

```
mini-practice-6/
├── .env.example          # 키 자리 안내
├── .env.local            # 실제 키 (gitignore, 직접 생성)
├── src/
│   ├── lib/
│   │   ├── firebase.js   # 앱 초기화
│   │   └── todos.js      # 추가/토글/삭제/실시간 구독
│   └── practices/
│       └── Practice04Todo.jsx  # UI + useEffect(onSnapshot)
```

### 데이터 흐름

```
입력 → addTodo() → Firestore 문서 추가
                         │
                         ▼
              onSnapshot (실시간)
                         │
                         ▼
                   setTodos(list) → 화면 갱신
```

로컬에서 `setTodos([...])`로 목록을 직접 안 바꿔도,  
DB가 바뀌면 **구독이 자동으로 UI를 갱신**합니다.

### 문서 필드 (`todos` 컬렉션)

| 필드 | 타입 | 설명 |
|------|------|------|
| `text` | string | 할 일 내용 |
| `completed` | boolean | 완료 여부 |
| `createdAt` | timestamp | 정렬용 (최신순) |

문서 ID는 Firestore가 자동 생성합니다 (`Date.now()` 대신).

---

## 자주 나는 오류

| 증상 | 원인 | 해결 |
|------|------|------|
| 「Firebase 미설정」배너 | `.env.local` 없음/자리표시자 | 값 채우고 dev 재시작 |
| `Missing or insufficient permissions` | 보안 규칙 | `todos` read/write 허용 후 게시 |
| `Failed to get document because the client is offline` | 네트워크/프로젝트 ID 오타 | `.env.local`의 `PROJECT_ID` 확인 |
| 그래프/키 가입? | Firebase는 무료 Spark 플랜으로 시작 가능 | Console에서 프로젝트만 만들면 됨 |

---

## 5번 vs 6번 비교 (수업용)

| | mini-practice-5 | mini-practice-6 |
|--|-----------------|-----------------|
| Todo 상태 | `useState(initialTodos)` | Firestore + `onSnapshot` |
| 새로고침 | 초기 3개로 리셋 | DB 내용 유지 |
| id | `Date.now()` | Firestore 문서 id |

---

## 주의

- `.env.local`은 **Git에 올리지 마세요** (이미 `.gitignore`에 포함).  
- `allow read, write: if true`는 **수업·개인 연습용**입니다. 공개 배포 전에는 Auth 규칙을 쓰세요.  
