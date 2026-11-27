package com.example.board.dto;

import com.example.board.entity.Board;
import java.time.LocalDateTime;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;

/**
 * ============================================================
 * 목록 전용 DTO
 * ============================================================
 *
 * 상세(BoardResponseDto)보다 필드가 적다.
 * 목록에서는 content 전체를 안 보여도 되므로 분리하면:
 * - 네트워크/렌더링 부담 감소
 * - "목록에 무엇을 보여줄지"가 코드로 명확해짐
 */
@Getter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class BoardListDto {

    private Long id;
    private String title;
    private String author;
    private LocalDateTime createdAt;

    /** Entity → 목록 DTO (정적 팩토리) */
    public static BoardListDto from(Board board) {
        // Entity → List DTO 변환
        return BoardListDto.builder()
                .id(board.getId())
                .title(board.getTitle())
                .author(board.getAuthor())
                .createdAt(board.getCreatedAt())
                .build();
    }
}
