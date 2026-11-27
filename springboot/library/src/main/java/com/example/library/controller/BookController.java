package com.example.library.controller;

import com.example.library.entity.Book;
import com.example.library.service.BookService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.propertyeditors.StringTrimmerEditor;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.validation.BindingResult;
import org.springframework.web.bind.WebDataBinder;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.InitBinder;
import org.springframework.web.bind.annotation.ModelAttribute;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.servlet.mvc.support.RedirectAttributes;

import java.util.List;

/**
 * [Controller] 브라우저의 요청(URL)을 받아서 Service 를 호출하고, 보여 줄 화면(html)을 고르는 클래스입니다.
 * 업무 규칙(대여 가능한지 검사 등)은 Service 가 하고, Controller 는 "연결"만 담당합니다.
 *
 *  - @Controller            : 이 클래스가 요청을 처리한다는 표시
 *  - @RequestMapping        : 이 클래스의 모든 URL 은 /books 로 시작
 *  - @GetMapping / @PostMapping : 조회(화면 요청)는 GET, 등록/수정/삭제/대여/반납(데이터 변경)은 POST
 *  - @PathVariable          : URL 안의 값을 꺼냄.   /books/edit/3  -> id = 3
 *  - @RequestParam          : ?뒤의 값을 꺼냄.      /books/search?keyword=자바 -> keyword = "자바"
 *  - Model                  : 화면(html)에 전달할 데이터를 담는 상자
 *  - "redirect:/books"      : 처리 후 목록 주소로 다시 이동 (새로고침해도 등록이 반복되지 않게 함)
 *  - RedirectAttributes     : 이동한 화면에서 "한 번만" 보여 줄 안내 문구를 전달
 */
@Controller
@RequestMapping("/books")
@RequiredArgsConstructor
public class BookController {

    private final BookService bookService;

    /**
     * 입력값 앞뒤 공백을 지우고, 비어 있으면 null 로 바꿉니다.
     * -> "   " 만 입력해도 "입력해 주세요" 검사에 걸리고, 검색어에 공백만 있으면 전체 목록이 나옵니다.
     */
    @InitBinder
    public void initBinder(WebDataBinder binder) {
        binder.registerCustomEditor(String.class, new StringTrimmerEditor(true));
    }

    // ================= 목록 / 검색 =================

    /** GET /books : 도서 목록 */
    @GetMapping
    public String list(Model model) {
        fillListPage(model, bookService.findAll(), null);
        return "books/list"; // templates/books/list.html
    }

    /** GET /books/search?keyword=자바 : 제목 또는 저자로 검색 (검색어가 없으면 전체 목록) */
    @GetMapping("/search")
    public String search(@RequestParam(required = false) String keyword, Model model) {
        fillListPage(model, bookService.search(keyword), keyword);
        return "books/list";
    }

    // ================= 등록 =================

    /** GET /books/new : 등록 화면 (빈 Book 을 담아서 보냄) */
    @GetMapping("/new")
    public String newForm(Model model) {
        model.addAttribute("book", new Book());
        return "books/form";
    }

    /**
     * POST /books : 등록 처리
     *  - @Valid          : Book 에 붙인 @NotBlank 등의 검사를 실행
     *  - BindingResult   : 검사 결과(오류)가 담김. @Valid 바로 뒤에 써야 합니다.
     *  오류가 있으면 등록하지 않고 입력 화면으로 돌아가 오류 문구를 보여 줍니다.
     */
    @PostMapping
    public String create(@Valid @ModelAttribute("book") Book book, BindingResult bindingResult,
                         RedirectAttributes redirectAttributes) {
        if (bindingResult.hasErrors()) {
            return "books/form";
        }
        bookService.create(book);
        redirectAttributes.addFlashAttribute("message", "도서가 등록되었습니다.");
        return "redirect:/books";
    }

    // ================= 상세 =================

    /** GET /books/{id} : 도서 상세 화면 */
    @GetMapping("/{id}")
    public String detail(@PathVariable Long id, Model model) {
        model.addAttribute("book", bookService.findById(id));
        return "books/detail";
    }

    // ================= 수정 =================

    /** GET /books/edit/{id} : 수정 화면 (기존 도서 정보를 채워서 보여 줌) */
    @GetMapping("/edit/{id}")
    public String editForm(@PathVariable Long id, Model model) {
        model.addAttribute("book", bookService.findById(id));
        return "books/form"; // 등록 화면과 같은 form.html 을 사용 (book.id 가 있으면 수정 모드)
    }

    /** POST /books/update/{id} : 수정 처리 */
    @PostMapping("/update/{id}")
    public String update(@PathVariable Long id, @Valid @ModelAttribute("book") Book book,
                         BindingResult bindingResult, RedirectAttributes redirectAttributes) {
        if (bindingResult.hasErrors()) {
            book.setId(id); // 입력 화면이 "수정 모드"로 다시 보이도록 번호를 넣어 줌
            return "books/form";
        }
        bookService.update(id, book);
        redirectAttributes.addFlashAttribute("message", "도서 정보가 수정되었습니다.");
        return "redirect:/books/" + id;
    }

    // ================= 삭제 =================

    /** POST /books/delete/{id} : 삭제 처리 (확인 창은 화면에서 띄움) */
    @PostMapping("/delete/{id}")
    public String delete(@PathVariable Long id, RedirectAttributes redirectAttributes) {
        bookService.delete(id);
        redirectAttributes.addFlashAttribute("message", "도서가 삭제되었습니다.");
        return "redirect:/books";
    }

    // ================= 대여 / 반납 =================

    /**
     * POST /books/borrow/{id} : 대여 처리
     *  - from : 어느 화면에서 눌렀는지 ("list" 또는 "detail"). 처리 후 그 화면으로 돌아가기 위해 사용
     *  - 이미 대여 중이면 Service 가 IllegalStateException 을 던지므로 try-catch 로 잡아서 오류 문구를 보여 줍니다.
     */
    @PostMapping("/borrow/{id}")
    public String borrow(@PathVariable Long id, @RequestParam(defaultValue = "list") String from,
                         RedirectAttributes redirectAttributes) {
        try {
            Book book = bookService.borrow(id);
            redirectAttributes.addFlashAttribute("message", "'" + book.getTitle() + "' 도서를 대여했습니다.");
        } catch (IllegalStateException e) {
            redirectAttributes.addFlashAttribute("error", e.getMessage());
        }
        return redirectAfterAction(id, from);
    }

    /** POST /books/return/{id} : 반납 처리 */
    @PostMapping("/return/{id}")
    public String giveBack(@PathVariable Long id, @RequestParam(defaultValue = "list") String from,
                           RedirectAttributes redirectAttributes) {
        try {
            Book book = bookService.giveBack(id);
            redirectAttributes.addFlashAttribute("message", "'" + book.getTitle() + "' 도서를 반납했습니다.");
        } catch (IllegalStateException e) {
            redirectAttributes.addFlashAttribute("error", e.getMessage());
        }
        return redirectAfterAction(id, from);
    }

    // ================= 내부 도우미 =================

    /** 목록 화면에 필요한 값(도서 목록, 검색어, 통계 숫자 3개)을 한꺼번에 담습니다. (목록/검색이 같이 사용) */
    private void fillListPage(Model model, List<Book> books, String keyword) {
        model.addAttribute("books", books);
        model.addAttribute("keyword", keyword);
        model.addAttribute("totalCount", bookService.countAll());
        model.addAttribute("availableCount", bookService.countAvailable());
        model.addAttribute("borrowedCount", bookService.countBorrowed());
    }

    /** 대여/반납 후 돌아갈 주소: 상세 화면에서 눌렀으면 상세로, 아니면 목록으로 */
    private String redirectAfterAction(Long id, String from) {
        return "detail".equals(from) ? "redirect:/books/" + id : "redirect:/books";
    }
}
