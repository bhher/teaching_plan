package com.example.todo.controller;

import com.example.todo.dto.TodoDto;
import com.example.todo.entity.Priority;
import com.example.todo.entity.Todo;
import com.example.todo.entity.TodoStatus;
import com.example.todo.service.TodoService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.validation.BindingResult;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.ModelAttribute;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.ResponseBody;
import org.springframework.web.servlet.mvc.support.RedirectAttributes;

import java.time.LocalDate;

/**
 * [파일 역할] 요청(URL)을 받아 Service 를 호출하고 보여줄 화면을 정하는 Controller
 * 컨트롤러는 "길 안내"만 합니다. 실제 로직은 Service 가 담당합니다.
 *
 * URL 한눈에 보기
 *   GET  /                     대시보드
 *   GET  /todos                목록 (검색, 정렬)
 *   GET  /todos/new            등록 화면
 *   POST /todos                등록 처리
 *   GET  /todos/{id}           상세
 *   GET  /todos/{id}/edit      수정 화면
 *   POST /todos/{id}/edit      수정 처리
 *   POST /todos/{id}/delete    삭제 처리
 *   POST /todos/{id}/toggle    완료 체크박스 (JavaScript 가 호출, JSON 응답)
 *
 * 실행 순서: 브라우저 요청 → Controller → Service → Repository → DB
 *                         ← 화면(Thymeleaf) ← 결과 데이터 ←
 */
@Controller
@RequiredArgsConstructor
public class TodoController {

    private final TodoService todoService;

    /**
     * @ModelAttribute 가 붙은 메서드는 "모든 요청에서 먼저" 실행되어 결과를 모델에 담습니다.
     * → 목록의 검색 조건, 등록/수정 폼의 선택 상자에서 우선순위·상태 목록을 쓰기 위해 한 번만 정의
     */
    @ModelAttribute("priorities")
    public Priority[] priorities() {
        return Priority.values();
    }

    @ModelAttribute("statuses")
    public TodoStatus[] statuses() {
        return TodoStatus.values();
    }

    // ============================================================
    // 대시보드
    // ============================================================

    @GetMapping("/")
    public String dashboard(Model model) {
        model.addAttribute("stats", todoService.getStats());
        model.addAttribute("todayTodos", todoService.getTodayTodos());
        model.addAttribute("recentTodos", todoService.getRecentTodos());
        model.addAttribute("highTodos", todoService.getHighPriorityTodos());
        model.addAttribute("pendingTodos", todoService.getTodosByStatus(TodoStatus.PENDING));
        model.addAttribute("inProgressTodos", todoService.getTodosByStatus(TodoStatus.IN_PROGRESS));
        model.addAttribute("doneTodos", todoService.getTodosByStatus(TodoStatus.DONE));
        return "dashboard"; // templates/dashboard.html
    }

    // ============================================================
    // 목록 + 검색 + 정렬
    // GET /todos?keyword=회의&priority=HIGH&status=PENDING&sort=due
    // ============================================================

    @GetMapping("/todos")
    public String list(@RequestParam(required = false) String keyword,
                       @RequestParam(required = false) String priority,
                       @RequestParam(required = false) String status,
                       @RequestParam(defaultValue = "latest") String sort,
                       @RequestParam(defaultValue = "false") boolean overdue,
                       Model model) {
        // 글자로 받은 우선순위/상태를 enum 으로 변환 (잘못된 값이면 null → 전체 조회)
        Priority priorityFilter = Priority.fromName(priority);
        TodoStatus statusFilter = TodoStatus.fromName(status);

        model.addAttribute("todos", todoService.search(keyword, priorityFilter, statusFilter, sort, overdue));

        // 검색 후에도 선택 상태가 유지되도록 조건을 다시 화면에 전달
        model.addAttribute("keyword", keyword);
        model.addAttribute("priority", priorityFilter == null ? "" : priorityFilter.name());
        model.addAttribute("status", statusFilter == null ? "" : statusFilter.name());
        model.addAttribute("sort", sort);
        model.addAttribute("overdue", overdue);
        return "todo/list";
    }

    // ============================================================
    // 등록
    // ============================================================

    /** 등록 화면 */
    @GetMapping("/todos/new")
    public String createForm(Model model) {
        model.addAttribute("todoDto", new TodoDto());
        model.addAttribute("isEdit", false);
        model.addAttribute("today", LocalDate.now());
        return "todo/form";
    }

    /** 등록 처리 : 검증 실패 시 폼으로 되돌아가고, 성공하면 목록으로 redirect */
    @PostMapping("/todos")
    public String create(@Valid @ModelAttribute TodoDto todoDto,
                         BindingResult bindingResult,
                         Model model,
                         RedirectAttributes redirectAttributes) {
        // 새로 등록하는 할 일은 지난 날짜를 마감일로 할 수 없음
        checkDueDate(todoDto, null, bindingResult);

        if (bindingResult.hasErrors()) {
            model.addAttribute("isEdit", false);
            model.addAttribute("today", LocalDate.now());
            return "todo/form";
        }
        todoService.create(todoDto);
        redirectAttributes.addFlashAttribute("message", "할 일이 등록되었습니다.");
        return "redirect:/todos";
    }

    // ============================================================
    // 상세
    // ============================================================

    @GetMapping("/todos/{id}")
    public String detail(@PathVariable Long id, Model model) {
        model.addAttribute("todo", todoService.getTodo(id)); // 없는 id 면 404
        return "todo/detail";
    }

    // ============================================================
    // 수정
    // ============================================================

    /** 수정 화면 : 기존 값을 폼에 채워서 보여줌 */
    @GetMapping("/todos/{id}/edit")
    public String editForm(@PathVariable Long id, Model model) {
        Todo todo = todoService.getTodo(id);
        model.addAttribute("todoDto", TodoDto.from(todo));
        model.addAttribute("isEdit", true);
        model.addAttribute("todoId", id);
        model.addAttribute("today", LocalDate.now());
        return "todo/form";
    }

    /** 수정 처리 : 성공하면 상세 화면으로 redirect */
    @PostMapping("/todos/{id}/edit")
    public String edit(@PathVariable Long id,
                       @Valid @ModelAttribute TodoDto todoDto,
                       BindingResult bindingResult,
                       Model model,
                       RedirectAttributes redirectAttributes) {
        Todo todo = todoService.getTodo(id); // 없는 id 면 404

        // 마감일을 바꿀 때만 "지난 날짜" 검사 (이미 지난 마감일을 그대로 두고 다른 항목만 고치는 것은 허용)
        checkDueDate(todoDto, todo.getDueDate(), bindingResult);

        if (bindingResult.hasErrors()) {
            model.addAttribute("isEdit", true);
            model.addAttribute("todoId", id);
            model.addAttribute("today", LocalDate.now());
            return "todo/form";
        }
        todoService.update(id, todoDto);
        redirectAttributes.addFlashAttribute("message", "할 일이 수정되었습니다.");
        return "redirect:/todos/" + id;
    }

    // ============================================================
    // 삭제 : 반드시 POST (GET 삭제는 위험). 확인 창은 화면(HTML)의 confirm 으로 처리
    // ============================================================

    @PostMapping("/todos/{id}/delete")
    public String delete(@PathVariable Long id, RedirectAttributes redirectAttributes) {
        todoService.delete(id);
        redirectAttributes.addFlashAttribute("message", "할 일이 삭제되었습니다.");
        return "redirect:/todos";
    }

    // ============================================================
    // 완료 체크박스 : 화면 이동 없이 JavaScript(fetch)가 호출
    //   체크 → 완료 / 체크 해제 → 진행 중, DB 에 저장 후 변경 결과를 JSON 으로 응답
    // @ResponseBody : 화면(HTML) 대신 데이터(JSON)를 그대로 돌려준다는 표시
    // ============================================================

    @PostMapping("/todos/{id}/toggle")
    @ResponseBody
    public TodoDto.StatusResult toggle(@PathVariable Long id, @RequestParam boolean checked) {
        return TodoDto.StatusResult.from(todoService.changeDone(id, checked));
    }

    // ============================================================
    // 마감일 유효성 검사
    // ============================================================

    /**
     * @param originalDueDate 수정할 때의 기존 마감일 (등록이면 null)
     *
     * 형식이 틀렸거나 비어 있는 경우는 @NotNull / typeMismatch 가 이미 처리하므로 건너뜁니다.
     * 마감일이 새로 정해지거나 바뀌었는데 오늘보다 이전이면 오류를 추가합니다.
     */
    private void checkDueDate(TodoDto dto, LocalDate originalDueDate, BindingResult bindingResult) {
        LocalDate dueDate = dto.getDueDate();
        if (dueDate == null || bindingResult.hasFieldErrors("dueDate")) {
            return;
        }
        boolean changed = (originalDueDate == null) || !dueDate.equals(originalDueDate);
        if (changed && dueDate.isBefore(LocalDate.now())) {
            bindingResult.rejectValue("dueDate", "dueDate.past", "마감일은 오늘 이후 날짜로 선택해 주세요.");
        }
    }
}
