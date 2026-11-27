package com.example.board.service;

import com.example.board.dto.BoardListDto;
import com.example.board.dto.BoardRequestDto;
import com.example.board.dto.BoardResponseDto;
import com.example.board.entity.Board;
import com.example.board.repository.BoardRepository;
import java.util.ArrayList;
import java.util.List;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageImpl;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.util.StringUtils;

/**
 * Service 구현체
 *
 * DTO ↔ Entity 변환은 전부 생성자 방식:
 * - new Board(dto)
 * - new BoardResponseDto(board)
 * - new BoardListDto(board)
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
            page = boardRepository.findByTitleContainingOrContentContaining(
                    keyword, keyword, pageable);
        } else {
            page = boardRepository.findAll(pageable);
        }
        // Entity → ListDto (생성자) — for문으로 풀어서 변환
        List<BoardListDto> dtoList = new ArrayList<>();
        for (Board board : page.getContent()) {
            dtoList.add(new BoardListDto(board));
        }

        // List만 반환하면 페이지 번호·전체 개수가 사라지므로 Page로 다시 감싼다
        return new PageImpl<>(dtoList, pageable, page.getTotalElements());
    }

    @Override
    public BoardResponseDto findById(Long id) {
        Board board = getBoardOrThrow(id);
        // Entity → ResponseDto (생성자)
        return new BoardResponseDto(board);
    }

    @Override
    @Transactional
    public Long create(BoardRequestDto dto) {
        // DTO → Entity (생성자)
        Board board = new Board(dto);
        Board saved = boardRepository.save(board);
        return saved.getId();
    }

    @Override
    @Transactional
    public void update(Long id, BoardRequestDto dto) {
        Board board = getBoardOrThrow(id);
        board.update(dto);
    }

    @Override
    @Transactional
    public void delete(Long id) {
        Board board = getBoardOrThrow(id);
        boardRepository.delete(board);
    }

    private Board getBoardOrThrow(Long id) {
        return boardRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("게시글을 찾을 수 없습니다. id=" + id));
    }
}
