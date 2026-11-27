package com.example.board.service;

import com.example.board.dto.BoardListDto;
import com.example.board.dto.BoardRequestDto;
import com.example.board.dto.BoardResponseDto;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

/**
 * Service 인터페이스
 */
public interface BoardService {

    Page<BoardListDto> findList(String keyword, Pageable pageable);

    BoardResponseDto findById(Long id);

    Long create(BoardRequestDto dto);

    void update(Long id, BoardRequestDto dto);

    void delete(Long id);
}
