package com.crm.service;

import com.crm.repository.CustomerRepository;
import com.crm.repository.OrderRepository;
import com.crm.repository.ProductionRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.MediaType;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestClient;

import java.util.List;
import java.util.Map;

@Service
@RequiredArgsConstructor
public class AiService {

    private final CustomerRepository customerRepository;
    private final OrderRepository orderRepository;
    private final ProductionRepository productionRepository;

    @Value("${ai.openai.api-key:}")
    private String apiKey;

    @Value("${ai.openai.model:gpt-4o-mini}")
    private String model;

    @Value("${ai.openai.url:https://api.openai.com/v1/chat/completions}")
    private String apiUrl;

    public Map<String, String> summarizeConsultation(String title, String content) {
        String sentiment = detectSentiment(content);

        if (apiKey != null && !apiKey.isBlank()) {
            try {
                String systemPrompt = "당신은 B2B 제조/유통 CRM 상담 요약 전문가입니다. 상담 내용을 핵심 요청, 주요 이슈, 후속 조치 3줄 이내의 한국어 불릿으로 간결하게 요약하세요.";
                String userPrompt = "제목: " + title + "\n내용: " + content;
                String summary = callOpenAi(systemPrompt, userPrompt);
                return Map.of("summary", summary, "sentiment", sentiment, "provider", "openai");
            } catch (Exception ignored) {
                // API 오류 시 폴백
            }
        }

        String fallbackSummary = buildRuleBasedSummary(title, content, sentiment);
        return Map.of("summary", fallbackSummary, "sentiment", sentiment, "provider", "fallback");
    }

    public Map<String, String> chat(String message) {
        long customerCount = customerRepository.count();
        long orderCount = orderRepository.count();
        long productionCount = productionRepository.count();

        if (apiKey != null && !apiKey.isBlank()) {
            try {
                String systemPrompt = String.format(
                        "당신은 친절한 CRM 고객 문의 AI 챗봇입니다. 현재 시스템에는 고객 %d명, 주문 %d건, 생산 기록 %d건이 등록되어 있습니다. 한국어로 명확하고 친절하게 답변하세요.",
                        customerCount, orderCount, productionCount
                );
                String reply = callOpenAi(systemPrompt, message);
                return Map.of("reply", reply, "provider", "openai");
            } catch (Exception ignored) {
                // API 오류 시 폴백
            }
        }

        String reply = buildRuleBasedChatReply(message, customerCount, orderCount, productionCount);
        return Map.of("reply", reply, "provider", "fallback");
    }

    @SuppressWarnings("unchecked")
    private String callOpenAi(String systemPrompt, String userPrompt) {
        RestClient client = RestClient.create();
        Map<String, Object> body = Map.of(
                "model", model,
                "temperature", 0.3,
                "messages", List.of(
                        Map.of("role", "system", "content", systemPrompt),
                        Map.of("role", "user", "content", userPrompt)
                )
        );

        Map<String, Object> response = client.post()
                .uri(apiUrl)
                .header("Authorization", "Bearer " + apiKey)
                .contentType(MediaType.APPLICATION_JSON)
                .body(body)
                .retrieve()
                .body(Map.class);

        if (response == null || !response.containsKey("choices")) {
            throw new IllegalStateException("OpenAI 응답이 비어 있습니다.");
        }
        List<Map<String, Object>> choices = (List<Map<String, Object>>) response.get("choices");
        Map<String, Object> msg = (Map<String, Object>) choices.get(0).get("message");
        return String.valueOf(msg.get("content")).trim();
    }

    private String detectSentiment(String text) {
        if (text == null) return "중립";
        if (text.contains("불량") || text.contains("지연") || text.contains("불만") || text.contains("환불") || text.contains("취소") || text.contains("오류")) {
            return "불만";
        }
        if (text.contains("감사") || text.contains("만족") || text.contains("추가 주문") || text.contains("좋")) {
            return "긍정";
        }
        return "중립";
    }

    private String buildRuleBasedSummary(String title, String content, String sentiment) {
        String firstSentence = content == null ? "" : content.split("[.\\n]")[0].trim();
        if (firstSentence.length() > 70) {
            firstSentence = firstSentence.substring(0, 70) + "...";
        }
        String action = switch (sentiment) {
            case "불만" -> "품질/CS 담당자 즉시 배정 및 당일 회신 필요";
            case "긍정" -> "추가 영업 기회(업셀링) 검토 및 감사 안내";
            default -> "담당 부서 확인 후 24시간 이내 회신";
        };
        return "• 상담 주제: " + (title == null || title.isBlank() ? "일반 문의" : title)
                + "\n• 핵심 내용: " + firstSentence
                + "\n• 권장 조치: " + action;
    }

    private String buildRuleBasedChatReply(String message, long customers, long orders, long productions) {
        String q = message == null ? "" : message.toLowerCase();
        if (q.contains("배송") || q.contains("납기") || q.contains("주문")) {
            return "주문 및 배송 문의시군요! 현재 시스템에 총 " + orders + "건의 주문이 등록되어 있습니다. [주문 관리] 메뉴에서 주문 상태(PENDING → PROCESSING → SHIPPED → COMPLETED)를 실시간으로 확인하거나 변경할 수 있습니다.";
        }
        if (q.contains("불량") || q.contains("교환") || q.contains("환불") || q.contains("as")) {
            return "제품 불량/교환 문의는 [상담 관리]에 등록해 주시면 AI가 자동으로 이슈를 요약하고 우선순위를 분류합니다. 초기 불량 건은 품질팀 확인 후 즉시 맞교환 절차가 진행됩니다.";
        }
        if (q.contains("생산") || q.contains("라인") || q.contains("재고")) {
            return "현재 생산 기록은 총 " + productions + "건입니다. [생산 관리] 메뉴에서 라인별 목표 수량 대비 달성률과 불량률을 한눈에 확인하실 수 있습니다.";
        }
        if (q.contains("고객") || q.contains("등급") || q.contains("vip")) {
            return "현재 등록된 고객은 총 " + customers + "명입니다. 고객 등급(VIP, GOLD, SILVER, BRONZE)과 상태는 [고객 관리] 메뉴에서 등록·수정할 수 있습니다.";
        }
        return "안녕하세요! CRM AI 도우미입니다. 현재 고객 " + customers + "명, 주문 " + orders + "건, 생산 " + productions
                + "건의 데이터를 관리 중입니다. '주문/배송', '불량/교환', '생산/라인', '고객/VIP' 등으로 질문해 보세요. (환경변수 OPENAI_API_KEY를 설정하면 실제 GPT 모델로 응답합니다.)";
    }
}
