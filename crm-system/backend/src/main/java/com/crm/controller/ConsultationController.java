package com.crm.controller;

import com.crm.entity.Consultation;
import com.crm.repository.ConsultationRepository;
import com.crm.service.AiService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/consultations")
@RequiredArgsConstructor
public class ConsultationController {

    private final ConsultationRepository consultationRepository;
    private final AiService aiService;

    @GetMapping
    public List<Consultation> list() {
        return consultationRepository.findAllByOrderByConsultedAtDesc();
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public Consultation create(@Valid @RequestBody Consultation consultation) {
        consultation.setId(null);
        return consultationRepository.save(consultation);
    }

    @PostMapping("/{id}/summarize")
    public Consultation summarize(@PathVariable Long id) {
        Consultation consultation = consultationRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "상담 내역을 찾을 수 없습니다."));
        Map<String, String> result = aiService.summarizeConsultation(consultation.getTitle(), consultation.getContent());
        consultation.setAiSummary(result.get("summary"));
        consultation.setSentiment(result.get("sentiment"));
        return consultationRepository.save(consultation);
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void delete(@PathVariable Long id) {
        if (!consultationRepository.existsById(id)) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "상담 내역을 찾을 수 없습니다.");
        }
        consultationRepository.deleteById(id);
    }
}
