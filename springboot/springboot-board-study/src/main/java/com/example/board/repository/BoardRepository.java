package com.example.board.repository;

import com.example.board.entity.Board;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

/**
 * ============================================================
 * Repository — 데이터베이스 접근 담당
 * ============================================================
 *
 * [역할]
 * - Service가 "저장/조회/삭제해줘"라고 요청하면 DB와 통신한다.
 * - SQL을 직접 안 써도, 메서드 이름·어노테이션으로 쿼리를 만든다.
 *
 * [JpaRepository(Board, Long)]
 * - Board : 다룰 Entity
 * - Long  : PK 타입 (@Id 필드)
 *
 * [기본으로 제공되는 메서드 예]
 * - save(entity)      : INSERT 또는 UPDATE
 * - findById(id)      : PK로 1건 조회 → Optional 반환
 * - findAll()         : 전체 조회
 * - findAll(pageable) : 페이징 조회
 * - delete(entity) / deleteById(id) : 삭제
 * - count()           : 개수
 *
 * [Optional이란?]
 * - 값이 "있을 수도, 없을 수도" 있을 때 쓰는 상자
 * - null 대신 Optional.empty()로 "없음"을 표현 → NPE 방지에 도움
 * - orElseThrow() : 없으면 예외
 */
public interface BoardRepository extends JpaRepository<Board, Long> {

    /**
     * 제목 또는 내용에 키워드가 포함된 글 검색 + 페이징
     * Containing = SQL LIKE %keyword%
     */
    Page<Board> findByTitleContainingOrContentContaining(
            String titleKeyword,
            String contentKeyword,
            Pageable pageable
    );

    /**
     * JPQL로도 동일 검색을 작성할 수 있다 (학습용 대체 예)
     * 실제 서비스 메서드에서는 위 메서드 이름을 사용한다.
     */
    @Query("""
            SELECT b FROM Board b
            WHERE (:keyword IS NULL OR :keyword = ''
                   OR b.title LIKE CONCAT('%', :keyword, '%')
                   OR b.content LIKE CONCAT('%', :keyword, '%'))
            """)
    Page<Board> search(@Param("keyword") String keyword, Pageable pageable);
}
