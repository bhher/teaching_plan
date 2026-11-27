package com.example.todo.entity;

import lombok.Getter;
import lombok.RequiredArgsConstructor;

/**
 * [파일 역할] 진행 상태(대기 / 진행 중 / 완료)
 *
 * - DB 에는 이름(PENDING, IN_PROGRESS, DONE)이 글자로 저장됩니다.
 * - label      : 화면에 보여 줄 한글 이름
 * - badgeClass : Bootstrap 배지 색상 클래스
 */
@Getter
@RequiredArgsConstructor
public enum TodoStatus {
    PENDING("대기", "text-bg-secondary"),
    IN_PROGRESS("진행 중", "text-bg-primary"),
    DONE("완료", "text-bg-success");

    private final String label;
    private final String badgeClass;

    /** 검색 조건에서 넘어온 글자를 TodoStatus 로 변환. 비어 있거나 잘못된 값이면 null (= 전체) */
    public static TodoStatus fromName(String name) {
        if (name == null || name.isBlank()) {
            return null;
        }
        try {
            return TodoStatus.valueOf(name.trim());
        } catch (IllegalArgumentException e) {
            return null;
        }
    }
}
