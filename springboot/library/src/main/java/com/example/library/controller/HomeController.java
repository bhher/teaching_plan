package com.example.library.controller;

import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;

/**
 * [Controller] 사이트 첫 주소(http://localhost:8080/)로 들어오면 도서 목록으로 보내 줍니다.
 */
@Controller
public class HomeController {

    @GetMapping("/")
    public String home() {
        return "redirect:/books";
    }
}
