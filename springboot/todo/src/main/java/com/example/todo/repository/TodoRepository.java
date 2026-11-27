package com.example.todo.repository;

import com.example.todo.entity.Priority;
import com.example.todo.entity.Todo;
import com.example.todo.entity.TodoStatus;
import org.springframework.data.domain.Sort;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.time.LocalDate;
import java.util.Collection;
import java.util.List;

/**
 * [파일 역할] DB 접근 담당 (Repository)
 * - JpaRepository 를 상속하면 save / findById / findAll / delete / count 등이 자동 제공됩니다.
 * - 아래 findBy..., countBy... 메서드는 "메서드 이름"만으로 SQL 이 자동 생성되는 쿼리 메서드입니다.
 *
 *   findTop5ByOrderByIdDesc          → ORDER BY id DESC LIMIT 5
 *   countByStatus(status)            → SELECT COUNT(*) WHERE status = ?
 *   countByStatusNotAndDueDateBefore → WHERE status <> ? AND due_date < ?
 */
public interface TodoRepository extends JpaRepository<Todo, Long> {

    // ===== 목록 검색 (제목 + 우선순위 + 진행 상태 + 지연 여부, 정렬은 Sort 로 전달) =====

    /**
     * 목록 검색용 JPQL (@Query)
     * - like %:keyword%  : 제목에 검색어가 포함된 것 (검색어가 빈 글자면 전체)
     * - priority in :priorities, status in :statuses
     *     : "전체" 를 선택하면 모든 값을 목록으로 넘기고, 하나를 선택하면 그 값 하나만 넘깁니다.
     *       (null 비교 없이 간단하게 "선택 안 함"을 처리하는 방법)
     * - :overdue = false or (...) : true 이면 "완료되지 않았고 마감일이 지난 것"만 조회
     */
    @Query("select t from Todo t "
            + "where t.title like %:keyword% "
            + "and t.priority in :priorities "
            + "and t.status in :statuses "
            + "and (:overdue = false or (t.status <> :done and t.dueDate < :today))")
    List<Todo> search(@Param("keyword") String keyword,
                      @Param("priorities") Collection<Priority> priorities,
                      @Param("statuses") Collection<TodoStatus> statuses,
                      @Param("overdue") boolean overdue,
                      @Param("done") TodoStatus done,
                      @Param("today") LocalDate today,
                      Sort sort);

    // ===== 대시보드 : 개수 =====

    long countByStatus(TodoStatus status);

    /** 지연된 할 일 : 완료가 아니고 마감일이 오늘보다 이전 */
    long countByStatusNotAndDueDateBefore(TodoStatus status, LocalDate date);

    // ===== 대시보드 : 목록 =====

    /** 오늘 마감인 할 일 (완료된 것은 제외) */
    List<Todo> findByDueDateAndStatusNotOrderByIdDesc(LocalDate dueDate, TodoStatus status);

    /** 최근 등록한 할 일 5개 */
    List<Todo> findTop5ByOrderByIdDesc();

    /** 우선순위가 높은 할 일 (완료 제외), 마감일이 빠른 순으로 5개 */
    List<Todo> findTop5ByPriorityAndStatusNotOrderByDueDateAscIdDesc(Priority priority, TodoStatus status);

    /** 진행 상태별 할 일, 마감일이 빠른 순으로 5개 */
    List<Todo> findTop5ByStatusOrderByDueDateAscIdDesc(TodoStatus status);
}
