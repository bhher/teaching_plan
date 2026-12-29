package com.crm.controller;

import com.crm.service.AiService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/ai")
@RequiredArgsConstructor
public class AiController {

    private final AiService aiService;

    @PostMapping("/summarize")
    public Map<String, String> summarize(@RequestBody Map<String, String> req) {
        return aiService.summarizeConsultation(
                req.getOrDefault("title", "상담 요약"),
                req.getOrDefault("content", "")
        );
    }

    @PostMapping("/chat")
    public Map<String, String> chat(@RequestBody Map<String, String> req) {
        return aiService.chat(req.getOrDefault("message", ""));
    }
}
