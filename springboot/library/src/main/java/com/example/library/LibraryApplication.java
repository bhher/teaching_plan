package com.example.library;

import com.example.library.entity.Book;
import com.example.library.repository.BookRepository;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;

import java.util.List;

/**
 * [시작 클래스] main 메서드를 실행하면 스프링 부트가 시작되고 내장 Tomcat 서버가 켜집니다.
 * 실행 후 브라우저에서 http://localhost:8080 으로 접속하세요.
 *
 * @SpringBootApplication : 이 패키지(com.example.library) 아래의
 *   Controller, Service, Repository, Entity 를 자동으로 찾아서 등록해 줍니다.
 */
@SpringBootApplication
public class LibraryApplication {

    public static void main(String[] args) {
        SpringApplication.run(LibraryApplication.class, args);
    }

    /**
     * [샘플 데이터] 앱이 시작될 때 한 번 실행됩니다.
     * 도서가 하나도 없으면 연습용 샘플 8권을 등록합니다. (application.properties 의 library.sample-data=false 로 끌 수 있음)
     * ※ 제목, 저자, 출판사, ISBN 은 모두 연습용으로 만든 가짜 데이터입니다.
     */
    @Bean
    CommandLineRunner sampleData(BookRepository bookRepository,
                                 @Value("${library.sample-data:false}") boolean enabled) {
        return args -> {
            if (!enabled || bookRepository.count() > 0) {
                return;
            }
            bookRepository.saveAll(List.of(
                    sample("스프링 부트 입문", "김개발", "코드하우스", "978-00-0001-001-1", true),
                    sample("자바의 정석", "남궁성", "코드하우스", "978-00-0001-002-2", false),
                    sample("혼자 공부하는 SQL", "우재남", "데이터북스", "978-00-0001-003-3", true),
                    sample("이것이 자바다", "신용권", "데이터북스", "978-00-0001-004-4", true),
                    sample("JPA 완전 정복", "박영속", "소프트웨이브", "978-00-0001-005-5", false),
                    sample("HTML CSS 첫걸음", "이웹디", "디지털북스", "978-00-0001-006-6", true),
                    sample("리액트 쉽게 배우기", "최리액", "디지털북스", "978-00-0001-007-7", true),
                    sample("알고리즘 산책", "한알고", "소프트웨이브", "978-00-0001-008-8", false)
            ));
        };
    }

    /** 샘플 도서 한 권을 만드는 도우미 */
    private static Book sample(String title, String author, String publisher, String isbn, boolean available) {
        Book book = new Book();
        book.setTitle(title);
        book.setAuthor(author);
        book.setPublisher(publisher);
        book.setIsbn(isbn);
        book.setAvailable(available);
        return book;
    }
}
