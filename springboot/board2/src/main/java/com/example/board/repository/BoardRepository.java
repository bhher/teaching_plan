package com.example.board.repository;

import com.example.board.entity.Board;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;

/**
 * [파일 역할] DB 접근 담당 (Repository)
 * - JpaRepository 를 상속하면 save / findById / findAll / delete 등이 자동 제공됩니다.
 * - 아래 메서드는 "메서드 이름"만으로 SQL이 자동 생성되는 쿼리 메서드입니다.
 * - 마지막 인자로 Pageable 을 받으면 반환 타입을 Page 로 하여 "페이징 + 전체 건수 조회"가 자동 처리됩니다.
 *
 *   findAllByOrderByIdDesc                         → SELECT * FROM board ORDER BY id DESC (페이징)
 *   findByTitleContainingOrderByIdDesc             → WHERE title LIKE %키워드%
 *   findByWriterContainingOrderByIdDesc            → WHERE writer LIKE %키워드%
 *   findByContentContainingOrderByIdDesc           → WHERE content LIKE %키워드%
 *   findByTitleContainingOrWriterContaining...     → WHERE title LIKE %키워드% OR writer LIKE %키워드%
 */
public interface BoardRepository extends JpaRepository<Board, Long> {

    Page<Board> findAllByOrderByIdDesc(Pageable pageable);

    Page<Board> findByTitleContainingOrderByIdDesc(String keyword, Pageable pageable);

    Page<Board> findByWriterContainingOrderByIdDesc(String keyword, Pageable pageable);

    Page<Board> findByContentContainingOrderByIdDesc(String keyword, Pageable pageable);

    Page<Board> findByTitleContainingOrWriterContainingOrderByIdDesc(String title, String writer, Pageable pageable);
}
