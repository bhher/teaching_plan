# Todo + Firebase

`mini-practice-6`의 Todo만 분리한 **독립 React 앱**입니다.  
할 일을 Cloud Firestore에 저장하고, 새로고침 후에도 유지됩니다.

## 빠른 시작

```bash
cd react/todo-firebase
npm install
Copy-Item .env.example .env.local
# .env.local에 Firebase 키 입력
npm run dev
```

자세한 제작·설정 과정 → **[만드는방법.md](./만드는방법.md)**

## 수업 자료 (설명 · 문제 · 답)

| 문서 | 내용 |
|------|------|
| [docs/01-설명.md](./docs/01-설명.md) | 개념·흐름·env·실수 포인트 |
| [docs/02-문제.md](./docs/02-문제.md) | 서술 9제 + 코드 실습 6제 |
| [docs/03-답.md](./docs/03-답.md) | 정답 및 강사 설명 |

## 구조

```
src/
  App.jsx           # Todo UI
  lib/firebase.js   # Firebase 초기화
  lib/todos.js      # Firestore CRUD + onSnapshot
```

## 출처

- 기반: `react/mini-practice-6` ④ Todo+Firebase  
- 탭·다른 실습(좋아요, 장바구니 등)은 제거함  
