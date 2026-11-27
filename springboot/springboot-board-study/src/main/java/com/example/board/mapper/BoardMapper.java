package com.example.board.mapper;

import com.example.board.dto.BoardListDto;
import com.example.board.dto.BoardRequestDto;
import com.example.board.dto.BoardResponseDto;
import com.example.board.entity.Board;

/**
 * ============================================================
 * [방법 4] Mapper 방식 — 변환 전용 클래스
 * ============================================================
 *
 * [역할]
 * - DTO ↔ Entity 변환 코드만 모아 둔다.
 * - Entity/DTO 클래스가 서로 너무 많이 의존하지 않게 한다.
 *
 * [Entity/DTO 안에 변환을 두는 방식과의 차이]
 * - 생성자/from/builder를 Entity·DTO에 쓰면: 변환 위치가 흩어지거나 도메인 객체가 비대해질 수 있음
 * - Mapper: "변환" 책임이 한 곳에 모임 → 유지보수·테스트가 쉬움
 *
 * [MapStruct 참고]
 * MapStruct는 인터페이스에 메서드만 선언하면 컴파일 시 구현체를 자동 생성한다.
 * 예)
 *   @Mapper(componentModel = "spring")
 *   public interface BoardMapStruct {
 *       Board toEntity(BoardRequestDto dto);
 *       BoardResponseDto toDto(Board board);
 *   }
 * 이 프로젝트는 학습을 위해 "직접 작성한 Mapper"로 실행한다.
 *
 * 실제 CRUD 기본 경로는 이 Mapper를 사용한다.
 */
public final class BoardMapper {

    private BoardMapper() {
        // 유틸 클래스 — 인스턴스 생성 방지
    }

    /**
     * DTO → Entity
     * 등록 시 Request DTO를 테이블에 저장할 Entity로 바꾼다.
     */
    public static Board toEntity(BoardRequestDto dto) {
        // DTO → Entity 변환 (Mapper)
        return Board.builder()
                .title(dto.getTitle())
                .content(dto.getContent())
                .author(dto.getAuthor())
                .build();
    }

    /**
     * Entity → Response DTO
     * DB에서 꺼낸 Entity를 화면에 줄 상세 DTO로 바꾼다.
     */
    public static BoardResponseDto toDto(Board board) {
        // Entity → DTO 변환 (Mapper)
        return BoardResponseDto.builder()
                .id(board.getId())
                .title(board.getTitle())
                .content(board.getContent())
                .author(board.getAuthor())
                .createdAt(board.getCreatedAt())
                .updatedAt(board.getUpdatedAt())
                .build();
    }

    /** Entity → 목록 DTO */
    public static BoardListDto toListDto(Board board) {
        return BoardListDto.from(board);
    }
}
