# springboot-board-study

Spring Boot 입문자용 **CRUD 게시판 + DTO/Entity 변환 학습** 프로젝트입니다.

- Java 17 · Spring Boot 3.4 · Gradle  
- Spring Web · Data JPA · Validation · Thymeleaf · MySQL · Lombok · Bootstrap 5  

목표: 화면이 돌아가는 것을 넘어, **계층 역할**과 **데이터가 흐르는 경로**, **DTO↔Entity 변환 4가지**를 이해합니다.

---

## 1. 단계별 실행 방법

### ① MySQL DB 생성

`db/schema.sql` 실행 또는:

```sql
CREATE DATABASE IF NOT EXISTS board_study
  DEFAULT CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;
```

### ② DB 계정 맞추기

`src/main/resources/application.properties`

```properties
spring.datasource.username=root
spring.datasource.password=1234   # 본인 비밀번호로 변경
```

### ③ 실행

IntelliJ에서 `SpringbootBoardStudyApplication` 실행  
또는 (Gradle Wrapper jar가 있는 경우):

```bash
cd springboot/springboot-board-study
./gradlew bootRun
```

IDE에서 Gradle import 후 `bootRun` 해도 됩니다.

### ④ 브라우저

| URL | 설명 |
|-----|------|
| http://localhost:8080/boards | 목록·검색·페이징 |
| http://localhost:8080/boards/new | 등록 |
| http://localhost:8080/study/dto-mapping | **DTO 변환 4가지 비교·체험** |

---

## 2. 패키지 / 계층 구조

```
com.example.board
├── controller   ← HTTP 요청, Model, Redirect
├── service      ← 비즈니스 로직, @Transactional, DTO↔Entity
├── repository   ← JPA DB 접근
├── entity       ← 테이블 매핑 (Board)
├── dto          ← Request / Response / List
└── mapper       ← 변환 전용 (기본 CRUD가 사용)
```

자세한 설명 → [docs/01-계층별-역할.md](./docs/01-계층별-역할.md)

---

## 3. 데이터 흐름

### 등록

```
사용자 입력
→ Thymeleaf form (th:object / th:field)
→ BoardController (@Valid BoardRequestDto)
→ BoardService.create
→ BoardMapper.toEntity  (DTO → Entity)
→ BoardRepository.save
→ MySQL INSERT
→ redirect:/boards/{id} + Flash 메시지
```

### 조회

```
MySQL
→ Repository.findById → Optional<Board>
→ BoardMapper.toDto    (Entity → ResponseDto)
→ Controller Model
→ detail.html (th:text)
```

→ [docs/02-데이터흐름.md](./docs/02-데이터흐름.md)

---

## 4. DTO ↔ Entity 변환 4가지

| 방식 | 위치 | 특징 |
|------|------|------|
| 생성자 | `new Board(dto)` / `new BoardResponseDto(board)` | 생성 시 변환 |
| 정적 메서드 | `Board.from` / `BoardResponseDto.from` | 이름 있는 변환 |
| Builder | `Board.toEntity` / `fromBuilder` | 가독성 |
| Mapper | `BoardMapper` | 변환 분리 (**실 CRUD 기본**) |

학습 페이지에서 같은 등록·조회를 방식으로 바꿔 실행할 수 있습니다.  
→ [docs/03-DTO-Entity-변환비교.md](./docs/03-DTO-Entity-변환비교.md)

---

## 5. 주요 학습 문서

| 문서 | 내용 |
|------|------|
| [docs/01-계층별-역할.md](./docs/01-계층별-역할.md) | Controller~DTO, Redirect/Forward, Optional |
| [docs/02-데이터흐름.md](./docs/02-데이터흐름.md) | 등록/조회 코드 경로 |
| [docs/03-DTO-Entity-변환비교.md](./docs/03-DTO-Entity-변환비교.md) | 4가지 + MapStruct 참고 |
| [docs/04-Thymeleaf-문법.md](./docs/04-Thymeleaf-문법.md) | th:text, each, field 등 |
| [docs/05-MySQL-연동.md](./docs/05-MySQL-연동.md) | application.properties 설명 |
| [docs/06-실습문제.md](./docs/06-실습문제.md) | 문제 10개 |
| [docs/07-실습문제-정답.md](./docs/07-실습문제-정답.md) | 정답·강사 포인트 |

---

## 6. 기능 체크리스트

- [x] 목록 / 상세 / 등록 / 수정 / 삭제  
- [x] 제목·내용 검색  
- [x] 페이징  
- [x] `@Valid` 입력 검증  
- [x] 삭제 confirm  
- [x] 등록·수정 Flash 메시지  
- [x] Entity를 Controller에 직접 노출하지 않음 (DTO만)  

---

## 7. 기본 계정 안내

기본 비밀번호 `1234`는 **교육용 예시**입니다. 본인 MySQL에 맞게 바꾸세요.
