package com.example.todo.service;

import com.example.todo.dto.TodoDto;
import com.example.todo.entity.Priority;
import com.example.todo.entity.Todo;
import com.example.todo.entity.TodoStatus;
import com.example.todo.repository.TodoRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Sort;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.time.LocalDate;
import java.util.List;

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
public class TodoService {

    private final TodoRepository todoRepository;

    /** 대시보드 상단 카드에 보여 줄 숫자 모음 (record : 값만 담는 간단한 클래스) */
    public record DashboardStats(long total, long pending, long inProgress, long done, long overdue) {
    }

    // ============================================================
    // 대시보드
    // ============================================================

    /** 전체 / 대기 / 진행 중 / 완료 / 지연 개수 */
    public DashboardStats getStats() {
        return new DashboardStats(
                todoRepository.count(),
                todoRepository.countByStatus(TodoStatus.PENDING),
                todoRepository.countByStatus(TodoStatus.IN_PROGRESS),
                todoRepository.countByStatus(TodoStatus.DONE),
                todoRepository.countByStatusNotAndDueDateBefore(TodoStatus.DONE, LocalDate.now()));
    }

    /** 오늘 마감인 할 일 (완료 제외) */
    public List<Todo> getTodayTodos() {
        return todoRepository.findByDueDateAndStatusNotOrderByIdDesc(LocalDate.now(), TodoStatus.DONE);
    }

    /** 최근 등록한 할 일 5개 */
    public List<Todo> getRecentTodos() {
        return todoRepository.findTop5ByOrderByIdDesc();
    }

    /** 우선순위가 높은 할 일 (완료 제외) */
    public List<Todo> getHighPriorityTodos() {
        return todoRepository.findTop5ByPriorityAndStatusNotOrderByDueDateAscIdDesc(Priority.HIGH, TodoStatus.DONE);
    }

    /** 진행 상태별 할 일 5개 */
    public List<Todo> getTodosByStatus(TodoStatus status) {
        return todoRepository.findTop5ByStatusOrderByDueDateAscIdDesc(status);
    }

    // ============================================================
    // 목록 조회 + 검색 + 정렬
    // ============================================================

    /**
     * @param keyword  제목 검색어 (비어 있으면 전체)
     * @param priority 우선순위 (null 이면 전체)
     * @param status   진행 상태 (null 이면 전체)
     * @param sort     정렬 기준 : latest(최신 등록순, 기본) / due(마감일 빠른 순) / dueDesc(마감일 느린 순)
     * @param overdue  true 이면 지연된 할 일만
     */
    public List<Todo> search(String keyword, Priority priority, TodoStatus status, String sort, boolean overdue) {
        String k = (keyword == null) ? "" : keyword.trim();
        List<Priority> priorities = (priority == null) ? List.of(Priority.values()) : List.of(priority);
        List<TodoStatus> statuses = (status == null) ? List.of(TodoStatus.values()) : List.of(status);

        return todoRepository.search(k, priorities, statuses, overdue, TodoStatus.DONE, LocalDate.now(), toSort(sort));
    }

    /** 정렬 기준 글자를 Sort 객체로 변환. 마감일이 같으면 최신 등록이 위로 오도록 id 내림차순을 덧붙임 */
    private Sort toSort(String sort) {
        Sort byIdDesc = Sort.by(Sort.Direction.DESC, "id");
        if ("due".equals(sort)) {
            return Sort.by(Sort.Direction.ASC, "dueDate").and(byIdDesc);
        }
        if ("dueDesc".equals(sort)) {
            return Sort.by(Sort.Direction.DESC, "dueDate").and(byIdDesc);
        }
        return byIdDesc; // latest
    }

    // ============================================================
    // 단건 조회 / 등록 / 수정 / 삭제 / 완료 체크
    // ============================================================

    /** 단건 조회 : 없는 id 면 404 오류 (templates/error/404.html 이 보임) */
    public Todo getTodo(Long id) {
        return todoRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "존재하지 않는 할 일입니다. (id=" + id + ")"));
    }

    /** 등록 : 저장된 할 일의 id 반환 */
    @Transactional
    public Long create(TodoDto dto) {
        Todo todo = new Todo(
                dto.getTitle().trim(),
                cleanDescription(dto.getDescription()),
                dto.getDueDate(),
                dto.getPriority(),
                dto.getStatus());
        return todoRepository.save(todo).getId();
    }

    /** 수정 : 조회한 Entity 의 값을 바꾸면 트랜잭션이 끝날 때 자동 UPDATE (변경 감지) */
    @Transactional
    public void update(Long id, TodoDto dto) {
        Todo todo = getTodo(id);
        todo.update(
                dto.getTitle().trim(),
                cleanDescription(dto.getDescription()),
                dto.getDueDate(),
                dto.getPriority(),
                dto.getStatus());
    }

    /** 삭제 */
    @Transactional
    public void delete(Long id) {
        Todo todo = getTodo(id); // 없으면 404
        todoRepository.delete(todo);
    }

    /**
     * 목록의 체크박스 : 체크 → 완료 / 체크 해제 → 진행 중
     * 변경된 Todo 를 돌려주면 화면이 배지를 새로 그릴 수 있습니다.
     */
    @Transactional
    public Todo changeDone(Long id, boolean checked) {
        Todo todo = getTodo(id);
        todo.changeStatus(checked ? TodoStatus.DONE : TodoStatus.IN_PROGRESS);
        return todo;
    }

    /** 내용이 비어 있으면 빈 글자로 저장, 있으면 앞뒤 공백 제거 */
    private String cleanDescription(String description) {
        return description == null ? "" : description.trim();
    }
}
