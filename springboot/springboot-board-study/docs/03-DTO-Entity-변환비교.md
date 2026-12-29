# DTO와 Entity 변환 4가지 비교

체험 URL: `/study/dto-mapping`

## 비교 표

| 방식 | 변환 위치 | 특징 |
|------|-----------|------|
| 생성자 | 생성자 내부 | 객체 생성 시 변환 |
| 정적 생성 메서드 | from(), of() | 명시적인 변환 메서드 |
| Builder | builder() | 가독성 있는 객체 생성 |
| Mapper | 별도 클래스 | 변환 로직 분리 |

---

## 방법 1. 생성자

```java
// DTO → Entity
public Board(BoardRequestDto dto) {
    this.title = dto.getTitle();
    this.content = dto.getContent();
    this.author = dto.getAuthor();
}

// Entity → DTO
public BoardResponseDto(Board board) { ... }
```

- 장점: 단순, 한 눈에 보임  
- 단점: 필드·DTO 종류 증가 시 생성자 비대  

---

## 방법 2. 정적 팩토리 메서드

```java
public static Board from(BoardRequestDto dto) { ... }
public static BoardResponseDto from(Board board) { ... }
```

- 의미: `new` 대신 **이름 있는 생성**  
- 장점: `from`/`of`로 의도 표현, 필요 시 캐싱·하위타입 반환 가능  
- 단점: Entity/DTO에 변환 코드가 남을 수 있음  

---

## 방법 3. Builder

```java
Board.builder().title(...).content(...).author(...).build();
```

- `@Builder`(Lombok): 빌더 클래스·메서드 자동 생성  
- `build()`: 설정한 값으로 실제 객체 생성  
- 생성자와의 차이: 인자 순서보다 **필드 이름**이 드러남  

---

## 방법 4. Mapper (기본 CRUD)

```java
BoardMapper.toEntity(dto);
BoardMapper.toDto(board);
```

- 역할: 변환만 모음 → Entity/DTO가 가벼워짐  
- 직접 변환과의 차이: 책임이 한 파일에 모임  

### MapStruct 참고 (미사용, 설명만)

```java
@Mapper(componentModel = "spring")
public interface BoardMapStruct {
    Board toEntity(BoardRequestDto dto);
    BoardResponseDto toDto(Board board);
}
```

컴파일 시 구현체가 자동 생성됩니다. 이 프로젝트는 **수동 Mapper**로 학습합니다.

---

## 서비스에서 비교 실행

`BoardServiceImpl.createAndReadWithStyle` 이 `ConversionStyle`에 따라  
DTO→Entity / Entity→DTO 를 바꿔 가며 **같은 등록·조회**를 수행합니다.
