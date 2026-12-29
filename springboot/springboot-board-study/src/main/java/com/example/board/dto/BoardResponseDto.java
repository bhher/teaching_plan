package com.example.board.dto;

import com.example.board.entity.Board;
import java.time.LocalDateTime;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;

/**
 * ============================================================
 * Response DTO — 서버가 화면에 "보여주는" 상세 데이터
 * ============================================================
 *
 * [역할]
 * - 상세 조회 결과를 Thymeleaf에 전달할 때 사용
 * - Entity를 직접 넘기지 않고, 필요한 필드만 담는다
 *
 * [Entity → DTO 변환]
 * 아래 생성자 / from / builder 가 "방법 1~3"에 해당한다.
 * (방법 4 Mapper는 BoardMapper.toDto 참고)
 */
@Getter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class BoardResponseDto {

    private Long id;
    private String title;
    private String content;
    private String author;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;

    /**
     * ============================================================
     * [방법 1] 생성자 방식 — Entity → DTO
     * ============================================================
     * new BoardResponseDto(board) 로 변환
     *
     * 장점: 단순, 한눈에 복사 과정이 보임
     * 단점: 필드 추가 시 생성자 수정 필요, 여러 변환 경로가 생기면 생성자 증가
     */
    public BoardResponseDto(Board board) {
        // Entity → DTO 필드 복사
        this.id = board.getId();
        this.title = board.getTitle();
        this.content = board.getContent();
        this.author = board.getAuthor();
        this.createdAt = board.getCreatedAt();
        this.updatedAt = board.getUpdatedAt();
    }

    /**
     * ============================================================
     * [방법 2] 정적 팩토리 메서드 — Entity → DTO
     * ============================================================
     * BoardResponseDto.from(board)
     *
     * 장점: 이름(from)으로 "변환" 의도가 명확
     * 단점: DTO 클래스에 Entity 의존이 생김
     */
    public static BoardResponseDto from(Board board) {
        // Entity → DTO
        return new BoardResponseDto(
                board.getId(),
                board.getTitle(),
                board.getContent(),
                board.getAuthor(),
                board.getCreatedAt(),
                board.getUpdatedAt()
        );
    }

    /**
     * ============================================================
     * [방법 3] Builder 방식 — Entity → DTO
     * ============================================================
     * BoardResponseDto.builder()...build()
     *
     * build() : 설정된 값으로 불변에 가까운 DTO 인스턴스 생성
     */
    public static BoardResponseDto fromBuilder(Board board) {
        // Entity → DTO (Builder)
        return BoardResponseDto.builder()
                .id(board.getId())
                .title(board.getTitle())
                .content(board.getContent())
                .author(board.getAuthor())
                .createdAt(board.getCreatedAt())
                .updatedAt(board.getUpdatedAt())
                .build();
    }
}
