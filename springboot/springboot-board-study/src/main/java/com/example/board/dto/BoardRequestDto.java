package com.example.board.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

/**
 * ============================================================
 * Request DTO — 클라이언트가 "보내는" 데이터
 * ============================================================
 *
 * [역할]
 * - 글쓰기/수정 폼에서 넘어온 값을 담는다.
 * - Controller ↔ Service 사이에서 전달된다.
 *
 * [Entity와 분리하는 이유]
 * 1) 화면 입력 항목과 DB 컬럼이 다를 수 있음 (예: 비밀번호 확인 필드)
 * 2) Entity를 폼에 그대로 바인딩하면 원하지 않는 필드까지 바뀌는 위험 (Mass Assignment)
 * 3) 검증(@NotBlank)을 요청 전용 객체에 모아 두기 쉬움
 *
 * [Request vs Response]
 * - Request  : 사용자가 입력 → 서버로 (title, content, author)
 * - Response : 서버 → 화면 (id, createdAt 등 DB가 채운 값 포함)
 *
 * [Lombok]
 * @Getter/@Setter/@NoArgsConstructor/@AllArgsConstructor/@Builder 자동 생성
 */
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class BoardRequestDto {

    /** 제목 — 비어 있으면 안 됨 */
    @NotBlank(message = "제목을 입력해 주세요.")
    @Size(max = 200, message = "제목은 200자 이하여야 합니다.")
    private String title;

    /** 내용 */
    @NotBlank(message = "내용을 입력해 주세요.")
    private String content;

    /** 작성자 */
    @NotBlank(message = "작성자를 입력해 주세요.")
    @Size(max = 50, message = "작성자는 50자 이하여야 합니다.")
    private String author;
}
