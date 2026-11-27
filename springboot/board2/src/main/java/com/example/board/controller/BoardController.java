package com.example.board.controller;

import com.example.board.dto.BoardFormDto;
import com.example.board.entity.Board;
import com.example.board.service.BoardService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.validation.BindingResult;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.ModelAttribute;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.servlet.mvc.support.RedirectAttributes;

/**
 * [파일 역할] 요청(URL)을 받아 Service 를 호출하고 보여줄 화면을 정하는 Controller
 * 컨트롤러는 "길 안내"만 합니다. 실제 로직은 Service 가 담당합니다.
 *
 * 실행 순서: 브라우저 요청 → Controller → Service → Repository → DB
 *                         ← 화면(Thymeleaf) ← 결과 데이터 ←
 */
@Controller
@RequiredArgsConstructor
public class BoardController {

    private final BoardService boardService;

    /** 루트 접속 시 목록으로 이동 */
    @GetMapping("/")
    public String home() {
        return "redirect:/board/list";
    }

    /** 목록 + 검색 + 페이징 : GET /board/list?searchType=title&keyword=스프링&page=0 (page 는 0부터) */
    @GetMapping("/board/list")
    public String list(@RequestParam(defaultValue = "title") String searchType,
                       @RequestParam(required = false) String keyword,
                       @RequestParam(defaultValue = "0") int page,
                       Model model) {
        model.addAttribute("boards", boardService.search(searchType, keyword, page));
        model.addAttribute("searchType", searchType);
        model.addAttribute("keyword", keyword);
        return "board/list"; // templates/board/list.html
    }

    /** 글쓰기 화면 */
    @GetMapping("/board/write")
    public String writeForm(Model model) {
        model.addAttribute("boardFormDto", new BoardFormDto());
        model.addAttribute("isEdit", false);
        return "board/form";
    }

    /** 글쓰기 처리 : 검증 실패 시 폼으로 되돌아가고, 성공하면 목록으로 redirect */
    @PostMapping("/board/write")
    public String write(@Valid @ModelAttribute BoardFormDto boardFormDto,
                        BindingResult bindingResult,
                        Model model,
                        RedirectAttributes redirectAttributes) {
        if (bindingResult.hasErrors()) {
            model.addAttribute("isEdit", false);
            return "board/form";
        }
        boardService.create(boardFormDto);
        redirectAttributes.addFlashAttribute("message", "게시글이 등록되었습니다.");
        return "redirect:/board/list";
    }

    /** 상세 화면 (조회수 +1) */
    @GetMapping("/board/detail/{id}")
    public String detail(@PathVariable Long id, Model model) {
        Board board = boardService.getBoardAndIncreaseView(id);
        model.addAttribute("board", board);
        return "board/detail";
    }

    /** 수정 화면 : 기존 값을 폼에 채워서 보여줌 */
    @GetMapping("/board/edit/{id}")
    public String editForm(@PathVariable Long id, Model model) {
        Board board = boardService.getBoard(id);
        model.addAttribute("boardFormDto", BoardFormDto.from(board));
        model.addAttribute("isEdit", true);
        model.addAttribute("boardId", id);
        return "board/form";
    }

    /** 수정 처리 : 성공하면 상세 화면으로 redirect */
    @PostMapping("/board/edit/{id}")
    public String edit(@PathVariable Long id,
                       @Valid @ModelAttribute BoardFormDto boardFormDto,
                       BindingResult bindingResult,
                       Model model,
                       RedirectAttributes redirectAttributes) {
        if (bindingResult.hasErrors()) {
            model.addAttribute("isEdit", true);
            model.addAttribute("boardId", id);
            return "board/form";
        }
        boardService.update(id, boardFormDto);
        redirectAttributes.addFlashAttribute("message", "게시글이 수정되었습니다.");
        return "redirect:/board/detail/" + id;
    }

    /** 삭제 처리 : 반드시 POST (GET 삭제는 위험) */
    @PostMapping("/board/delete/{id}")
    public String delete(@PathVariable Long id, RedirectAttributes redirectAttributes) {
        boardService.delete(id);
        redirectAttributes.addFlashAttribute("message", "게시글이 삭제되었습니다.");
        return "redirect:/board/list";
    }
}
