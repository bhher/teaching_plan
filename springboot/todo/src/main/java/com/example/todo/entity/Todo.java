package com.example.todo.entity;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.PrePersist;
import jakarta.persistence.PreUpdate;
import jakarta.persistence.Table;
import lombok.Getter;
import lombok.NoArgsConstructor;

import java.time.LocalDate;
import java.time.LocalDateTime;

/**
 * [파일 역할] DB 의 todos 테이블과 1:1로 연결되는 Entity 클래스
 *
 * - @Entity : JPA 가 관리하는 엔티티(= 테이블 한 행)라는 표시
 * - @Table  : 매핑할 테이블 이름 지정
 * - @Getter : Lombok 이 getXxx() 를 자동 생성
 * - @NoArgsConstructor : JPA 는 기본 생성자가 꼭 필요 (외부에서 막기 위해 protected)
 *
 * Setter 는 일부러 만들지 않았습니다. 값 변경은 update(), changeStatus() 같은
 * "의미 있는 메서드"로만 하도록 해서 실수로 값이 바뀌는 것을 막습니다.
 *
 * 아래 isDone(), getDueState() 는 "필드가 아닌 메서드"라서 DB 컬럼으로 만들어지지 않고,
 * 화면(Thymeleaf)에서 ${todo.done}, ${todo.dueState} 로 사용합니다.
 */
@Entity
@Table(name = "todos")
@Getter
@NoArgsConstructor(access = lombok.AccessLevel.PROTECTED)
public class Todo {

    /** 기본키. AUTO_INCREMENT (IDENTITY 전략) */
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    /** 할 일 제목 (VARCHAR(200)) */
    @Column(nullable = false, length = 200)
    private String title;

    /** 상세 내용 (TEXT, 비워 둘 수 있음) */
    @Column(columnDefinition = "TEXT")
    private String description;

    /** 마감일 (DATE) */
    @Column(name = "due_date", nullable = false)
    private LocalDate dueDate;

    /** 우선순위 : HIGH / MEDIUM / LOW 가 글자로 저장 (VARCHAR(20)) */
    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 20)
    private Priority priority;

    /** 진행 상태 : PENDING / IN_PROGRESS / DONE 이 글자로 저장 (VARCHAR(20)) */
    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 20)
    private TodoStatus status;

    /** 등록일 (수정 불가) */
    @Column(name = "created_at", nullable = false, updatable = false)
    private LocalDateTime createdAt;

    /** 수정일 */
    @Column(name = "updated_at")
    private LocalDateTime updatedAt;

    /** 새 할 일 생성용 생성자 (id, 등록일, 수정일은 자동) */
    public Todo(String title, String description, LocalDate dueDate, Priority priority, TodoStatus status) {
        this.title = title;
        this.description = description;
        this.dueDate = dueDate;
        this.priority = priority;
        this.status = status;
    }

    /** 수정: 모든 입력 항목을 한 번에 바꿈 */
    public void update(String title, String description, LocalDate dueDate, Priority priority, TodoStatus status) {
        this.title = title;
        this.description = description;
        this.dueDate = dueDate;
        this.priority = priority;
        this.status = status;
    }

    /** 진행 상태만 변경 (목록의 체크박스에서 사용) */
    public void changeStatus(TodoStatus status) {
        this.status = status;
    }

    /** 완료된 할 일인가? */
    public boolean isDone() {
        return status == TodoStatus.DONE;
    }

    /**
     * 마감일 기준 상태 계산 (우선순위 순서가 중요합니다)
     *  1) 완료된 할 일          → 완료
     *  2) 마감일이 오늘보다 이전 → 지연
     *  3) 마감일이 오늘          → 오늘 마감
     *  4) 그 외(마감일이 남음)   → 정상
     */
    public DueState getDueState() {
        if (isDone()) {
            return DueState.DONE;
        }
        LocalDate today = LocalDate.now();
        if (dueDate.isBefore(today)) {
            return DueState.OVERDUE;
        }
        if (dueDate.isEqual(today)) {
            return DueState.TODAY;
        }
        return DueState.NORMAL;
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
