# MY BOARD (Spring Boot + Thymeleaf + Bootstrap 5)

Maven / Java 17 / Spring Boot 3.4.2 / JPA / MySQL 8

## 1. DB 준비 (MySQL)

```sql
CREATE DATABASE board_db DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci;
```

`board` 테이블은 `ddl-auto=update` 설정으로 **앱 실행 시 자동 생성**됩니다.
참고용 DDL:

```sql
CREATE TABLE board (
  id         BIGINT AUTO_INCREMENT PRIMARY KEY,
  title      VARCHAR(200) NOT NULL,
  writer     VARCHAR(50)  NOT NULL,
  content    TEXT         NOT NULL,
  view_count INT          NOT NULL DEFAULT 0,
  created_at DATETIME     NOT NULL,
  updated_at DATETIME
);
```

## 2. 설정 확인

`src/main/resources/application.properties` 의 `username` / `password` 를 본인 MySQL 계정에 맞게 수정하세요. (기본: root / 1234)

## 3. 실행

```bash
# Maven wrapper 사용 (Maven 설치 불필요)
.\mvnw.cmd spring-boot:run        # Windows
./mvnw spring-boot:run            # Mac/Linux
```

IntelliJ/STS 에서는 `BoardApplication` 을 열어 `main` 을 실행해도 됩니다. (Lombok 사용 시 Annotation Processing 활성화)

## 4. 테스트 URL

| 기능 | URL |
|------|-----|
| 목록 | http://localhost:8080/board/list |
| 글쓰기 | http://localhost:8080/board/write |
| 상세 | http://localhost:8080/board/detail/1 |
| 수정 | http://localhost:8080/board/edit/1 |
| 검색 | http://localhost:8080/board/list?searchType=title&keyword=스프링 |
| 작성자 검색 | http://localhost:8080/board/list?searchType=writer&keyword=홍길동 |
| 내용 검색 | http://localhost:8080/board/list?searchType=content&keyword=스프링 |
| 제목+작성자 검색 | http://localhost:8080/board/list?searchType=all&keyword=홍길동 |
| 페이징 (0부터) | http://localhost:8080/board/list?page=1 |
| 삭제 | 상세 화면의 [삭제] 버튼 (POST /board/delete/1) |
| 404 확인 | http://localhost:8080/board/detail/9999 |

## 5. 요청 흐름

```
브라우저 → Controller → Service → Repository → MySQL
                ↓
          Thymeleaf(html) → 브라우저
```

| 계층 | 파일 | 역할 |
|------|------|------|
| Controller | `BoardController` | URL 매핑, 화면 선택, redirect |
| Service | `BoardService` | 비즈니스 로직, 트랜잭션, 404 처리 |
| Repository | `BoardRepository` | DB 접근 (쿼리 메서드) |
| Entity | `Board` | 테이블 매핑 |
| DTO | `BoardFormDto` | 폼 입력/검증 |

## 6. 실습 문제

- [문제](docs/01-문제.md) (개념 / 코드 읽기 / 오류 / 코드 실습 28문항)
- [정답](docs/02-답.md)

## 7. 자주 나는 오류

- `Access denied for user` → application.properties 의 계정/비밀번호 확인
- `Unknown database 'board_db'` → 1번 SQL 로 DB 먼저 생성
- 한글 깨짐 → DB 를 `utf8mb4` 로 생성했는지 확인
- 포트 8080 사용 중 → `server.port=8081` 추가
