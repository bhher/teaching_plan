package com.example.library.service;

import com.example.library.entity.Book;
import com.example.library.repository.BookRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Sort;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

/**
 * [Service] 비즈니스 로직(업무 규칙)을 담당합니다.
 *
 *   Controller  : 요청을 받고 화면을 고른다 (판단은 하지 않음)
 *   Service     : "대여 가능한 도서만 대여할 수 있다" 같은 규칙을 검사하고 처리한다  <- 여기
 *   Repository  : DB 에 저장/조회한다
 *
 * Lombok @RequiredArgsConstructor : final 필드(bookRepository)를 받는 생성자를 자동으로 만들어 줍니다.
 *   -> 스프링이 BookRepository 를 알아서 넣어 줍니다. (의존성 주입)
 *
 * @Transactional : 메서드 하나를 "한 묶음 작업"으로 처리합니다. 중간에 오류가 나면 DB 변경을 모두 취소합니다.
 *   - 클래스 위의 readOnly = true : 기본은 "조회 전용" (빠르고 안전)
 *   - 등록/수정/삭제/대여/반납 메서드에는 @Transactional 을 따로 붙여 "쓰기 가능"으로 바꿉니다.
 */
@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class BookService {

    private final BookRepository bookRepository;

    // ================= 조회 =================

    /** 전체 도서 목록 (최근 등록한 도서가 위로) */
    public List<Book> findAll() {
        return bookRepository.findAll(Sort.by(Sort.Direction.DESC, "id"));
    }

    /** 제목 또는 저자로 검색. 검색어가 없으면 전체 목록을 돌려줍니다. */
    public List<Book> search(String keyword) {
        if (keyword == null || keyword.isBlank()) {
            return findAll();
        }
        return bookRepository
                .findByTitleContainingIgnoreCaseOrAuthorContainingIgnoreCaseOrderByIdDesc(keyword, keyword);
    }

    /** 도서 한 권 조회. 없으면 404 오류(도서를 찾을 수 없습니다)를 발생시킵니다. */
    public Book findById(Long id) {
        return bookRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "해당 도서를 찾을 수 없습니다. (번호: " + id + ")"));
    }

    // ================= 통계 (화면 위쪽 숫자 3개) =================

    public long countAll() {
        return bookRepository.count();
    }

    public long countAvailable() {
        return bookRepository.countByAvailable(true);
    }

    public long countBorrowed() {
        return bookRepository.countByAvailable(false);
    }

    // ================= 등록 / 수정 / 삭제 =================

    /** 도서 등록. 입력 화면의 값 중 제목/저자/출판사/ISBN 만 사용하고, 나머지는 서버가 정합니다. */
    @Transactional
    public Book create(Book form) {
        Book book = new Book();        // 새 도서를 만들고 (id 없음, 대여 가능 상태로 시작)
        copyFields(book, form);        // 입력값 4개를 복사한 뒤
        return bookRepository.save(book); // DB 에 저장 (INSERT)
    }

    /**
     * 도서 수정.
     * DB 에서 꺼낸 도서의 값을 바꾸기만 하면, 메서드가 끝날 때 JPA 가 변경된 것을 알아채고
     * UPDATE 를 자동으로 실행합니다. (변경 감지, Dirty Checking) -> save() 를 따로 부르지 않아도 됩니다.
     * 대여 상태(available)는 수정 화면에서 바꾸지 않으므로 그대로 유지됩니다.
     */
    @Transactional
    public void update(Long id, Book form) {
        Book book = findById(id);
        copyFields(book, form);
    }

    /** 도서 삭제 */
    @Transactional
    public void delete(Long id) {
        Book book = findById(id);
        bookRepository.delete(book);
    }

    // ================= 대여 / 반납 =================

    /**
     * 도서 대여: 대여 가능(true) -> 대여 중(false)
     * 이미 대여 중이면 IllegalStateException 을 던져서, 다시 대여하지 못하게 막습니다.
     */
    @Transactional
    public Book borrow(Long id) {
        Book book = findById(id);
        if (!book.isAvailable()) {
            throw new IllegalStateException("이미 대여 중인 도서입니다. (" + book.getTitle() + ")");
        }
        book.setAvailable(false);
        return book;
    }

    /**
     * 도서 반납: 대여 중(false) -> 대여 가능(true)
     * 대여 중이 아닌 도서는 반납할 수 없습니다.
     */
    @Transactional
    public Book giveBack(Long id) {
        Book book = findById(id);
        if (book.isAvailable()) {
            throw new IllegalStateException("대여 중인 도서가 아닙니다. (" + book.getTitle() + ")");
        }
        book.setAvailable(true);
        return book;
    }

    // ================= 내부 도우미 =================

    /** 등록과 수정에서 똑같이 쓰는 "입력값 4개 복사" (중복 코드를 줄이기 위해 따로 뺌) */
    private void copyFields(Book target, Book source) {
        target.setTitle(source.getTitle());
        target.setAuthor(source.getAuthor());
        target.setPublisher(source.getPublisher());
        target.setIsbn(source.getIsbn());
    }
}
