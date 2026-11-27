package com.example.library.repository;

import com.example.library.entity.Book;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

/**
 * [Repository] DB 에 접근해서 도서를 저장/조회/삭제하는 인터페이스입니다.
 *
 * JpaRepository<Book, Long> 을 상속받으면 아래 메서드를 직접 만들지 않아도 바로 사용할 수 있습니다.
 *   save(book)     : 저장(등록) / 수정
 *   findById(id)   : 번호로 한 권 조회 (결과는 Optional)
 *   findAll()      : 전체 조회
 *   delete(book)   : 삭제
 *   count()        : 전체 개수
 *   (<Book, Long> = 다루는 Entity 종류, 기본키(id)의 자료형)
 *
 * 구현 클래스(class)를 만들지 않아도 됩니다. 스프링이 실행할 때 자동으로 만들어 줍니다.
 */
public interface BookRepository extends JpaRepository<Book, Long> {

    /**
     * [메서드 쿼리] 메서드 이름만 규칙대로 지으면 SQL 이 자동으로 만들어집니다.
     *
     *   findBy               : SELECT ... WHERE
     *   TitleContaining      : title LIKE '%검색어%'
     *   IgnoreCase           : 대소문자 구분 안 함
     *   Or                   : 또는
     *   AuthorContaining     : author LIKE '%검색어%'
     *   OrderByIdDesc        : ORDER BY id DESC (최근 등록한 도서가 위로)
     *
     * 즉 "제목에 검색어가 들어 있거나, 저자에 검색어가 들어 있는 도서"를 찾습니다.
     */
    List<Book> findByTitleContainingIgnoreCaseOrAuthorContainingIgnoreCaseOrderByIdDesc(String title, String author);

    /** available 값이 true/false 인 도서가 몇 권인지 셉니다. (대여 가능 N권 / 대여 중 N권) */
    long countByAvailable(boolean available);
}
