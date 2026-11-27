package com.example.todo.dto;

import com.example.todo.entity.Priority;
import com.example.todo.entity.Todo;
import com.example.todo.entity.TodoStatus;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import org.springframework.format.annotation.DateTimeFormat;

import java.time.LocalDate;

/**
 * [파일 역할] 할 일 등록/수정 화면과 컨트롤러 사이에서 입력값을 주고받는 DTO
 *
 * - Entity 와 분리하는 이유: 화면 입력용 검증 규칙(@NotBlank 등)을 Entity 에 섞지 않기 위해
 * - @Setter, @NoArgsConstructor : 스프링이 폼 값을 객체에 채워 넣을 때 필요
 * - @NotBlank : null, "", "   "(공백만) 모두 거부 / @NotNull : null 만 거부
 * - 필드 초깃값(priority, status) : 등록 화면을 처음 열었을 때 선택되어 있을 기본값
 */
@Getter
@Setter
@NoArgsConstructor
public class TodoDto {

    @NotBlank(message = "제목을 입력해 주세요.")
    @Size(max = 200, message = "제목은 200자 이내로 입력해 주세요.")
    private String title;

    @Size(max = 5000, message = "내용은 5000자 이내로 입력해 주세요.")
    private String description;

    /** @DateTimeFormat : "2026-12-31" 형태의 글자를 LocalDate 로 변환 (input type="date" 의 형식) */
    @NotNull(message = "마감일을 선택해 주세요.")
    @DateTimeFormat(pattern = "yyyy-MM-dd")
    private LocalDate dueDate;

    @NotNull(message = "우선순위를 선택해 주세요.")
    private Priority priority = Priority.MEDIUM;

    @NotNull(message = "진행 상태를 선택해 주세요.")
    private TodoStatus status = TodoStatus.PENDING;

    /** Entity → DTO 변환 (수정 화면에 기존 값을 채울 때 사용) */
    public static TodoDto from(Todo todo) {
        TodoDto dto = new TodoDto();
        dto.title = todo.getTitle();
        dto.description = todo.getDescription();
        dto.dueDate = todo.getDueDate();
        dto.priority = todo.getPriority();
        dto.status = todo.getStatus();
        return dto;
    }

    /** 목록의 체크박스를 눌렀을 때, 화면(JavaScript)에 돌려주는 변경 결과 */
    public record StatusResult(String status, String statusLabel, String statusBadge,
                               String dueState, String dueLabel, String dueBadge, boolean done) {

        public static StatusResult from(Todo todo) {
            return new StatusResult(
                    todo.getStatus().name(),
                    todo.getStatus().getLabel(),
                    todo.getStatus().getBadgeClass(),
                    todo.getDueState().name(),
                    todo.getDueState().getLabel(),
                    todo.getDueState().getBadgeClass(),
                    todo.isDone());
        }
    }
}
