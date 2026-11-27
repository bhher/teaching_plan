# Flow - 칸반 (Firebase)

`flow-board`를 복사해 **Firestore에 카드 데이터를 저장**하도록 만든 버전입니다.  
컬럼(아이디어/오늘/진행중/완료)은 코드에 고정되고, **카드만** `cards` 컬렉션에 저장됩니다.

## 실행

```bash
cd react/flow-board-firebase
npm install
copy .env.example .env.local
# .env.local에 Firebase 웹 앱 설정값 입력
npm run dev
```

## Firebase 설정

1. [Firebase Console](https://console.firebase.google.com/)에서 프로젝트 생성  
2. **Firestore Database** 만들기 (테스트 모드로 시작해도 됨)  
3. 프로젝트 설정 → 일반 → 내 앱 → **웹 앱 추가** 후 SDK 값을 `.env.local`에 입력  
4. Firestore 규칙 예시 (개발용):

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /cards/{cardId} {
      allow read, write: if true; // 실습용. 배포 전에는 Auth 기반으로 바꾸세요.
    }
  }
}
```

5. 복합 인덱스가 필요하면 Console 안내 링크를 따라 `createdAt` 정렬 인덱스를 추가하세요.  
   (`orderBy('createdAt')` 사용)

## 데이터 구조

컬렉션 `cards`

| 필드 | 타입 | 설명 |
|------|------|------|
| `text` | string | 카드 내용 |
| `columnId` | string | `ideas` / `today` / `progress` / `done` |
| `createdAt` | timestamp | 생성 시각 |

## 주요 파일

| 파일 | 역할 |
|------|------|
| `src/lib/firebase.js` | Firebase 초기화 |
| `src/lib/cards.js` | 카드 CRUD + `onSnapshot` 실시간 구독 |
| `src/App.jsx` | 구독·저장 연결 |

추가·이동·수정·삭제는 Firestore에 바로 반영되고, 다른 탭/기기에서도 실시간으로 보입니다.
