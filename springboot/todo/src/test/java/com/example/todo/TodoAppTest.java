package com.example.todo;

import com.example.todo.entity.Priority;
import com.example.todo.entity.Todo;
import com.example.todo.entity.TodoStatus;
import com.example.todo.repository.TodoRepository;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;

import static org.hamcrest.Matchers.containsString;
import static org.hamcrest.Matchers.not;
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.content;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.redirectedUrl;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

/**
 * [파일 역할] 화면 요청부터 DB 저장까지 주요 기능이 동작하는지 확인하는 자동 테스트
 * - MySQL 없이 H2 메모리 DB 로 실행됩니다. (src/test/resources/application-test.properties)
 * - @Transactional : 각 테스트가 끝나면 DB 변경을 되돌려서 테스트끼리 영향을 주지 않음
 * - 실행: ./mvnw test
 */
@SpringBootTest
@AutoConfigureMockMvc
@ActiveProfiles("test")
@Transactional
class TodoAppTest {

    @Autowired
    MockMvc mockMvc;

    @Autowired
    TodoRepository todoRepository;

    private Todo save(String title, LocalDate due, Priority priority, TodoStatus status) {
        return todoRepository.save(new Todo(title, "내용", due, priority, status));
    }

    @Test
    void 대시보드가_열리고_통계가_보인다() throws Exception {
        save("오늘 일", LocalDate.now(), Priority.HIGH, TodoStatus.PENDING);
        save("지난 일", LocalDate.now().minusDays(1), Priority.LOW, TodoStatus.IN_PROGRESS);

        mockMvc.perform(get("/"))
                .andExpect(status().isOk())
                .andExpect(content().string(containsString("대시보드")))
                .andExpect(content().string(containsString("오늘 일")))
                .andExpect(content().string(containsString("지난 일")));
    }

    @Test
    void 정상_등록하면_목록으로_이동한다() throws Exception {
        String tomorrow = LocalDate.now().plusDays(1).toString();

        mockMvc.perform(post("/todos")
                        .param("title", "보고서 작성")
                        .param("description", "상세 내용")
                        .param("dueDate", tomorrow)
                        .param("priority", "HIGH")
                        .param("status", "PENDING"))
                .andExpect(status().is3xxRedirection())
                .andExpect(redirectedUrl("/todos"));

        assertEquals(1, todoRepository.count());
    }

    @Test
    void 필수값이_비어_있으면_등록되지_않고_오류가_보인다() throws Exception {
        mockMvc.perform(post("/todos")
                        .param("title", "   ")
                        .param("dueDate", "")
                        .param("priority", "MEDIUM")
                        .param("status", "PENDING"))
                .andExpect(status().isOk())
                .andExpect(content().string(containsString("제목을 입력해 주세요.")))
                .andExpect(content().string(containsString("마감일을 선택해 주세요.")));

        assertEquals(0, todoRepository.count());
    }

    @Test
    void 등록할_때_지난_마감일은_거부한다() throws Exception {
        mockMvc.perform(post("/todos")
                        .param("title", "과거 마감")
                        .param("dueDate", LocalDate.now().minusDays(1).toString())
                        .param("priority", "MEDIUM")
                        .param("status", "PENDING"))
                .andExpect(status().isOk())
                .andExpect(content().string(containsString("마감일은 오늘 이후 날짜로 선택해 주세요.")));

        assertEquals(0, todoRepository.count());
    }

    @Test
    void 날짜_형식이_틀리면_안내_문구가_보인다() throws Exception {
        mockMvc.perform(post("/todos")
                        .param("title", "형식 오류")
                        .param("dueDate", "abc")
                        .param("priority", "MEDIUM")
                        .param("status", "PENDING"))
                .andExpect(status().isOk())
                .andExpect(content().string(containsString("마감일 형식이 올바르지 않습니다.")));
    }

    @Test
    void 목록에서_제목_우선순위_상태로_검색한다() throws Exception {
        LocalDate d = LocalDate.now().plusDays(3);
        save("회의 준비", d, Priority.HIGH, TodoStatus.PENDING);
        save("청소 하기", d, Priority.LOW, TodoStatus.DONE);

        // 제목 검색
        mockMvc.perform(get("/todos").param("keyword", "회의"))
                .andExpect(content().string(containsString("회의 준비")))
                .andExpect(content().string(not(containsString("청소 하기"))));

        // 우선순위 검색
        mockMvc.perform(get("/todos").param("priority", "LOW"))
                .andExpect(content().string(containsString("청소 하기")))
                .andExpect(content().string(not(containsString("회의 준비"))));

        // 진행 상태 검색
        mockMvc.perform(get("/todos").param("status", "PENDING"))
                .andExpect(content().string(containsString("회의 준비")))
                .andExpect(content().string(not(containsString("청소 하기"))));
    }

    @Test
    void 마감일_순과_최신순으로_정렬한다() throws Exception {
        save("나중 일", LocalDate.now().plusDays(10), Priority.MEDIUM, TodoStatus.PENDING);
        save("먼저 일", LocalDate.now().plusDays(1), Priority.MEDIUM, TodoStatus.PENDING);

        // 마감일 빠른 순 → '먼저 일' 이 위
        String due = mockMvc.perform(get("/todos").param("sort", "due"))
                .andReturn().getResponse().getContentAsString();
        org.junit.jupiter.api.Assertions.assertTrue(due.indexOf("먼저 일") < due.indexOf("나중 일"));

        // 최신 등록순 → 나중에 저장한 '먼저 일' 이 위 (id 가 더 큼)
        String latest = mockMvc.perform(get("/todos").param("sort", "latest"))
                .andReturn().getResponse().getContentAsString();
        org.junit.jupiter.api.Assertions.assertTrue(latest.indexOf("먼저 일") < latest.indexOf("나중 일"));

        // 마감일 느린 순 → '나중 일' 이 위
        String dueDesc = mockMvc.perform(get("/todos").param("sort", "dueDesc"))
                .andReturn().getResponse().getContentAsString();
        org.junit.jupiter.api.Assertions.assertTrue(dueDesc.indexOf("나중 일") < dueDesc.indexOf("먼저 일"));
    }

    @Test
    void 지연된_할_일만_조회한다() throws Exception {
        save("지연 일", LocalDate.now().minusDays(2), Priority.MEDIUM, TodoStatus.PENDING);
        save("완료한 지난 일", LocalDate.now().minusDays(2), Priority.MEDIUM, TodoStatus.DONE);
        save("미래 일", LocalDate.now().plusDays(2), Priority.MEDIUM, TodoStatus.PENDING);

        mockMvc.perform(get("/todos").param("overdue", "true"))
                .andExpect(content().string(containsString("지연 일")))
                .andExpect(content().string(not(containsString("완료한 지난 일"))))
                .andExpect(content().string(not(containsString("미래 일"))));
    }

    @Test
    void 체크박스를_누르면_완료와_진행중으로_바뀌고_저장된다() throws Exception {
        Todo todo = save("체크 테스트", LocalDate.now().plusDays(1), Priority.MEDIUM, TodoStatus.PENDING);

        mockMvc.perform(post("/todos/" + todo.getId() + "/toggle").param("checked", "true"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.status").value("DONE"))
                .andExpect(jsonPath("$.done").value(true));
        assertEquals(TodoStatus.DONE, todoRepository.findById(todo.getId()).orElseThrow().getStatus());

        mockMvc.perform(post("/todos/" + todo.getId() + "/toggle").param("checked", "false"))
                .andExpect(jsonPath("$.status").value("IN_PROGRESS"));
        assertEquals(TodoStatus.IN_PROGRESS, todoRepository.findById(todo.getId()).orElseThrow().getStatus());
    }

    @Test
    void 상세_수정_삭제가_동작한다() throws Exception {
        Todo todo = save("원래 제목", LocalDate.now().plusDays(1), Priority.MEDIUM, TodoStatus.PENDING);
        Long id = todo.getId();

        // 상세
        mockMvc.perform(get("/todos/" + id))
                .andExpect(status().isOk())
                .andExpect(content().string(containsString("원래 제목")));

        // 수정 화면에 기존 값이 채워짐
        mockMvc.perform(get("/todos/" + id + "/edit"))
                .andExpect(status().isOk())
                .andExpect(content().string(containsString("원래 제목")));

        // 수정 처리
        mockMvc.perform(post("/todos/" + id + "/edit")
                        .param("title", "바뀐 제목")
                        .param("description", "")
                        .param("dueDate", LocalDate.now().plusDays(2).toString())
                        .param("priority", "LOW")
                        .param("status", "IN_PROGRESS"))
                .andExpect(redirectedUrl("/todos/" + id));
        assertEquals("바뀐 제목", todoRepository.findById(id).orElseThrow().getTitle());

        // 삭제 처리
        mockMvc.perform(post("/todos/" + id + "/delete"))
                .andExpect(redirectedUrl("/todos"));
        assertEquals(0, todoRepository.count());
    }

    @Test
    void 이미_지난_마감일은_그대로_두고_다른_항목만_수정할_수_있다() throws Exception {
        LocalDate past = LocalDate.now().minusDays(5);
        Todo todo = save("지난 할 일", past, Priority.MEDIUM, TodoStatus.PENDING);

        mockMvc.perform(post("/todos/" + todo.getId() + "/edit")
                        .param("title", "제목만 수정")
                        .param("dueDate", past.toString())
                        .param("priority", "MEDIUM")
                        .param("status", "PENDING"))
                .andExpect(redirectedUrl("/todos/" + todo.getId()));
    }

    @Test
    void 없는_id로_접근하면_404이다() throws Exception {
        mockMvc.perform(get("/todos/99999")).andExpect(status().isNotFound());
        mockMvc.perform(get("/todos/99999/edit")).andExpect(status().isNotFound());
        mockMvc.perform(post("/todos/99999/delete")).andExpect(status().isNotFound());
        mockMvc.perform(post("/todos/99999/toggle").param("checked", "true")).andExpect(status().isNotFound());
    }

    @Test
    void 등록_화면이_열린다() throws Exception {
        mockMvc.perform(get("/todos/new"))
                .andExpect(status().isOk())
                .andExpect(content().string(containsString("할 일 등록")));
    }
}
