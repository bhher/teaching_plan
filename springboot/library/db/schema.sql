-- ============================================================
-- My Library - MySQL 준비 SQL
-- 실행 방법: MySQL Workbench 또는 터미널에서 mysql -u root -p < db/schema.sql
-- ※ 이 SQL 을 실행하지 않아도 앱이 처음 켜질 때
--    createDatabaseIfNotExist=true + ddl-auto=update 설정 덕분에 자동으로 만들어집니다.
--    (테이블 구조가 어떻게 생기는지 눈으로 확인하고 싶을 때 참고용으로 사용하세요.)
-- ============================================================

-- 1) 데이터베이스 생성 (한글이 깨지지 않도록 utf8mb4 사용)
CREATE DATABASE IF NOT EXISTS library_db
    DEFAULT CHARACTER SET utf8mb4
    COLLATE utf8mb4_unicode_ci;

USE library_db;

-- 2) 도서 테이블
CREATE TABLE IF NOT EXISTS books (
    id         BIGINT       NOT NULL AUTO_INCREMENT COMMENT '도서 번호(기본키)',
    title      VARCHAR(200) NOT NULL                COMMENT '도서 제목',
    author     VARCHAR(100) NOT NULL                COMMENT '저자',
    publisher  VARCHAR(100) NOT NULL                COMMENT '출판사',
    isbn       VARCHAR(30)  NOT NULL                COMMENT 'ISBN',
    available  BOOLEAN      NOT NULL DEFAULT TRUE   COMMENT 'true=대여 가능, false=대여 중',
    created_at DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '등록일',
    PRIMARY KEY (id)
) ENGINE = InnoDB DEFAULT CHARSET = utf8mb4;

-- 3) 확인용 조회 / 초기화용 (필요할 때만 주석을 풀어 사용)
-- SELECT * FROM books;
-- SELECT available, COUNT(*) FROM books GROUP BY available;
-- DROP TABLE books;
