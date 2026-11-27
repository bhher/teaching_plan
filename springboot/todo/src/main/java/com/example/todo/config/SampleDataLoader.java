package com.example.todo.config;

import com.example.todo.entity.Priority;
import com.example.todo.entity.Todo;
import com.example.todo.entity.TodoStatus;
import com.example.todo.repository.TodoRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.autoconfigure.condition.ConditionalOnProperty;
import org.springframework.stereotype.Component;

import java.time.LocalDate;

/**
 * [파일 역할] 연습용 샘플 데이터 등록 (앱이 시작될 때 한 번 실행)
 *
 * - CommandLineRunner : 스프링 부트가 시작을 마친 직후 run() 을 자동 호출
 * - todos 테이블이 비어 있을 때만 등록하므로, 이미 데이터가 있으면 아무 일도 하지 않습니다.
 * - 날짜를 "오늘 기준"으로 만들어서 오늘 마감 / 지연 / 정상 상태를 모두 바로 확인할 수 있습니다.
 * - 필요 없으면 application.properties 에서 todo.sample-data=false 로 바꾸세요.
 */
@Component
@RequiredArgsConstructor
@ConditionalOnProperty(name = "todo.sample-data", havingValue = "true")
public class SampleDataLoader implements CommandLineRunner {

    private final TodoRepository todoRepository;

    @Override
    public void run(String... args) {
        if (todoRepository.count() > 0) {
            return; // 이미 데이터가 있으면 건너뜀
        }

        LocalDate today = LocalDate.now();

        todoRepository.save(new Todo("주간 업무 보고서 작성", "이번 주 진행 내용을 정리해서 팀장님께 제출", today,
                Priority.HIGH, TodoStatus.IN_PROGRESS));                       // 오늘 마감
        todoRepository.save(new Todo("고객사 견적서 발송", "수정된 단가표 반영 후 메일 발송", today.minusDays(2),
                Priority.HIGH, TodoStatus.PENDING));                           // 지연
        todoRepository.save(new Todo("팀 회의 자료 준비", "발표용 슬라이드 10장 이내", today.plusDays(1),
                Priority.MEDIUM, TodoStatus.IN_PROGRESS));                     // 정상
        todoRepository.save(new Todo("서버 로그 점검", "에러 로그 확인 및 정리", today.plusDays(3),
                Priority.MEDIUM, TodoStatus.PENDING));
        todoRepository.save(new Todo("사무용품 주문", "A4 용지, 볼펜, 포스트잇", today.plusDays(5),
                Priority.LOW, TodoStatus.PENDING));
        todoRepository.save(new Todo("디자인 시안 검토", "메인 페이지 시안 피드백 전달", today.minusDays(1),
                Priority.MEDIUM, TodoStatus.IN_PROGRESS));                     // 지연
        todoRepository.save(new Todo("월간 회의록 정리", "지난달 회의록 공유 폴더에 업로드", today.minusDays(3),
                Priority.LOW, TodoStatus.DONE));                               // 완료
        todoRepository.save(new Todo("신규 입사자 계정 발급", "메일, 사내 메신저 계정 생성", today,
                Priority.HIGH, TodoStatus.PENDING));                           // 오늘 마감
    }
}
