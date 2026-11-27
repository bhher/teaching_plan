package com.example.board.dto;

import com.example.board.entity.Board;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

/**
 * [파일 역할] 글쓰기/수정 화면과 컨트롤러 사이에서 입력값을 주고받는 DTO
 *
 * - Entity 와 분리하는 이유: 화면 입력용 검증 규칙(@NotBlank 등)을 Entity 에 섞지 않기 위해
 * - @Setter, @NoArgsConstructor : 스프링이 폼 값을 객체에 채워 넣을 때 필요
 * - @NotBlank : null, "", "   "(공백만) 모두 거부
 */
@Getter
@Setter
@NoArgsConstructor
public class BoardFormDto {

    @NotBlank(message = "제목을 입력해 주세요.")
    @Size(min = 2, max = 200, message = "제목은 2자 이상 200자 이내로 입력해 주세요.")
    private String title;

    @NotBlank(message = "작성자를 입력해 주세요.")
    @Size(max = 50, message = "작성자는 50자 이내로 입력해 주세요.")
    private String writer;

    @NotBlank(message = "내용을 입력해 주세요.")
    private String content;

    /** Entity → DTO 변환 (수정 화면에 기존 값을 채울 때 사용) */
    public static BoardFormDto from(Board board) {
        BoardFormDto dto = new BoardFormDto();
        dto.title = board.getTitle();
        dto.writer = board.getWriter();
        dto.content = board.getContent();
        return dto;
    }
}
