package com.example.board.entity;

import com.example.board.dto.BoardRequestDto;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.PrePersist;
import jakarta.persistence.PreUpdate;
import jakarta.persistence.Table;
import java.time.LocalDateTime;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

/**
 * ============================================================
 * Entity (엔티티) — 데이터베이스 테이블과 1:1로 매핑되는 클래스
 * ============================================================
 *
 * [역할]
 * - MySQL의 board 테이블 한 행(row)을 Java 객체로 표현한다.
 * - JPA/Hibernate가 이 클래스를 보고 SQL(INSERT/UPDATE/SELECT)을 만든다.
 *
 * [주요 어노테이션]
 * - @Entity : 이 클래스가 JPA 엔티티임을 표시
 * - @Table(name="board") : 매핑할 테이블 이름
 * - @Id : 기본키(PK)
 * - @GeneratedValue(strategy = IDENTITY) : MySQL AUTO_INCREMENT 사용
 * - @Column : 컬럼 세부 설정 (길이, null 허용 등)
 * - @PrePersist / @PreUpdate : 저장·수정 직전에 자동으로 호출되는 콜백
 *
 * [Lombok]
 * - @Getter / @Setter : getTitle(), setTitle() 등 자동 생성
 * - @NoArgsConstructor : 파라미터 없는 생성자 (JPA 필수)
 * - @AllArgsConstructor : 모든 필드 생성자
 * - @Builder : Board.builder().title("...").build() 형태로 객체 생성 가능
 *
 * [주의]
 * Controller에 Entity를 직접 넘기지 않는다 → DTO로 변환해서 전달한다.
 * (화면/API 스펙과 DB 구조가 섞이는 것을 막기 위함)
 */
@Entity
@Table(name = "board")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Board {

    /** 게시글 번호 (PK, 자동 증가) */
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    /** 제목 */
    @Column(nullable = false, length = 200)
    private String title;

    /** 내용 (긴 글 → columnDefinition = TEXT) */
    @Column(nullable = false, columnDefinition = "TEXT")
    private String content;

    /** 작성자 */
    @Column(nullable = false, length = 50)
    private String author;

    /** 등록일 — 최초 INSERT 시 자동 세팅 */
    @Column(name = "created_at", nullable = false, updatable = false)
    private LocalDateTime createdAt;

    /** 수정일 — UPDATE 시마다 자동 세팅 */
    @Column(name = "updated_at")
    private LocalDateTime updatedAt;

    /**
     * 영속화(INSERT) 직전 콜백
     * @CreationTimestamp 대신 직접 구현해도 동일하게 동작한다.
     */
    @PrePersist
    public void onCreate() {
        this.createdAt = LocalDateTime.now();
        this.updatedAt = this.createdAt;
    }

    /**
     * 수정(UPDATE) 직전 콜백
     * @UpdateTimestamp 와 같은 역할
     */
    @PreUpdate
    public void onUpdate() {
        this.updatedAt = LocalDateTime.now();
    }

    /**
     * ============================================================
     * [방법 1] 생성자 방식 — DTO → Entity
     * ============================================================
     * new Board(dto) 호출 시 DTO 값을 Entity 필드에 복사한다.
     *
     * 장점: 변환 코드가 생성자에 모여 있음, 객체 생성과 동시에 변환
     * 단점: 필드가 많아지면 생성자가 비대해짐, 여러 DTO 타입이 생기면 생성자 오버로드 증가
     */
    public Board(BoardRequestDto dto) {
        // DTO → Entity 필드 복사 (id/날짜는 DB/콜백이 담당)
        this.title = dto.getTitle();
        this.content = dto.getContent();
        this.author = dto.getAuthor();
    }

    /**
     * ============================================================
     * [방법 2] 정적 팩토리 메서드 — DTO → Entity
     * ============================================================
     * Board.from(dto) 처럼 "이름을 가진 생성"이 가능하다.
     *
     * 장점: 메서드 이름(from)으로 의도가 분명함, 생성자보다 가독성↑
     * 단점: 클래스 안에 변환 로직이 남아 Entity 책임이 조금 커질 수 있음
     */
    public static Board from(BoardRequestDto dto) {
        Board board = new Board();
        // DTO → Entity 변환
        board.setTitle(dto.getTitle());
        board.setContent(dto.getContent());
        board.setAuthor(dto.getAuthor());
        return board;
    }

    /**
     * ============================================================
     * [방법 3] Builder 방식 — DTO → Entity
     * ============================================================
     * Lombok @Builder 가 builder()/build() 코드를 생성해 준다.
     *
     * build() : 지금까지 쌓은 값으로 실제 Board 객체를 만들어 반환
     * 생성자와의 차이: 파라미터 순서를 외울 필요 없이 .title().content()처럼 명시적
     */
    public static Board toEntity(BoardRequestDto dto) {
        // DTO → Entity (Builder)
        return Board.builder()
                .title(dto.getTitle())
                .content(dto.getContent())
                .author(dto.getAuthor())
                .build();
    }

    /** 수정 시 기존 Entity의 필드만 갱신 (id 유지) */
    public void update(BoardRequestDto dto) {
        this.title = dto.getTitle();
        this.content = dto.getContent();
        this.author = dto.getAuthor();
    }
}
