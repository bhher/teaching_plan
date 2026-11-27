package com.example.library.entity;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.PrePersist;
import jakarta.persistence.Table;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.time.LocalDateTime;

/**
 * [Entity] books 테이블과 1:1 로 연결되는 클래스입니다.
 *
 *  - @Entity : "이 클래스는 DB 테이블과 연결됩니다" 라는 표시
 *  - 필드 하나 = 테이블 컬럼 하나, 객체 하나 = 테이블의 행(row) 하나
 *  - 입력 화면(form.html)에서 넘어온 값도 이 클래스에 담아 검증(@NotBlank 등)합니다.
 *
 * Lombok
 *  - @Getter / @Setter : getTitle(), setTitle() 같은 메서드를 자동으로 만들어 줍니다.
 *  - @NoArgsConstructor : 값이 없는 기본 생성자(new Book())를 만들어 줍니다. (JPA 가 반드시 필요로 함)
 */
@Entity
@Table(name = "books")
@Getter
@Setter
@NoArgsConstructor
public class Book {

    /** 도서 번호 (기본키). IDENTITY : MySQL 의 AUTO_INCREMENT 로 번호를 자동 증가 */
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    /** 도서 제목 : VARCHAR(200) */
    @NotBlank(message = "도서 제목을 입력해 주세요.")
    @Size(max = 200, message = "도서 제목은 200자 이내로 입력해 주세요.")
    @Column(nullable = false, length = 200)
    private String title;

    /** 저자 : VARCHAR(100) */
    @NotBlank(message = "저자를 입력해 주세요.")
    @Size(max = 100, message = "저자는 100자 이내로 입력해 주세요.")
    @Column(nullable = false, length = 100)
    private String author;

    /** 출판사 : VARCHAR(100) */
    @NotBlank(message = "출판사를 입력해 주세요.")
    @Size(max = 100, message = "출판사는 100자 이내로 입력해 주세요.")
    @Column(nullable = false, length = 100)
    private String publisher;

    /** ISBN : VARCHAR(30). 숫자, 하이픈(-), 마지막 자리 X 만 허용 (예: 978-89-0000-000-0) */
    @NotBlank(message = "ISBN을 입력해 주세요.")
    @Pattern(regexp = "^[0-9Xx-]{10,17}$",
            message = "ISBN은 숫자와 하이픈(-)으로 10~17자 입력해 주세요. (예: 978-89-0000-000-0)")
    @Column(nullable = false, length = 30)
    private String isbn;

    /**
     * 대여 가능 여부 (대여 상태를 이 값 하나로 관리합니다)
     *  - true  : 대여 가능
     *  - false : 대여 중
     * 새로 등록한 도서는 대여 가능(true)으로 시작합니다.
     */
    @Column(nullable = false)
    private boolean available = true;

    /** 등록일 : DATETIME. 처음 저장될 때 자동으로 채워지고 이후에는 바뀌지 않습니다. */
    @Column(name = "created_at", nullable = false, updatable = false)
    private LocalDateTime createdAt;

    /** 저장(INSERT) 직전에 JPA 가 자동으로 호출합니다. */
    @PrePersist
    void onCreate() {
        this.createdAt = LocalDateTime.now();
    }
}
