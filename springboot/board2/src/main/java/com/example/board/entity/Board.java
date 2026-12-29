package com.example.board.entity;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.PrePersist;
import jakarta.persistence.PreUpdate;
import jakarta.persistence.Table;
import lombok.Getter;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

/**
 * [파일 역할] DB의 board 테이블과 1:1로 연결되는 Entity 클래스
 *
 * - @Entity   : JPA가 관리하는 엔티티(= 테이블 한 행)라는 표시
 * - @Table    : 매핑할 테이블 이름 지정
 * - @Getter   : Lombok이 getXxx() 를 자동 생성
 * - @NoArgsConstructor : JPA는 기본 생성자가 꼭 필요 (외부에서 막기 위해 protected)
 *
 * Setter 를 일부러 만들지 않았습니다. 값 변경은 update() 같은 의미 있는 메서드로만 합니다.
 */
@Entity
@Table(name = "board")
@Getter
@NoArgsConstructor(access = lombok.AccessLevel.PROTECTED)
public class Board {

    /** 기본키. AUTO_INCREMENT (IDENTITY 전략) */
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length = 200)
    private String title;

    @Column(nullable = false, length = 50)
    private String writer;

    /** 긴 글이므로 TEXT 타입 */
    @Column(nullable = false, columnDefinition = "TEXT")
    private String content;

    /** 조회수 (DB 컬럼명: view_count) */
    @Column(name = "view_count", nullable = false)
    private int viewCount;

    /** 등록일 (수정 불가) */
    @Column(name = "created_at", nullable = false, updatable = false)
    private LocalDateTime createdAt;

    @Column(name = "updated_at")
    private LocalDateTime updatedAt;

    /** 새 글 생성용 생성자 (id, 조회수, 날짜는 자동) */
    public Board(String title, String writer, String content) {
        this.title = title;
        this.writer = writer;
        this.content = content;
    }

    /** 수정: 제목과 내용만 바꿀 수 있음 (작성자는 변경 불가) */
    public void update(String title, String content) {
        this.title = title;
        this.content = content;
    }

    /** 조회수 1 증가 */
    public void increaseViewCount() {
        this.viewCount++;
    }

    /**
     * 등록한 지 24시간 이내인 글인가? (목록의 N 배지용)
     * 필드가 아니라 메서드이므로 DB 컬럼으로 만들어지지 않습니다. 화면에서는 ${board.recent} 로 사용.
     */
    public boolean isRecent() {
        return createdAt != null && createdAt.isAfter(LocalDateTime.now().minusHours(24));
    }

    /** INSERT 직전에 자동 호출 : 등록일/수정일 세팅 */
    @PrePersist
    protected void onCreate() {
        this.createdAt = LocalDateTime.now();
        this.updatedAt = this.createdAt;
    }

    /** UPDATE 직전에 자동 호출 : 수정일 갱신 */
    @PreUpdate
    protected void onUpdate() {
        this.updatedAt = LocalDateTime.now();
    }
}
