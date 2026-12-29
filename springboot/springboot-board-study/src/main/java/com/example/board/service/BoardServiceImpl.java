package com.example.board.service;

import com.example.board.dto.BoardListDto;
import com.example.board.dto.BoardRequestDto;
import com.example.board.dto.BoardResponseDto;
import com.example.board.entity.Board;
import com.example.board.mapper.BoardMapper;
import com.example.board.repository.BoardRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.util.StringUtils;

/**
 * ============================================================
 * Service 구현체 — 비즈니스 로직 처리
 * ============================================================
 *
 * [역할]
 * 1) Repository 호출 (DB 입출력)
 * 2) DTO ↔ Entity 변환
 * 3) "글이 없으면 예외" 같은 업무 규칙
 *
 * [@Transactional]
 * - 메서드 안의 DB 작업을 하나의 작업 단위(트랜잭션)로 묶는다.
 * - 중간에 예외가 나면 이전 DB 변경을 되돌린다(rollback).
 * - readOnly = true : 조회만 할 때 성능·안전에 도움 (쓰기 금지 힌트)
 *
 * [@RequiredArgsConstructor]
 * - final 필드용 생성자를 Lombok이 만든다 → 생성자 주입
 */
@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class BoardServiceImpl implements BoardService {

    private final BoardRepository boardRepository;

    @Override
    public Page<BoardListDto> findList(String keyword, Pageable pageable) {
        Page<Board> page;
        if (StringUtils.hasText(keyword)) {
            // 제목 또는 내용 검색
            page = boardRepository.findByTitleContainingOrContentContaining(
                    keyword, keyword, pageable);
        } else {
            page = boardRepository.findAll(pageable);
        }
        // Entity 페이지 → DTO 페이지 (각 행을 ListDto로 변환)
        return page.map(BoardMapper::toListDto);
    }

    @Override
    public BoardResponseDto findById(Long id) {
        Board board = getBoardOrThrow(id);
        // Entity → Response DTO (기본: Mapper)
        return BoardMapper.toDto(board);
    }

    /**
     * 게시글 등록
     * 흐름: RequestDTO → (Mapper) Entity → Repository.save → DB INSERT
     */
    @Override
    @Transactional // 쓰기이므로 readOnly 해제
    public Long create(BoardRequestDto dto) {
        // DTO → Entity 변환 (방법 4 Mapper)
        Board board = BoardMapper.toEntity(dto);
        Board saved = boardRepository.save(board);
        return saved.getId();
    }

    @Override
    @Transactional
    public void update(Long id, BoardRequestDto dto) {
        Board board = getBoardOrThrow(id);
        // 영속 상태 Entity의 필드만 변경 → 트랜잭션 종료 시 UPDATE
        board.update(dto);
    }

    @Override
    @Transactional
    public void delete(Long id) {
        Board board = getBoardOrThrow(id);
        boardRepository.delete(board);
    }

    /**
     * ============================================================
     * 학습용: 4가지 변환으로 "등록 + 조회"를 동일하게 수행
     * ============================================================
     */
    @Override
    @Transactional
    public BoardResponseDto createAndReadWithStyle(BoardRequestDto dto, ConversionStyle style) {
        Board board;

        // ----- DTO → Entity (방식별) -----
        switch (style) {
            case CONSTRUCTOR -> {
                // 방법 1: 생성자
                board = new Board(dto);
            }
            case STATIC_FACTORY -> {
                // 방법 2: 정적 팩토리
                board = Board.from(dto);
            }
            case BUILDER -> {
                // 방법 3: Builder
                board = Board.toEntity(dto);
            }
            case MAPPER -> {
                // 방법 4: Mapper
                board = BoardMapper.toEntity(dto);
            }
            default -> throw new IllegalArgumentException("알 수 없는 변환 방식");
        }

        Board saved = boardRepository.save(board);

        // ----- Entity → DTO (방식별) -----
        return switch (style) {
            case CONSTRUCTOR -> new BoardResponseDto(saved);          // 방법 1
            case STATIC_FACTORY -> BoardResponseDto.from(saved);      // 방법 2
            case BUILDER -> BoardResponseDto.fromBuilder(saved);      // 방법 3
            case MAPPER -> BoardMapper.toDto(saved);                  // 방법 4
        };
    }

    /** Optional 사용 예: 없으면 예외 */
    private Board getBoardOrThrow(Long id) {
        return boardRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("게시글을 찾을 수 없습니다. id=" + id));
    }
}
