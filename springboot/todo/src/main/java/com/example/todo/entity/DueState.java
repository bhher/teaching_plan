package com.example.todo.entity;

import lombok.Getter;
import lombok.RequiredArgsConstructor;

/**
 * [파일 역할] 마감일 기준 상태 (완료 / 지연 / 오늘 마감 / 정상)
 *
 * - DB 에 저장하지 않고, 화면을 그릴 때 Todo.getDueState() 가 그때그때 계산합니다.
 *   (그래서 날짜가 바뀌면 자동으로 "오늘 마감" → "지연" 으로 바뀝니다.)
 * - showInList : 목록 표에서 마감일 옆에 배지를 보여 줄지 여부 (눈에 띄어야 하는 상태만 표시)
 */
@Getter
@RequiredArgsConstructor
public enum DueState {
    DONE("완료", "text-bg-secondary", false),
    OVERDUE("지연", "text-bg-danger", true),
    TODAY("오늘 마감", "badge-today", true),   // badge-today : style.css 의 주황색 배지
    NORMAL("정상", "text-bg-light border", false);

    private final String label;
    private final String badgeClass;
    private final boolean showInList;
}
