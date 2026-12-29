# TODO MANAGER — Spring Boot 할 일 관리 프로그램

Spring Boot 3 + JPA + Thymeleaf + MySQL + Bootstrap 5 로 만든 할 일 관리 웹사이트입니다. (로그인/회원가입 없음)

| 기능 | 설명 |
|---|---|
| 대시보드 | 전체/진행 중/완료/지연 카드, 오늘 마감, 우선순위 높음, 최근 등록, 상태별 목록 |
| 할 일 목록 | 제목·우선순위·진행 상태 검색, 마감일순/최신순 정렬, 색상 배지, **체크박스로 즉시 완료 처리** |
| 등록 / 수정 | 필수값 검사, 마감일 검사(등록 시 지난 날짜 불가), 오류 문구 표시 |
| 상세 / 삭제 | 상세 조회, 삭제 전 확인창, 없는 ID 는 404 화면 |

---

## 1. 프로젝트 폴더 구조

```
todo/
├─ pom.xml                              라이브러리(의존성) 설정
├─ mvnw, mvnw.cmd, .mvn/                Maven 설치 없이 실행하게 해 주는 Wrapper
├─ src/main/java/com/example/todo/
│  ├─ TodoApplication.java              시작점(main)
│  ├─ controller/TodoController.java    URL 처리, 화면 선택
│  ├─ service/TodoService.java          비즈니스 로직 (검색, 등록, 수정, 삭제, 체크)
│  ├─ repository/TodoRepository.java    DB 접근 (JPA)
│  ├─ entity/
│  │  ├─ Todo.java                      todos 테이블과 연결되는 Entity
│  │  ├─ Priority.java                  우선순위 enum (높음/보통/낮음)
│  │  ├─ TodoStatus.java                진행 상태 enum (대기/진행 중/완료)
│  │  └─ DueState.java                  마감 상태 enum (완료/지연/오늘 마감/정상)
│  ├─ dto/TodoDto.java                  입력값 + 검증 규칙 (등록/수정 폼)
│  └─ config/SampleDataLoader.java      연습용 샘플 데이터 8개 자동 등록
├─ src/main/resources/
│  ├─ application.properties            DB 연결, JPA, Thymeleaf 설정
│  ├─ messages.properties               날짜 형식 오류 등 한글 메시지
│  ├─ static/css/style.css              파란색 포인트 스타일
│  ├─ static/js/todo-list.js            목록 체크박스 동작 (fetch)
│  └─ templates/
│     ├─ layouts/layout.html            공통 레이아웃 + 상단 메뉴 (fragment)
│     ├─ fragments/todo-items.html      대시보드용 간단 목록 조각 (fragment)
│     ├─ dashboard.html                 대시보드
│     ├─ todo/list.html                 목록
│     ├─ todo/form.html                 등록/수정 공용 폼
│     ├─ todo/detail.html               상세
│     └─ error/404.html                 없는 페이지/없는 ID 오류 화면
└─ src/test/                            자동 테스트 (H2 메모리 DB, MySQL 불필요)
```

## 2. pom.xml 의존성

| 의존성 | 하는 일 |
|---|---|
| `spring-boot-starter-web` | Controller, 내장 Tomcat |
| `spring-boot-starter-thymeleaf` | HTML 템플릿 엔진 |
| `spring-boot-starter-data-jpa` | JPA + Hibernate (SQL 을 직접 안 써도 됨) |
| `spring-boot-starter-validation` | `@NotBlank`, `@NotNull` 같은 입력 검증 |
| `mysql-connector-j` | MySQL 접속 드라이버 |
| `lombok` | `@Getter`, `@RequiredArgsConstructor` 등으로 반복 코드 제거 |
| `h2` (test 전용) | 자동 테스트용 메모리 DB. 실제 실행에는 쓰이지 않음 |

Java 17, Spring Boot 3.4.2, Maven 기준입니다.

## 3. application.properties 핵심 설정

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/todo_db?...characterEncoding=UTF-8
spring.datasource.username=root
spring.datasource.password=1234        # ← 본인 MySQL 비밀번호로 바꾸세요
spring.jpa.hibernate.ddl-auto=update   # todos 테이블이 없으면 앱 실행 시 자동 생성
spring.jpa.show-sql=true               # 실행되는 SQL 을 콘솔에 출력 (학습용)
spring.thymeleaf.cache=false           # HTML 수정이 바로 반영
todo.sample-data=true                  # 비어 있을 때 샘플 8개 등록 (필요 없으면 false)
```

## 4. MySQL 데이터베이스 생성 SQL

**데이터베이스만 먼저 만들면 됩니다.** (테이블은 JPA 가 자동 생성)

```sql
CREATE DATABASE todo_db DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci;
```

참고: JPA 가 만드는 `todos` 테이블과 같은 구조입니다. (직접 만들고 싶을 때)

```sql
USE todo_db;

CREATE TABLE todos (
    id          BIGINT       NOT NULL AUTO_INCREMENT PRIMARY KEY,
    title       VARCHAR(200) NOT NULL,
    description TEXT,
    due_date    DATE         NOT NULL,
    priority    VARCHAR(20)  NOT NULL,   -- HIGH / MEDIUM / LOW
    status      VARCHAR(20)  NOT NULL,   -- PENDING / IN_PROGRESS / DONE
    created_at  DATETIME(6)  NOT NULL,
    updated_at  DATETIME(6)
);
```

## 5. 실행 및 테스트 방법

```bash
cd springboot/todo
./mvnw spring-boot:run          # Windows: mvnw.cmd spring-boot:run
```

IntelliJ/STS 에서는 `TodoApplication` 을 열어 `main` 을 실행해도 됩니다. (Lombok 사용 시 Annotation Processing 활성화)
브라우저에서 http://localhost:8080 을 엽니다.

### 화면 확인 순서

| 확인할 것 | 방법 |
|---|---|
| 대시보드 | http://localhost:8080 — 샘플 데이터로 카드와 목록이 채워져 있음 |
| 등록 | 상단 [할 일 등록] → 제목을 비우고 [등록] → 오류 문구 확인 → 정상 입력 후 등록 |
| 마감일 검사 | 등록 화면에서 마감일을 어제 날짜로 직접 입력하고 [등록] → "마감일은 오늘 이후 날짜로 선택해 주세요." 확인 |
| 검색 | 목록에서 제목 / 우선순위 / 진행 상태를 고르고 [검색] |
| 정렬 | 정렬 선택(최신 등록순 / 마감일 빠른 순 / 느린 순) 후 [검색] |
| 체크박스 | 목록 맨 앞 체크박스 클릭 → 배지가 [완료]로 바뀜 → F5 새로고침해도 유지, 체크 해제 → [진행 중] |
| 상세 / 수정 | 목록의 제목 클릭 → [수정] → 값 변경 후 [수정 완료] |
| 삭제 | [삭제] → 확인창에서 [확인] |
| 404 | http://localhost:8080/todos/9999 |

### 자동 테스트 (MySQL 없이 실행됨)

```bash
./mvnw test
```

등록·검증·검색·정렬·체크박스·수정·삭제·404 까지 13개 시나리오를 확인합니다.

---

## 6. 파일별 역할과 코드 설명

### Entity — `entity/Todo.java`
- `@Entity @Table(name = "todos")` : 이 클래스가 `todos` 테이블의 한 행입니다.
- `@Enumerated(EnumType.STRING)` : `Priority`, `TodoStatus` 를 숫자(0,1,2)가 아닌 **글자(HIGH 등)** 로 저장 → DB 를 열어 봐도 읽기 쉽고, enum 순서를 바꿔도 안전합니다.
- `@PrePersist` / `@PreUpdate` : 저장/수정 직전에 `created_at`, `updated_at` 을 자동으로 채웁니다.
- `getDueState()` : **DB 에 저장하지 않고** 그때그때 계산합니다.
  1. 완료 → `완료` 2. 마감일 < 오늘 → `지연` 3. 마감일 = 오늘 → `오늘 마감` 4. 그 외 → `정상`
  (그래서 하루가 지나면 별도 작업 없이 `오늘 마감` → `지연` 으로 바뀝니다.)
- Setter 가 없고 `update()`, `changeStatus()` 로만 값을 바꿉니다.

### Enum — `Priority`, `TodoStatus`, `DueState`
각 값에 **한글 이름(label)** 과 **배지 색상 클래스(badgeClass)** 를 함께 들고 있어서, HTML 에서 `th:text="${todo.priority.label}"`, `th:classappend="${todo.priority.badgeClass}"` 만으로 색상 배지가 만들어집니다.

| 우선순위 | 색 | 진행 상태 | 색 |
|---|---|---|---|
| 높음 | 빨강 | 대기 | 회색 |
| 보통 | 노랑 | 진행 중 | 파랑 |
| 낮음 | 초록 | 완료 | 초록 |

### DTO — `dto/TodoDto.java`
- 폼 입력값을 담는 객체이며 **검증 규칙**이 여기에 있습니다.
- 제목 `@NotBlank` + 200자 이내, 마감일 `@NotNull`, 우선순위·상태 `@NotNull`, 내용 5000자 이내.
- `StatusResult` : 체크박스를 누른 뒤 서버가 화면(JavaScript)에 돌려주는 JSON 입니다.

### Repository — `repository/TodoRepository.java`
- `JpaRepository` 상속만으로 저장·조회·삭제가 제공됩니다.
- `search(...)` : 제목·우선순위·상태·지연 조건을 한 번에 처리하는 JPQL.
  "전체" 는 **모든 값을 목록으로 넘기는 방식** (`priority in :priorities`)이라 null 처리 없이 단순합니다.
- `findTop5By...`, `countBy...` : 메서드 이름만으로 SQL 이 자동 생성되는 쿼리 메서드(대시보드용).

### Service — `service/TodoService.java`
- `search()` : 검색어/우선순위/상태/정렬을 받아 Repository 호출. 정렬은 `Sort` 로 변환합니다.
- `create()`, `update()`, `delete()` : 데이터 변경은 `@Transactional`. `update()` 는 조회한 Entity 를 바꾸기만 하면 **변경 감지**로 자동 UPDATE 됩니다.
- `changeDone(id, checked)` : 체크 → `DONE`, 해제 → `IN_PROGRESS`.
- `getTodo(id)` : 없는 ID 면 `ResponseStatusException(404)` → `error/404.html` 이 보입니다.

### Controller — `controller/TodoController.java`

| URL | 메서드 | 동작 |
|---|---|---|
| `GET /` | dashboard | 대시보드 |
| `GET /todos` | list | 목록 + 검색 + 정렬 |
| `GET /todos/new`, `POST /todos` | createForm, create | 등록 |
| `GET /todos/{id}` | detail | 상세 |
| `GET/POST /todos/{id}/edit` | editForm, edit | 수정 |
| `POST /todos/{id}/delete` | delete | 삭제 (GET 삭제는 위험하므로 POST) |
| `POST /todos/{id}/toggle` | toggle | 체크박스 (JSON 응답) |

- `@Valid` + `BindingResult` : 검증 실패 시 폼으로 되돌아가 오류 문구를 보여 줍니다.
- `checkDueDate()` : 등록할 때 지난 날짜는 거부. 수정할 때는 **마감일을 바꿀 때만** 검사합니다. (이미 지연된 할 일의 제목만 고치는 것은 가능)
- 등록/수정/삭제 후에는 **redirect** 하고 `RedirectAttributes` 로 안내 메시지를 한 번만 보여 줍니다. (새로고침 시 중복 등록 방지)

### Thymeleaf
- `layouts/layout.html` : 상단 메뉴, 안내 메시지, Bootstrap 로드. `layout(title, content, menu)` 로 각 페이지를 끼워 넣고 `menu` 값으로 현재 메뉴를 강조합니다.
- `fragments/todo-items.html` : 대시보드의 6개 목록이 같은 모양이라 조각 하나(`miniList`)를 재사용합니다.
- `todo/form.html` : `isEdit` 값 하나로 등록/수정 화면을 함께 사용합니다. `novalidate` 로 브라우저 기본 검증을 끄고 서버 검증 문구를 보여 줍니다.
- `todo/list.html` : 검색 폼은 **GET** 방식이라 조건이 주소에 남아 새로고침해도 유지됩니다.

### 체크박스 — `static/js/todo-list.js`
1. 체크박스 `change` 이벤트 발생
2. `fetch('/todos/{id}/toggle?checked=true', { method: 'POST' })` 로 서버에 알림
3. 서버가 DB 에 저장하고 변경 결과(JSON) 응답
4. JavaScript 가 그 줄의 **배지·취소선·지연 배경**만 바꿈 (페이지 이동/새로고침 없음)

실패하면 체크 상태를 되돌리고 안내창을 띄웁니다.

### CSS — `static/css/style.css`
- Bootstrap 의 변수(`--bs-primary` 등)를 덮어써서 기본 파란색을 `#2563eb` 로 바꿨습니다. 버튼은 `--bs-btn-*` 변수를 따로 지정해야 바뀝니다.
- `.stat-card`(통계 카드), `.panel-card`(카드 공통), `.badge-today`(주황 배지, Bootstrap 에 주황이 없어 직접 정의), `.row-overdue`(지연 줄 배경) 등.

---

## 7. 자주 막히는 곳

| 증상 | 해결 |
|---|---|
| `Unknown database 'todo_db'` | 4번 SQL 로 DB 먼저 생성 |
| `Access denied for user 'root'` | `application.properties` 의 비밀번호 확인 |
| 한글이 `???` 로 보임 | DB 를 `utf8mb4` 로 만들었는지, JDBC URL 에 `characterEncoding=UTF-8` 이 있는지 확인 |
| 스타일이 깨짐 | 인터넷 연결 확인 (Bootstrap 을 CDN 으로 불러옴) |
| 샘플 데이터가 필요 없음 | `todo.sample-data=false` |
| 샘플 데이터를 다시 만들고 싶음 | `DELETE FROM todos;` 후 앱 재시작 |
