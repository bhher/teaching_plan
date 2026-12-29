package com.example.todo.entity;

import lombok.Getter;
import lombok.RequiredArgsConstructor;

/**
 * [파일 역할] 우선순위(높음 / 보통 / 낮음)
 *
 * - enum : 정해진 값 몇 개만 쓸 수 있게 하는 자료형 (오타로 "높음 " 같은 값이 들어가는 것을 막음)
 * - DB 에는 이름(HIGH, MEDIUM, LOW)이 글자로 저장됩니다. (@Enumerated(EnumType.STRING))
 * - label      : 화면에 보여 줄 한글 이름
 * - badgeClass : Bootstrap 배지 색상 클래스 (높음 빨강 / 보통 노랑 / 낮음 초록)
 */
@Getter
@RequiredArgsConstructor
public enum Priority {
    HIGH("높음", "text-bg-danger"),
    MEDIUM("보통", "text-bg-warning"),
    LOW("낮음", "text-bg-success");

    private final String label;
    private final String badgeClass;

    /** 검색 조건에서 넘어온 글자를 Priority 로 변환. 비어 있거나 잘못된 값이면 null (= 전체) */
    public static Priority fromName(String name) {
        if (name == null || name.isBlank()) {
            return null;
        }
        try {
            return Priority.valueOf(name.trim());
        } catch (IllegalArgumentException e) {
            return null;
        }
    }
}
