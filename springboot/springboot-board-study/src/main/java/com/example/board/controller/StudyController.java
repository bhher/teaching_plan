package com.example.board.controller;

import com.example.board.dto.BoardRequestDto;
import com.example.board.dto.BoardResponseDto;
import com.example.board.service.BoardService;
import com.example.board.service.ConversionStyle;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.validation.BindingResult;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.ModelAttribute;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.servlet.mvc.support.RedirectAttributes;

/**
 * ============================================================
 * 학습용 컨트롤러 — DTO ↔ Entity 변환 4가지 비교
 * ============================================================
 *
 * 같은 "등록 + 조회"를 생성자/정적메서드/Builder/Mapper로 실행해 보고
 * 결과 DTO를 화면에 보여 준다.
 */
@Controller
@RequestMapping("/study")
@RequiredArgsConstructor
public class StudyController {

    private final BoardService boardService;

    @GetMapping("/dto-mapping")
    public String dtoMappingPage(
            @RequestParam(defaultValue = "MAPPER") ConversionStyle style,
            Model model
    ) {
        model.addAttribute("styles", ConversionStyle.values());
        model.addAttribute("selectedStyle", style);
        model.addAttribute("boardRequest", new BoardRequestDto());
        return "study/dto-mapping";
    }

    @PostMapping("/dto-mapping")
    public String dtoMappingDemo(
            @RequestParam ConversionStyle style,
            @Valid @ModelAttribute("boardRequest") BoardRequestDto boardRequest,
            BindingResult bindingResult,
            Model model,
            RedirectAttributes redirectAttributes
    ) {
        model.addAttribute("styles", ConversionStyle.values());
        model.addAttribute("selectedStyle", style);

        if (bindingResult.hasErrors()) {
            return "study/dto-mapping";
        }

        BoardResponseDto result = boardService.createAndReadWithStyle(boardRequest, style);
        model.addAttribute("result", result);
        model.addAttribute("boardRequest", new BoardRequestDto());
        redirectAttributes.addFlashAttribute("message",
                style.getLabel() + " 방식으로 등록·조회에 성공했습니다. (id=" + result.getId() + ")");
        redirectAttributes.addFlashAttribute("result", result);
        redirectAttributes.addAttribute("style", style.name());
        return "redirect:/study/dto-mapping";
    }
}
