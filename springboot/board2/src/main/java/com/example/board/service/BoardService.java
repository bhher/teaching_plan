package com.example.board.service;

import com.example.board.dto.BoardFormDto;
import com.example.board.entity.Board;
import com.example.board.repository.BoardRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

/**
 * [파일 역할] 비즈니스 로직 담당 (Service)
 *
 * - @Service : 스프링이 이 클래스를 Bean 으로 등록
 * - @RequiredArgsConstructor : final 필드를 받는 생성자를 자동 생성 → 생성자 주입
 * - @Transactional(readOnly = true) : 기본은 "읽기 전용" 트랜잭션.
 *   데이터를 바꾸는 메서드에만 @Transactional 을 따로 붙입니다.
 */
@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class BoardService {

    private final BoardRepository boardRepository;

    /** 한 페이지에 보여줄 글 개수 */
    private static final int PAGE_SIZE = 10;

    /**
     * 목록 조회 + 검색 + 페이징 (keyword 가 비어 있으면 전체 조회)
     * searchType : title(제목) / writer(작성자) / content(내용) / all(제목+작성자)
     * page       : 0부터 시작하는 페이지 번호
     */
    public Page<Board> search(String searchType, String keyword, int page) {
        Pageable pageable = PageRequest.of(Math.max(page, 0), PAGE_SIZE);
        if (keyword == null || keyword.isBlank()) {
            return boardRepository.findAllByOrderByIdDesc(pageable);
        }
        String k = keyword.trim();
        if ("writer".equals(searchType)) {
            return boardRepository.findByWriterContainingOrderByIdDesc(k, pageable);
        }
        if ("content".equals(searchType)) {
            return boardRepository.findByContentContainingOrderByIdDesc(k, pageable);
        }
        if ("all".equals(searchType)) {
            return boardRepository.findByTitleContainingOrWriterContainingOrderByIdDesc(k, k, pageable);
        }
        return boardRepository.findByTitleContainingOrderByIdDesc(k, pageable);
    }

    /** 상세 조회 + 조회수 증가 (변경이 일어나므로 쓰기 트랜잭션) */
    @Transactional
    public Board getBoardAndIncreaseView(Long id) {
        Board board = getBoard(id);
        board.increaseViewCount(); // 변경 감지(Dirty Checking)로 자동 UPDATE
        return board;
    }

    /** 단건 조회 (조회수 증가 없음) - 수정 화면 등에서 사용 */
    public Board getBoard(Long id) {
        return boardRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "존재하지 않는 게시글입니다. (id=" + id + ")"));
    }

    /** 글 등록 : 저장된 글의 id 반환 */
    @Transactional
    public Long create(BoardFormDto dto) {
        Board board = new Board(dto.getTitle(), dto.getWriter(), dto.getContent());
        return boardRepository.save(board).getId();
    }

    /** 글 수정 : 제목/내용만 변경 */
    @Transactional
    public void update(Long id, BoardFormDto dto) {
        Board board = getBoard(id);
        board.update(dto.getTitle(), dto.getContent());
    }

    /** 글 삭제 */
    @Transactional
    public void delete(Long id) {
        Board board = getBoard(id); // 없으면 404
        boardRepository.delete(board);
    }
}
