package com.example.board.controller;

import com.example.board.dto.BoardListDto;
import com.example.board.dto.BoardRequestDto;
import com.example.board.dto.BoardResponseDto;
import com.example.board.service.BoardService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.validation.BindingResult;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.ModelAttribute;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.servlet.mvc.support.RedirectAttributes;

/**
 * ============================================================
 * Controller — 사용자의 HTTP 요청을 받는 입구
 * ============================================================
 *
 * [역할]
 * 1) GET/POST 등 요청 URL을 메서드에 연결 (@GetMapping, @PostMapping)
 * 2) Service를 호출해 업무 처리
 * 3) Model에 데이터를 담아 Thymeleaf로 전달 (서버 사이드 렌더링)
 * 4) 등록/수정/삭제 후 다른 URL로 이동 (Redirect)
 *
 * [Redirect vs Forward]
 * - Forward (기본 view 이름 반환): 서버 내부에서 화면만 바꿈. URL은 그대로. form 재전송 문제 가능.
 * - Redirect ("redirect:/boards"): 브라우저에게 새 요청을 시키김. URL 변경. PRG 패턴으로 중복 등록 방지.
 *
 * 이 컨트롤러는 Entity를 Model에 넣지 않고 DTO만 넣는다.
 */
@Controller
@RequestMapping("/boards")
@RequiredArgsConstructor
public class BoardController {

    private final BoardService boardService;

    /** 목록 + 검색 + 페이징 */
    @GetMapping
    public String list(
            @RequestParam(required = false) String keyword,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size,
            Model model
    ) {
        Pageable pageable = PageRequest.of(page, size, Sort.by(Sort.Direction.DESC, "id"));
        Page<BoardListDto> boards = boardService.findList(keyword, pageable);

        model.addAttribute("boards", boards);
        model.addAttribute("keyword", keyword == null ? "" : keyword);
        return "board/list"; // templates/board/list.html
    }

    /** 상세 */
    @GetMapping("/{id}")
    public String detail(@PathVariable Long id, Model model) {
        BoardResponseDto board = boardService.findById(id);
        model.addAttribute("board", board);
        return "board/detail";
    }

    /** 등록 폼 (빈 DTO) */
    @GetMapping("/new")
    public String createForm(Model model) {
        model.addAttribute("boardRequest", new BoardRequestDto());
        model.addAttribute("formMode", "create");
        return "board/form";
    }

    /**
     * 등록 처리
     * @Valid : DTO 검증 실행
     * BindingResult : 검증 실패 내용 (반드시 @Valid 바로 뒤에)
     */
    @PostMapping
    public String create(
            @Valid @ModelAttribute("boardRequest") BoardRequestDto boardRequest,
            BindingResult bindingResult,
            Model model,
            RedirectAttributes redirectAttributes
    ) {
        if (bindingResult.hasErrors()) {
            model.addAttribute("formMode", "create");
            return "board/form"; // Forward: 입력값·에러 유지
        }

        Long id = boardService.create(boardRequest);
        // Redirect + Flash message (한 번만 보이는 메시지)
        redirectAttributes.addFlashAttribute("message", "게시글이 등록되었습니다.");
        return "redirect:/boards/" + id; // Redirect
    }

    /** 수정 폼 */
    @GetMapping("/{id}/edit")
    public String editForm(@PathVariable Long id, Model model) {
        BoardResponseDto board = boardService.findById(id);
        BoardRequestDto boardRequest = BoardRequestDto.builder()
                .title(board.getTitle())
                .content(board.getContent())
                .author(board.getAuthor())
                .build();

        model.addAttribute("boardRequest", boardRequest);
        model.addAttribute("boardId", id);
        model.addAttribute("formMode", "edit");
        return "board/edit";
    }

    /** 수정 처리 */
    @PostMapping("/{id}/edit")
    public String update(
            @PathVariable Long id,
            @Valid @ModelAttribute("boardRequest") BoardRequestDto boardRequest,
            BindingResult bindingResult,
            Model model,
            RedirectAttributes redirectAttributes
    ) {
        if (bindingResult.hasErrors()) {
            model.addAttribute("boardId", id);
            model.addAttribute("formMode", "edit");
            return "board/edit";
        }

        boardService.update(id, boardRequest);
        redirectAttributes.addFlashAttribute("message", "게시글이 수정되었습니다.");
        return "redirect:/boards/" + id;
    }

    /** 삭제 (확인은 화면 JS confirm) */
    @PostMapping("/{id}/delete")
    public String delete(@PathVariable Long id, RedirectAttributes redirectAttributes) {
        boardService.delete(id);
        redirectAttributes.addFlashAttribute("message", "게시글이 삭제되었습니다.");
        return "redirect:/boards";
    }
}
