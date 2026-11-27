package com.example.board.dto;

import com.example.board.entity.Board;
import java.time.LocalDateTime;
import lombok.Getter;
import lombok.NoArgsConstructor;

/**
 * Response DTO — 상세 화면으로 나가는 값
 *
 * Entity → DTO 변환: 생성자 new BoardResponseDto(board) 만 사용
 */
@Getter
@NoArgsConstructor
public class BoardResponseDto {

    private Long id;
    private String title;
    private String content;
    private String author;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;

    /**
     * [생성자 방식] Entity → DTO
     * new BoardResponseDto(board)
     */
    public BoardResponseDto(Board board) {
        this.id = board.getId();
        this.title = board.getTitle();
        this.content = board.getContent();
        this.author = board.getAuthor();
        this.createdAt = board.getCreatedAt();
        this.updatedAt = board.getUpdatedAt();
    }
}
