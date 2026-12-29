# 17-Kculture-Platform 만드는 순서

**목표:** JSP만 호출하던 방식에서 → **Front Controller (`*.do`) + DAO/DTO + MVC** 로 게시판을 만들기  
**관련:** [상세 정리](./17-Kculture-Platform-상세정리.md) · [README](./README.md)

한 번에 다 만들지 말고, **아래 순서대로 동작 확인 → 다음 단계**로 가는 것을 권장합니다.

---

## 0. 환경 준비

1. Eclipse **Dynamic Web Project** (또는 동일 구조)  
2. **Tomcat 10.1** (`jakarta.servlet.*`)  
3. MySQL + **MySQL Connector/J** → `WEB-INF/lib`  
4. `web.xml` (Servlet 5.0 / welcome-file: `index.jsp`)

```text
17-Kculture-Platform/
├── schema.sql
├── src/kculture/          ← Java (패키지 kculture)
└── WebContent/            ← JSP · WEB-INF
```

---

## 1단계 — DB 설계 · 실행

**파일:** `schema.sql`

1. `member` → `category` → `post` → `comment` 순으로 테이블 만들기  
2. FK: post→member/category, comment→post/member  
3. Workbench에서 실행 → 카테고리·테스트 회원 확인  

> 이미 예전 DB만 있을 때 카테고리 추가: `schema_add_categories.sql`

**확인:** `USE kculture_platform; SHOW TABLES;`

---

## 2단계 — DB 연결

**파일:** `DBConnection.java`

1. URL: `jdbc:mysql://localhost:3306/kculture_platform`  
2. 계정·비밀번호를 본인 MySQL에 맞게  
3. `getConnection()` · `close(...)`  

**확인:** 임시로 연결만 열어 보고 닫기 (또는 다음 DAO에서 확인)

---

## 3단계 — DTO 먼저

**순서 추천**

| 순서 | 파일 | 이유 |
|------|------|------|
| 1 | `CategoryDTO` | 목록 상단 카테고리 |
| 2 | `MemberDTO` | 로그인 세션 |
| 3 | `PostDTO` | 게시글 핵심 |
| 4 | `CommentDTO` | 댓글 |

필드 = 테이블 컬럼 + 화면용 이름(작성자명, 카테고리명 등 JOIN 결과)을 넣을 자리.

---

## 4단계 — DAO (DB 작업)

**순서 추천**

| 순서 | 파일 | 먼저 만들 메서드 |
|------|------|------------------|
| 1 | `CategoryDAO` | `list()` |
| 2 | `MemberDAO` | `login`, `join`, `existsEmail` |
| 3 | `PostDAO` | `list`, `count`, `findById`, `insert` → 이후 update/delete/increaseView |
| 4 | `CommentDAO` | `listByPostId`, `insert` |

**확인:** 아직 서블릿 없어도, 목록 SQL이 Workbench에서 맞게 나오는지 보면 됨.

---

## 5단계 — FrontController 뼈대

**파일:** `FrontController.java`

1. `@WebServlet("*.do")`  
2. `doGet` / `doPost` → `process()`  
3. URI에서 `action` 추출 (`list.do` → `list`)  
4. `switch (action)` 빈 골격 + `default` → `list.do` redirect  

```text
요청 *.do → action 문자열 → switch → DAO → forward(JSP) 또는 sendRedirect
```

---

## 6단계 — 목록 (가장 먼저 완성할 화면)

| 작업 | 내용 |
|------|------|
| Controller | `case "list"`: categoryId·page → `PostDAO.list/count` → setAttribute |
| View | `list.jsp` — 카테고리 탭, 글 목록, 페이징 |
| 진입 | `index.jsp` → `list.do` redirect |

**확인:** `http://localhost:8080/프로젝트명/list.do`  
카테고리 클릭 · 페이지 번호가 동작하면 1차 완성.

---

## 7단계 — 상세 + 조회수

| 작업 | 내용 |
|------|------|
| Controller | `case "view"`: id → `increaseView` → `findById` → 댓글 목록 |
| View | `view.jsp` — 본문, 작성자, 조회수 |

**확인:** 목록에서 글 클릭 → 상세, 새로고침 시 조회수 증가

---

## 8단계 — 회원가입 · 로그인

| URL | 역할 |
|-----|------|
| `join.do` / `joinProcess.do` | 가입 · 이메일 중복 |
| `login.do` / `loginProcess.do` | 로그인 → `session.loginMember` |
| `logout.do` | `invalidate` |

**JSP:** `join.jsp`, `login.jsp`  
form `action` 예: `<%= ctx %>/loginProcess.do`

**확인:** 가입 → 로그인 → 헤더에 이름 · 로그아웃

---

## 9단계 — 글쓰기 · 수정 · 삭제

| URL | 역할 |
|-----|------|
| `write.do` / `writeProcess.do` | 로그인 필수 · insert → `view.do` |
| `edit.do` / `editProcess.do` | **작성자만** |
| `delete.do` | 작성자 + `member_id` 조건 삭제 |

**JSP:** `write.jsp`, `edit.jsp`

**확인:** 로그인 후 글쓰기 → 본인만 수정/삭제 · 타인 글은 불가

---

## 10단계 — 댓글

| URL | 역할 |
|-----|------|
| `commentProcess.do` | 로그인 · insert → 상세로 redirect |

`view.jsp` 하단에 댓글 폼·목록.

**확인:** 로그인 후 댓글 작성 → 목록에 표시

---

## 전체 순서 한눈에

```text
0 환경 (Eclipse · Tomcat10 · Connector)
1 schema.sql
2 DBConnection
3 DTO (Category → Member → Post → Comment)
4 DAO (같은 순서, Post는 list부터)
5 FrontController 뼈대 (*.do)
6 list.do + list.jsp + index.jsp     ← 여기까지가 “보이는” 첫 완성
7 view.do + 조회수
8 join / login / logout
9 write / edit / delete
10 comment
```

---

## 수업에서 나누는 방법 (추천)

| 차시 | 범위 |
|------|------|
| 1 | DB + DBConnection + DTO/DAO(목록) |
| 2 | FrontController + list |
| 3 | view + 조회수 |
| 4 | 회원(가입·로그인·세션) |
| 5 | 글 CRUD + 작성자 체크 |
| 6 | 댓글 · 총정리 |

---

## 주의

- JSP에서 직접 DAO를 부르지 말고, **반드시 `*.do` → Controller** 로 들어가게 할 것  
- 처리 후 새로고침 중복 방지 → **`sendRedirect`**  
- 화면만 보여 줄 때 → **`forward`**  
- Tomcat 9 이하는 `javax.servlet`이라 이 소스와 맞지 않음 → **Tomcat 10+**
