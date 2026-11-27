# 이클립스 × Git — Clone을 먼저 하는 이유와 순서

원격 깃 리포지토리에 **이미 README**가 있는 상태라면,  
**무조건 Clone부터** 진행하는 것이 가장 쉽고 안전합니다.

그 이유와 함께, 이클립스에서 **JSP(Dynamic Web Project)** 를 설정하는 깔끔한 순서를 정리합니다.

---

## 1. Clone을 먼저 해야 하는 이유

| | 내용 |
|--|------|
| **문제 상황** | 이클립스에서 **빈 폴더/빈 프로젝트**를 먼저 만들고 → 깃 Init → Pull |
| **자주 나는 에러** | `refusing to merge unrelated histories` |
| **원인** | 로컬(빈 프로젝트로 만든 이력)과 원격(README만 있는 이력)이 **서로 다른 시작점**이라 Git이 합치기를 거부함 |
| **해결(정석)** | 빈 프로젝트를 먼저 만들지 말고, **원격 그대로 Clone** → 그 폴더 안에서 JSP 프로젝트 생성 |

한 줄 요약:

> README가 원격에 있으면 → **Clone 먼저** → 그 폴더를 Location으로 Dynamic Web Project 생성 → Commit & Push

---

## 2. 추천 작업 순서 (이클립스 안에서)

### ① 깃 프로젝트 가져오기 (Clone)

1. 이클립스 우측 상단 **Perspective** 아이콘 → **Git** 뷰로 전환  
2. **Clone a Git repository** 클릭  
3. 원격 저장소 URL · 계정 정보 입력 → 로컬로 다운로드  

→ 이 시점에 컴퓨터에 README(및 원격에 있던 파일)가 있는 **깃 폴더**가 생깁니다.

### ② 이클립스용 JSP 프로젝트 생성

1. 다시 **Web** 또는 **Java EE** Perspective로 전환  
2. **File → New → Dynamic Web Project** 선택  

### ③ 작업 경로를 깃 폴더로 지정 (중요)

1. 프로젝트 생성 창에서 **`Use default location` 체크 해제**  
2. **Browse** → ①에서 Clone 받은 **로컬 저장소 폴더**를 Location으로 선택  
3. 프로젝트 이름 등 입력 → **Finish**  

→ 이클립스 프로젝트가 **이미 깃이 연결된 폴더** 위에 만들어집니다.

### ④ 커밋 및 푸시 (Commit & Push)

1. 생성 후 이클립스가 깃 프로젝트로 인식하는 경우가 많음  
2. **Git Staging**에서 새 JSP 설정 파일·폴더를 **Stage**  
3. **Commit** → 원격으로 **Push**  

→ 원격의 README와 로컬 JSP 프로젝트 파일이 한 이력으로 깔끔히 합쳐집니다.

---

## 3. 순서 한눈에

```text
[원격] README 있는 GitHub/GitLab 등
        ↓ Clone
[로컬] 깃 폴더 (README 포함)
        ↓ Dynamic Web Project
           (Use default location 해제 → Clone 폴더 지정)
[이클립스] JSP 프로젝트
        ↓ Stage → Commit → Push
[원격] README + JSP 프로젝트 파일
```

---

## 4. 하지 말 것 (피하기)

| 비추천 | 왜 |
|--------|-----|
| 빈 Dynamic Web Project 생성 → 그 폴더에서 `git init` → remote add → pull | unrelated histories 충돌 쉬움 |
| Clone 없이 로컬만 만들고 나중에 원격 README와 억지로 merge | `--allow-unrelated-histories` 등으로 복잡해짐 |
| Clone 폴더가 아닌 **다른 default location**에 프로젝트 생성 | 깃 폴더와 이클립스 프로젝트가 분리됨 |

부득이하게 이미 unrelated histories가 났다면 수업/실습에서는  
**폴더를 지우고 Clone부터 다시** 하는 편이 더 안전합니다.

---

## 5. develop 브랜치 만들고 Push → GitHub 기본 브랜치 변경

수업·팀 작업에서 `main`(또는 `master`) 대신 **`develop`을 기본 작업 브랜치**로 쓰는 경우의 순서입니다.

### ① 이클립스에서 develop 브랜치 생성 (Team)

1. **Package Explorer**에서 프로젝트 우클릭  
2. **Team → Switch To → New Branch…**  
   (또는 **Team → Switch To → Other…** → 새 브랜치)  
3. 브랜치 이름: **`develop`** 입력  
4. 기준 커밋/브랜치가 현재 `main`(또는 `master`)인지 확인 후 **Finish** / **Checkout**  

→ 로컬에서 `develop`으로 전환된 상태입니다.  
(이미 커밋할 변경이 있으면 Staging → Commit 한 뒤 진행해도 됩니다.)

### ② develop을 원격에 Push (GitHub에 보이게)

1. 프로젝트 우클릭 → **Team → Push Branch 'develop'…**  
   (또는 **Team → Remote → Push…** 에서 `develop` 선택)  
2. 원격(`origin`)으로 푸시 확인 → **Push** / **Finish**  
3. 브라우저에서 GitHub 저장소 → **Code** 또는 **Branches**에 `develop`이 생겼는지 확인  

> 처음 Push할 때 “upstream 설정” / `Set upstream` 안내가 나오면 그대로 허용하면  
> 이후 `Team → Push to Upstream`으로 편하게 올릴 수 있습니다.

### ③ GitHub에서 Default branch를 develop으로 변경

이클립스만으로는 **저장소 기본 브랜치**를 바꿀 수 없습니다. **GitHub 웹**에서 설정합니다.

1. GitHub 저장소 페이지 열기  
2. **Settings** (저장소 설정)  
3. 왼쪽 메뉴 **General** (기본 화면)  
4. **Default branch** 항목에서 연필(✏️) 또는 **Switch to another branch**  
5. **`develop`** 선택 → **Update** / 확인 대화상자에서 확정  

→ 이제 GitHub 첫 화면·Clone 기본·PR 기본 대상이 `develop`이 됩니다.

### ④ (선택) 이클립스에서 develop을 계속 쓰기

- 새 Clone을 받으면 기본이 `develop`으로 받아질 수 있음  
- 이미 Clone해 둔 프로젝트는: **Team → Switch To → develop**  
- 작업 후: **Commit** → **Team → Push to Upstream** (`origin/develop`)

### 순서 한눈에

```text
이클립스 Team
  → New Branch: develop
  → Push Branch 'develop'  →  GitHub에 develop 생김
GitHub Settings → Default branch → develop
  → 이후 기본 작업 브랜치 = develop
```

### 주의

| 항목 | 설명 |
|------|------|
| 권한 | Default branch 변경은 저장소 **Admin**(또는 해당 권한) 필요 |
| `main` 삭제 | 기본만 `develop`으로 바꿔도 `main`은 남겨 두는 경우가 많음 (수업에서는 삭제 불필요) |
| PR 규칙 | 팀이 `main`←`develop` 병합을 쓰는 구조면, 기본 브랜치 변경 전에 팀 규칙 확인 |

---

## 6. 체크리스트

- [ ] 원격에 README(또는 커밋)가 있는지 확인  
- [ ] 이클립스 Git Perspective에서 **Clone** 완료  
- [ ] Dynamic Web Project 생성 시 **default location 해제**  
- [ ] Location = Clone 받은 폴더  
- [ ] Tomcat · JDK · (필요 시) MySQL Connector 설정  
- [ ] Staging → Commit → Push  
- [ ] (선택) **Team → New Branch `develop`** → **Push Branch**  
- [ ] (선택) GitHub **Settings → Default branch → develop**  

---

## 7. 관련 학습

- JSP 프로젝트 예: `jsp/예제/`, `jsp/member-crud`, `jsp/travel-stay` 등  
- Git만 따로 연습할 때도 **원격에 파일이 있으면 Clone 우선** 원칙은 동일합니다.
