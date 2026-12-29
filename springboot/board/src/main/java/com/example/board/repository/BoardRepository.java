package com.example.board.repository;

import com.example.board.entity.Board;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

/**
 * [파일 역할] DB 접근 담당 (Repository)
 * - JpaRepository 를 상속하면 save / findById / findAll / delete 등이 자동 제공됩니다.
 * - 아래 메서드는 "메서드 이름"만으로 SQL이 자동 생성되는 쿼리 메서드입니다.
 *
 *   findAllByOrderByIdDesc            → SELECT * FROM board ORDER BY id DESC
 *   findByTitleContainingOrderByIdDesc → WHERE title LIKE %키워드% ORDER BY id DESC
 *   findByWriterContainingOrderByIdDesc→ WHERE writer LIKE %키워드% ORDER BY id DESC
 */
public interface BoardRepository extends JpaRepository<Board, Long> {

    List<Board> findAllByOrderByIdDesc();

    List<Board> findByTitleContainingOrderByIdDesc(String keyword);

    List<Board> findByWriterContainingOrderByIdDesc(String keyword);
}
