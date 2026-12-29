-- 단일 DB만 사용합니다. (MSA처럼 DB를 서비스별로 나누지 않음)
CREATE DATABASE IF NOT EXISTS healthcare
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;
