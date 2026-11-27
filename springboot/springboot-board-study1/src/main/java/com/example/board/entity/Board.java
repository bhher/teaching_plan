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
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

/**
 * Entity — board 테이블과 매핑
 *
 * DTO → Entity 변환: 생성자 new Board(dto) 만 사용 (깔끔한 단일 방식)
 *
 * Lombok:
 * - @Getter / @Setter : getter/setter 자동 생성
 * - @NoArgsConstructor : JPA용 기본 생성자
 */
@Entity
@Table(name = "board")
@Getter
@Setter
@NoArgsConstructor
public class Board {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length = 200)
    private String title;

    @Column(nullable = false, columnDefinition = "TEXT")
    private String content;

    @Column(nullable = false, length = 50)
    private String author;

    @Column(name = "created_at", nullable = false, updatable = false)
    private LocalDateTime createdAt;

    @Column(name = "updated_at")
    private LocalDateTime updatedAt;

    @PrePersist
    public void onCreate() {
        this.createdAt = LocalDateTime.now();
        this.updatedAt = this.createdAt;
    }

    @PreUpdate
    public void onUpdate() {
        this.updatedAt = LocalDateTime.now();
    }

    /**
     * [생성자 방식] DTO → Entity
     * new Board(requestDto)
     */
    public Board(BoardRequestDto dto) {
        this.title = dto.getTitle();
        this.content = dto.getContent();
        this.author = dto.getAuthor();
    }

    /** 수정: id는 유지하고 입력값만 반영 */
    public void update(BoardRequestDto dto) {
        this.title = dto.getTitle();
        this.content = dto.getContent();
        this.author = dto.getAuthor();
    }
}
