package com.example.board;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

/**
 * ============================================================
 * 애플리케이션 진입점 (메인 클래스)
 * ============================================================
 *
 * @SpringBootApplication 이 하는 일 (내부적으로 3가지 포함):
 * 1) @Configuration     - 설정 클래스
 * 2) @EnableAutoConfiguration - 의존성에 맞는 자동 설정
 * 3) @ComponentScan     - 같은 패키지 이하에서 @Controller, @Service 등을 찾음
 *
 * 실행: IDE에서 main 실행 또는 ./gradlew bootRun
 */
@SpringBootApplication
public class SpringbootBoardStudyApplication {

    public static void main(String[] args) {
        SpringApplication.run(SpringbootBoardStudyApplication.class, args);
    }
}
