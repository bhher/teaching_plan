package com.example.board;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

/**
 * [파일 역할] 프로그램 시작점(main 메서드)
 * - @SpringBootApplication : 자동 설정 + 컴포넌트 스캔(Controller/Service/Repository 등록)
 * - 이 클래스가 있는 패키지(com.example.board) 하위만 스캔하므로 위치를 바꾸지 마세요.
 */
@SpringBootApplication
public class BoardApplication {

    public static void main(String[] args) {
        SpringApplication.run(BoardApplication.class, args);
    }
}
