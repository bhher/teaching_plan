package com.example.board.service;

/**
 * DTO ↔ Entity 변환 방식 (교육용 비교)
 * 학습 페이지에서 같은 등록/조회를 4가지 방식으로 체험할 때 사용한다.
 */
public enum ConversionStyle {
    CONSTRUCTOR("생성자"),
    STATIC_FACTORY("정적 생성 메서드"),
    BUILDER("Builder"),
    MAPPER("Mapper");

    private final String label;

    ConversionStyle(String label) {
        this.label = label;
    }

    public String getLabel() {
        return label;
    }
}
