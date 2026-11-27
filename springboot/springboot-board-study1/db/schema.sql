-- board_study 데이터베이스 생성 (MySQL 8.x)
-- Workbench 또는 mysql 클라이언트에서 실행하세요.

CREATE DATABASE IF NOT EXISTS board_study
  DEFAULT CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE board_study;

-- 참고: spring.jpa.hibernate.ddl-auto=update 이면
-- Board 엔티티를 기준으로 테이블이 자동 생성/수정됩니다.
-- 수동으로 만들고 싶다면 아래를 사용하세요.

-- DROP TABLE IF EXISTS board;

CREATE TABLE IF NOT EXISTS board (
  id         BIGINT       NOT NULL AUTO_INCREMENT,
  title      VARCHAR(200) NOT NULL,
  content    TEXT         NOT NULL,
  author     VARCHAR(50)  NOT NULL,
  created_at DATETIME     NOT NULL,
  updated_at DATETIME     NULL,
  PRIMARY KEY (id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
