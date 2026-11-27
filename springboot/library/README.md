# My Library - 도서 관리 시스템 (초급)

도서 등록부터 **대여 · 반납**까지 관리하는 가장 단순한 형태의 Spring Boot 웹 프로젝트입니다.
(로그인 / 회원별 대여 이력 / 대여 기간 / 연체료 / 관리자 / 이미지 업로드는 **일부러 제외**했습니다.)

| 항목 | 내용 |
|---|---|
| 언어 / 빌드 | Java 17, **Gradle** |
| 프레임워크 | Spring Boot 3.4.2 (Web, Thymeleaf, Data JPA, Validation) |
| DB | MySQL 8 |
| 화면 | Thymeleaf + Bootstrap 5 (CDN) |
| 기타 | Lombok |

## 1. 실행 방법

### 1) MySQL 준비
MySQL 이 켜져 있으면 DB 는 앱이 알아서 만듭니다. (`createDatabaseIfNotExist=true`)
직접 만들고 싶다면 `db/schema.sql` 을 실행하세요.

```sql
CREATE DATABASE IF NOT EXISTS library_db DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

### 2) 접속 정보 확인
`src/main/resources/application.properties` 의 비밀번호를 본인 MySQL 에 맞게 고치세요.

```properties
spring.datasource.username=root
spring.datasource.password=1234
```

### 3) 실행

```powershell
.\gradlew.bat bootRun        # Windows
# ./gradlew bootRun          # macOS / Linux (gradlew 실행 파일이 없으면 gradle wrapper 로 생성)
```

브라우저에서 <http://localhost:8080> 접속 → 자동으로 `/books` 로 이동합니다.
처음 실행하면 연습용 샘플 도서 8권이 들어갑니다. (끄려면 `library.sample-data=false`)

> 8080 포트가 사용 중이면: `.\gradlew.bat bootRun --args="--server.port=8099"`

### 4) 테스트 (MySQL 없이도 가능 - 메모리 DB H2 사용)

```powershell
.\gradlew.bat test
```

## 2. 폴더 구조

```
library
├─ build.gradle                      의존성 / 빌드 설정
├─ db/schema.sql                     MySQL 준비용 SQL
└─ src/main
   ├─ java/com/example/library
   │  ├─ LibraryApplication.java     시작 클래스 + 샘플 데이터
   │  ├─ entity/Book.java            DB 테이블(books)과 연결되는 클래스
   │  ├─ repository/BookRepository   DB 접근 (JpaRepository)
   │  ├─ service/BookService         업무 규칙(대여/반납 등)
   │  └─ controller/
   │     ├─ BookController           주소(URL) 처리
   │     └─ HomeController           / → /books
   └─ resources
      ├─ application.properties      DB 접속 / JPA 설정
      ├─ static/css/style.css        추가 스타일
      └─ templates
         ├─ layouts/layout.html      공통 레이아웃(메뉴, 알림창)
         ├─ books/list.html          목록 + 검색 + 통계
         ├─ books/form.html          등록 / 수정 (공용)
         ├─ books/detail.html        상세
         └─ error/404.html           없는 도서/주소
```

## 3. 주소(URL) 표

| 기능 | 방식 | 주소 | 결과 |
|---|---|---|---|
| 목록 | GET | `/books` | 목록 화면 |
| 검색 | GET | `/books/search?keyword=...` | 제목 또는 저자 검색 (검색어 없으면 전체) |
| 등록 화면 | GET | `/books/new` | 입력 폼 |
| 등록 처리 | POST | `/books` | 저장 후 목록으로 |
| 상세 | GET | `/books/{id}` | 상세 화면 |
| 수정 화면 | GET | `/books/edit/{id}` | 기존 값이 채워진 폼 |
| 수정 처리 | POST | `/books/update/{id}` | 저장 후 상세로 |
| 삭제 | POST | `/books/delete/{id}` | 삭제 후 목록으로 (확인 창) |
| 대여 | POST | `/books/borrow/{id}` | 대여 가능 → 대여 중 |
| 반납 | POST | `/books/return/{id}` | 대여 중 → 대여 가능 |

## 4. 요청이 처리되는 흐름 (MVC)

```
브라우저 ──URL──▶ Controller ──▶ Service ──▶ Repository ──▶ MySQL(books)
                      │              │            │
                      ▼              ▼            ▼
                 Model 에 담기   업무 규칙/트랜잭션   SQL 자동 생성(JPA)
                      │
                      ▼
                  Thymeleaf(HTML) ──▶ 브라우저
```

- **Controller** : 주소를 받고, 결과를 화면(Model)에 전달만 합니다.
- **Service** : "이미 대여 중이면 다시 대여할 수 없다" 같은 **규칙**을 담당합니다.
- **Repository** : `JpaRepository` 를 상속만 하면 저장/조회/삭제 SQL 이 자동 제공됩니다.

## 5. 학습 포인트 → 코드 위치

| 배울 내용 | 어디서 볼까 |
|---|---|
| Entity 와 테이블 연결 | `Book.java` (`@Entity`, `@Table`, `@Id`, `@GeneratedValue`) |
| JpaRepository CRUD | `BookRepository` + `BookService` (`save`, `findById`, `deleteById`) |
| 메서드 이름으로 쿼리 만들기 | `findByTitleContainingIgnoreCaseOrAuthorContaining...`, `countByAvailable` |
| Boolean 으로 상태 관리 | `Book.available`, `BookService.borrow / giveBack` |
| 수정은 값만 바꾸면 자동 UPDATE | `BookService.update` (더티 체킹, `@Transactional`) |
| 입력값 검증 | `Book` 의 `@NotBlank`, `@Size`, `@Pattern` + `form.html` 의 `th:errors` |
| 등록 후 새로고침 중복 방지 | `redirect:` + `RedirectAttributes` (PRG 패턴) |
| 화면 반복 / 조건 | `list.html` 의 `th:each`, `th:if`, `th:unless` |
| 공통 레이아웃 | `layouts/layout.html` 의 `th:fragment` |

## 6. 이렇게 확장해 보세요 (실습 과제)

1. **대여 중인 도서는 삭제할 수 없게** 만들기 (`BookService.delete` 에서 `IllegalStateException`)
2. 목록에서 **대여 가능 도서만 보기** 필터 추가 (`findByAvailable`)
3. 도서에 **대여자 이름** 컬럼 추가 (대여 시 입력, 반납 시 비우기)
4. 목록에 **페이징** 추가 (`Pageable`)
5. ISBN **중복 등록 방지** (`existsByIsbn`)
