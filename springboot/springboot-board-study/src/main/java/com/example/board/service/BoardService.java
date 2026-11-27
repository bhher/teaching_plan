package com.example.board.service;

import com.example.board.dto.BoardListDto;
import com.example.board.dto.BoardRequestDto;
import com.example.board.dto.BoardResponseDto;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

/**
 * ============================================================
 * Service 인터페이스 — 비즈니스 로직의 "계약"
 * ============================================================
 *
 * Controller는 이 인터페이스만 의존한다 (구현체 BoardServiceImpl).
 * 교육용으로 인터페이스/구현을 나누어 "역할 분리"를 보여 준다.
 */
public interface BoardService {

    /** 목록 + 검색 + 페이징 (기본은 Mapper로 Entity→DTO) */
    Page<BoardListDto> findList(String keyword, Pageable pageable);

    /** 상세 조회 (기본 Mapper) */
    BoardResponseDto findById(Long id);

    /** 등록 (기본 Mapper: DTO→Entity) */
    Long create(BoardRequestDto dto);

    /** 수정 */
    void update(Long id, BoardRequestDto dto);

    /** 삭제 */
    void delete(Long id);

    /**
     * 학습용: 지정한 변환 방식으로 등록 후, 같은 방식으로 조회 DTO를 만든다.
     * 4가지 변환을 동일 기능으로 비교하기 위함.
     */
    BoardResponseDto createAndReadWithStyle(BoardRequestDto dto, ConversionStyle style);
}
