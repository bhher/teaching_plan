# springboot-board-study1

`springboot-board-study`의 **생성자 변환만** 남긴 깔끔한 CRUD 게시판입니다.

| 원본 (study) | 이 프로젝트 (study1) |
|--------------|----------------------|
| 변환 4가지 + 비교 페이지 | **생성자 1가지만** |
| Mapper / from / Builder | 제거 |
| 학습용 코드 많음 | 실습용으로 단순 |

## 변환 규칙 (이것만)

```java
// 등록: DTO → Entity
Board board = new Board(dto);

// 상세: Entity → DTO
return new BoardResponseDto(board);

// 목록: Entity → ListDto
return page.map(BoardListDto::new);  // == new BoardListDto(board)
```

## 실행

1. MySQL DB `board_study` 생성 (`db/schema.sql`)
2. `application.properties` 계정/비밀번호 수정
3. `SpringbootBoardStudyApplication` 실행
4. http://localhost:8080/boards

```bash
cd springboot/springboot-board-study1
.\gradlew.bat bootRun
```

## 패키지

```
controller/   BoardController, HomeController, GlobalExceptionHandler
service/      BoardService, BoardServiceImpl
repository/   BoardRepository
entity/       Board          ← new Board(dto)
dto/          Request / Response / ListDto  ← new XxxDto(board)
```

Mapper 패키지 없음. Study(DTO 비교) 페이지 없음.
