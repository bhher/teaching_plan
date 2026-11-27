package com.example.board.dto;

import com.example.board.entity.Board;
import java.time.LocalDateTime;
import lombok.Getter;
import lombok.NoArgsConstructor;

/**
 * 목록용 DTO (내용 전체는 빼서 가볍게)
 *
 * Entity → DTO: 생성자 new BoardListDto(board)
 */
@Getter
@NoArgsConstructor
public class BoardListDto {

    private Long id;
    private String title;
    private String author;
    private LocalDateTime createdAt;

    /**
     * [생성자 방식] Entity → 목록 DTO
     */
    public BoardListDto(Board board) {
        this.id = board.getId();
        this.title = board.getTitle();
        this.author = board.getAuthor();
        this.createdAt = board.getCreatedAt();
    }
}
