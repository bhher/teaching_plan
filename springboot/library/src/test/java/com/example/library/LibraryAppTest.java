package com.example.library;

import com.example.library.entity.Book;
import com.example.library.repository.BookRepository;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.transaction.annotation.Transactional;

import static org.assertj.core.api.Assertions.assertThat;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.content;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.flash;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.model;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.redirectedUrl;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.view;

/**
 * My Library 전체 기능 자동 테스트 (MySQL 대신 메모리 DB H2 사용: application-test.properties)
 * @Transactional : 테스트가 끝나면 DB 변경을 자동으로 되돌려 서로 영향을 주지 않게 합니다.
 */
@SpringBootTest
@AutoConfigureMockMvc
@ActiveProfiles("test")
@Transactional
class LibraryAppTest {

    @Autowired
    MockMvc mockMvc;

    @Autowired
    BookRepository bookRepository;

    /** 테스트용 도서 저장 도우미 */
    private Book saveBook(String title, String author, boolean available) {
        Book book = new Book();
        book.setTitle(title);
        book.setAuthor(author);
        book.setPublisher("테스트출판사");
        book.setIsbn("978-00-0000-000-0");
        book.setAvailable(available);
        return bookRepository.save(book);
    }

    // ---------------- 목록 / 통계 ----------------

    @Test
    @DisplayName("루트 주소는 도서 목록으로 이동한다")
    void rootRedirects() throws Exception {
        mockMvc.perform(get("/"))
                .andExpect(status().is3xxRedirection())
                .andExpect(redirectedUrl("/books"));
    }

    @Test
    @DisplayName("도서 목록 화면에 전체/대여 가능/대여 중 통계가 계산된다")
    void listShowsStats() throws Exception {
        saveBook("자바", "김자바", true);
        saveBook("스프링", "이스프링", true);
        saveBook("SQL", "박에스", false);

        mockMvc.perform(get("/books"))
                .andExpect(status().isOk())
                .andExpect(view().name("books/list"))
                .andExpect(model().attribute("totalCount", 3L))
                .andExpect(model().attribute("availableCount", 2L))
                .andExpect(model().attribute("borrowedCount", 1L))
                .andExpect(content().string(org.hamcrest.Matchers.containsString("도서 관리 시스템")))
                .andExpect(content().string(org.hamcrest.Matchers.containsString("대여 가능")))
                .andExpect(content().string(org.hamcrest.Matchers.containsString("대여 중")));
    }

    @Test
    @DisplayName("최근 등록한 도서가 목록 위쪽에 나온다")
    void listIsNewestFirst() throws Exception {
        saveBook("첫번째", "저자", true);
        saveBook("두번째", "저자", true);

        mockMvc.perform(get("/books"))
                .andExpect(status().isOk())
                .andExpect(result -> {
                    String html = result.getResponse().getContentAsString();
                    assertThat(html.indexOf("두번째")).isLessThan(html.indexOf("첫번째"));
                });
    }

    // ---------------- 등록 ----------------

    @Test
    @DisplayName("도서 등록: 입력값이 올바르면 저장되고 대여 가능 상태로 시작한다")
    void createBook() throws Exception {
        mockMvc.perform(post("/books")
                        .param("title", "  스프링 부트 입문  ")
                        .param("author", "김개발")
                        .param("publisher", "코드하우스")
                        .param("isbn", "978-89-0000-000-0"))
                .andExpect(status().is3xxRedirection())
                .andExpect(redirectedUrl("/books"))
                .andExpect(flash().attributeExists("message"));

        assertThat(bookRepository.count()).isEqualTo(1);
        Book saved = bookRepository.findAll().get(0);
        assertThat(saved.getTitle()).isEqualTo("스프링 부트 입문"); // 앞뒤 공백 제거
        assertThat(saved.isAvailable()).isTrue();
        assertThat(saved.getCreatedAt()).isNotNull();
    }

    @Test
    @DisplayName("도서 등록: 폼에서 id/available 을 조작해 보내도 무시한다")
    void createIgnoresTamperedFields() throws Exception {
        mockMvc.perform(post("/books")
                        .param("id", "999")
                        .param("available", "false")
                        .param("title", "조작 시도")
                        .param("author", "저자")
                        .param("publisher", "출판사")
                        .param("isbn", "978-89-0000-000-0"))
                .andExpect(status().is3xxRedirection());

        Book saved = bookRepository.findAll().get(0);
        assertThat(saved.getId()).isNotEqualTo(999L);
        assertThat(saved.isAvailable()).isTrue();
    }

    @Test
    @DisplayName("도서 등록: 빈 값이나 공백, 잘못된 ISBN 이면 저장하지 않고 입력 화면에 오류를 보여 준다")
    void createValidation() throws Exception {
        mockMvc.perform(post("/books")
                        .param("title", "")
                        .param("author", "   ")
                        .param("publisher", "출판사")
                        .param("isbn", "abc"))
                .andExpect(status().isOk())
                .andExpect(view().name("books/form"))
                .andExpect(model().attributeHasFieldErrors("book", "title", "author", "isbn"));

        assertThat(bookRepository.count()).isZero();
    }

    // ---------------- 상세 / 수정 ----------------

    @Test
    @DisplayName("도서 상세: 있는 도서는 보이고, 없는 도서는 404")
    void detail() throws Exception {
        Book book = saveBook("상세 도서", "저자", true);

        mockMvc.perform(get("/books/" + book.getId()))
                .andExpect(status().isOk())
                .andExpect(view().name("books/detail"))
                .andExpect(content().string(org.hamcrest.Matchers.containsString("상세 도서")));

        mockMvc.perform(get("/books/99999"))
                .andExpect(status().isNotFound());
    }

    @Test
    @DisplayName("도서 수정 화면에는 기존 정보가 채워진다")
    void editForm() throws Exception {
        Book book = saveBook("수정 전", "저자", true);

        mockMvc.perform(get("/books/edit/" + book.getId()))
                .andExpect(status().isOk())
                .andExpect(view().name("books/form"))
                .andExpect(content().string(org.hamcrest.Matchers.containsString("수정 전")))
                .andExpect(content().string(org.hamcrest.Matchers.containsString("도서 수정")));
    }

    @Test
    @DisplayName("도서 수정: 정보가 바뀌고 대여 상태는 그대로 유지된다")
    void updateBook() throws Exception {
        Book book = saveBook("수정 전", "저자", false); // 대여 중인 도서

        mockMvc.perform(post("/books/update/" + book.getId())
                        .param("title", "수정 후")
                        .param("author", "새 저자")
                        .param("publisher", "새 출판사")
                        .param("isbn", "978-11-1111-111-1"))
                .andExpect(status().is3xxRedirection())
                .andExpect(redirectedUrl("/books/" + book.getId()));

        Book updated = bookRepository.findById(book.getId()).orElseThrow();
        assertThat(updated.getTitle()).isEqualTo("수정 후");
        assertThat(updated.getAuthor()).isEqualTo("새 저자");
        assertThat(updated.getIsbn()).isEqualTo("978-11-1111-111-1");
        assertThat(updated.isAvailable()).isFalse(); // 대여 상태 유지
    }

    @Test
    @DisplayName("도서 수정: 잘못된 입력이면 수정 모드 화면으로 돌아간다")
    void updateValidation() throws Exception {
        Book book = saveBook("원래 제목", "저자", true);

        mockMvc.perform(post("/books/update/" + book.getId())
                        .param("title", "")
                        .param("author", "저자")
                        .param("publisher", "출판사")
                        .param("isbn", "978-11-1111-111-1"))
                .andExpect(status().isOk())
                .andExpect(view().name("books/form"))
                .andExpect(model().attributeHasFieldErrors("book", "title"))
                .andExpect(content().string(org.hamcrest.Matchers.containsString("도서 수정"))); // 수정 모드 유지

        assertThat(bookRepository.findById(book.getId()).orElseThrow().getTitle()).isEqualTo("원래 제목");
    }

    // ---------------- 삭제 ----------------

    @Test
    @DisplayName("도서 삭제: DB 에서 삭제된다")
    void deleteBook() throws Exception {
        Book book = saveBook("삭제할 도서", "저자", true);

        mockMvc.perform(post("/books/delete/" + book.getId()))
                .andExpect(status().is3xxRedirection())
                .andExpect(redirectedUrl("/books"));

        assertThat(bookRepository.findById(book.getId())).isEmpty();
    }

    // ---------------- 검색 ----------------

    @Test
    @DisplayName("검색: 제목 또는 저자, 대소문자 구분 없이, 검색어가 없으면 전체")
    void search() throws Exception {
        saveBook("Spring Boot 입문", "김개발", true);
        saveBook("자바의 정석", "남궁성", true);
        saveBook("SQL 첫걸음", "김개발", true);

        // 제목으로 (대소문자 무시)
        mockMvc.perform(get("/books/search").param("keyword", "spring"))
                .andExpect(model().attribute("books", org.hamcrest.Matchers.hasSize(1)));

        // 저자로
        mockMvc.perform(get("/books/search").param("keyword", "김개발"))
                .andExpect(model().attribute("books", org.hamcrest.Matchers.hasSize(2)));

        // 앞뒤 공백은 무시
        mockMvc.perform(get("/books/search").param("keyword", "  정석  "))
                .andExpect(model().attribute("books", org.hamcrest.Matchers.hasSize(1)));

        // 결과 없음
        mockMvc.perform(get("/books/search").param("keyword", "없는책"))
                .andExpect(model().attribute("books", org.hamcrest.Matchers.hasSize(0)))
                .andExpect(content().string(org.hamcrest.Matchers.containsString("검색 결과가 없습니다")));

        // 검색어가 없거나 공백이면 전체 목록
        mockMvc.perform(get("/books/search"))
                .andExpect(model().attribute("books", org.hamcrest.Matchers.hasSize(3)));
        mockMvc.perform(get("/books/search").param("keyword", "   "))
                .andExpect(model().attribute("books", org.hamcrest.Matchers.hasSize(3)));
    }

    // ---------------- 대여 / 반납 ----------------

    @Test
    @DisplayName("대여: 대여 가능 도서는 대여 중으로 바뀐다")
    void borrow() throws Exception {
        Book book = saveBook("대여할 도서", "저자", true);

        mockMvc.perform(post("/books/borrow/" + book.getId()))
                .andExpect(status().is3xxRedirection())
                .andExpect(redirectedUrl("/books"))
                .andExpect(flash().attributeExists("message"));

        assertThat(bookRepository.findById(book.getId()).orElseThrow().isAvailable()).isFalse();
    }

    @Test
    @DisplayName("대여: 이미 대여 중인 도서는 다시 대여할 수 없다")
    void borrowTwice() throws Exception {
        Book book = saveBook("대여 중 도서", "저자", false);

        mockMvc.perform(post("/books/borrow/" + book.getId()))
                .andExpect(status().is3xxRedirection())
                .andExpect(flash().attributeExists("error"))
                .andExpect(flash().attributeCount(1)); // message 는 없고 error 만 있음

        assertThat(bookRepository.findById(book.getId()).orElseThrow().isAvailable()).isFalse();
    }

    @Test
    @DisplayName("반납: 대여 중인 도서는 대여 가능으로 바뀐다")
    void giveBack() throws Exception {
        Book book = saveBook("반납할 도서", "저자", false);

        mockMvc.perform(post("/books/return/" + book.getId()))
                .andExpect(status().is3xxRedirection())
                .andExpect(flash().attributeExists("message"));

        assertThat(bookRepository.findById(book.getId()).orElseThrow().isAvailable()).isTrue();
    }

    @Test
    @DisplayName("반납: 대여 중이 아닌 도서는 반납할 수 없다")
    void giveBackWhenAvailable() throws Exception {
        Book book = saveBook("대여 가능 도서", "저자", true);

        mockMvc.perform(post("/books/return/" + book.getId()))
                .andExpect(status().is3xxRedirection())
                .andExpect(flash().attributeExists("error"));

        assertThat(bookRepository.findById(book.getId()).orElseThrow().isAvailable()).isTrue();
    }

    @Test
    @DisplayName("대여/반납 후 돌아가는 화면: 상세에서 눌렀으면 상세로, 기본은 목록으로")
    void redirectAfterBorrow() throws Exception {
        Book book = saveBook("이동 확인", "저자", true);

        mockMvc.perform(post("/books/borrow/" + book.getId()).param("from", "detail"))
                .andExpect(redirectedUrl("/books/" + book.getId()));

        mockMvc.perform(post("/books/return/" + book.getId()).param("from", "list"))
                .andExpect(redirectedUrl("/books"));

        // 알 수 없는 값(외부 주소 등)은 무시하고 목록으로
        mockMvc.perform(post("/books/borrow/" + book.getId()).param("from", "http://evil.example"))
                .andExpect(redirectedUrl("/books"));
    }

    @Test
    @DisplayName("없는 도서를 대여하면 404")
    void borrowNotFound() throws Exception {
        mockMvc.perform(post("/books/borrow/99999"))
                .andExpect(status().isNotFound());
    }
}
