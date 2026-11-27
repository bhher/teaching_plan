-- =============================================================================
-- K-Culture Platform — 통합 스키마 (schema1.sql)
-- 한 번 실행으로 DB·테이블·카테고리·테스트 계정·더미 글/댓글까지 구성합니다.
-- (기존 schema.sql + 이미지 컬럼 + 확장 카테고리 내용을 하나로 묶은 파일)
--
-- 사용: MySQL / MariaDB 클라이언트에서 전체 실행
-- 주의: 동일 DB(kculture_platform)가 이미 있으면 CREATE DATABASE 는 건너뛰고
--       테이블 생성 시 "already exists" 오류가 날 수 있습니다. 그때는
--       빈 DB에서 실행하거나, 기존 테이블을 백업 후 DROP 후 재실행하세요.
-- =============================================================================

CREATE DATABASE IF NOT EXISTS kculture_platform
    DEFAULT CHARACTER SET utf8mb4
    COLLATE utf8mb4_unicode_ci;

USE kculture_platform;

SET NAMES utf8mb4;

-- ---------------------------------------------------------------------------
-- 회원
-- ---------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS member (
    id INT AUTO_INCREMENT PRIMARY KEY,
    email VARCHAR(100) NOT NULL UNIQUE,
    password VARCHAR(100) NOT NULL,
    name VARCHAR(50) NOT NULL,
    nationality VARCHAR(50) DEFAULT NULL,
    language VARCHAR(20) DEFAULT 'en',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- ---------------------------------------------------------------------------
-- 카테고리
-- ---------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS category (
    id INT AUTO_INCREMENT PRIMARY KEY,
    code VARCHAR(30) NOT NULL UNIQUE,
    name_en VARCHAR(50) NOT NULL,
    name_ko VARCHAR(50) NOT NULL,
    icon VARCHAR(20) DEFAULT '📌',
    sort_order INT DEFAULT 0
);

INSERT IGNORE INTO category (code, name_en, name_ko, icon, sort_order) VALUES
('k-food', 'K-Food', '한식', '🍜', 1),
('k-pop', 'K-Pop', '케이팝', '🎵', 2),
('k-drama', 'K-Drama', '드라마', '📺', 3),
('k-movie', 'K-Movie', '한국영화', '🎬', 4),
('k-beauty', 'K-Beauty', 'K뷰티', '💄', 5),
('k-fashion', 'K-Fashion', '패션', '👗', 6),
('travel', 'Travel', '여행', '✈️', 7),
('traditional', 'Traditional', '전통문화', '🏯', 8),
('festivals', 'Festivals', '축제', '🎉', 9),
('accommodation', 'Accommodation', '숙소', '🏨', 10),
('shopping', 'Shopping', '쇼핑', '🛍️', 11),
('nightlife', 'Nightlife', '나이트라이프', '🌃', 12),
('k-gaming', 'K-Gaming', '게임/e스포츠', '🎮', 13),
('tips', 'Tips', '팁&정보', '💡', 14);

-- ---------------------------------------------------------------------------
-- 게시글 (이미지: image_filename — uploads 폴더 저장 파일명)
-- ---------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS post (
    id INT AUTO_INCREMENT PRIMARY KEY,
    category_id INT NOT NULL,
    member_id INT NOT NULL,
    title VARCHAR(200) NOT NULL,
    content TEXT,
    image_filename VARCHAR(255) DEFAULT NULL,
    view_count INT DEFAULT 0,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (category_id) REFERENCES category(id),
    FOREIGN KEY (member_id) REFERENCES member(id)
);

-- ---------------------------------------------------------------------------
-- 댓글
-- ---------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS comment (
    id INT AUTO_INCREMENT PRIMARY KEY,
    post_id INT NOT NULL,
    member_id INT NOT NULL,
    content TEXT NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (post_id) REFERENCES post(id) ON DELETE CASCADE,
    FOREIGN KEY (member_id) REFERENCES member(id)
);

-- ---------------------------------------------------------------------------
-- 테스트 회원 (비밀번호 평문: 1234 — 운영 전 반드시 변경·삭제)
-- ---------------------------------------------------------------------------
INSERT IGNORE INTO member (email, password, name, nationality, language) VALUES
('tourist@test.com', '1234', 'John', 'USA', 'en'),
('visitor@test.com', '1234', '田中', 'Japan', 'ja'),
('emma@test.com', '1234', 'Emma', 'UK', 'en'),
('lucas@test.com', '1234', 'Lucas', 'France', 'fr'),
('mina@test.com', '1234', 'Mina', 'Taiwan', 'zh');

-- ---------------------------------------------------------------------------
-- 더미 게시글·댓글 (같은 제목·같은 댓글이 있으면 건너뜀)
-- MySQL은 INSERT 대상 테이블을 바로 조회할 수 없어 서브쿼리로 감쌈
-- ---------------------------------------------------------------------------
INSERT INTO post (category_id, member_id, title, content, image_filename, view_count, created_at)
SELECT category_id, member_id, title, content, image_filename, view_count, created_at FROM (
    SELECT c.id AS category_id, m.id AS member_id, s.title, s.content, s.image_filename, s.view_count, s.created_at
    FROM (
        SELECT 'k-food' AS code, 'tourist@test.com' AS email, 'Must-try kimchi jjigae near Myeongdong' AS title,
               'I tried three spots around Myeongdong Station exit 6. The small alley restaurant with the red sign had the best kimchi jjigae and free refill rice. Go before 12:30 to avoid the lunch line. Card payment works.' AS content,
               'dummy-k-food.jpg' AS image_filename, 128 AS view_count, '2026-10-01 11:20:00' AS created_at
        UNION ALL SELECT 'k-pop', 'emma@test.com', 'HYBE Insight visit tips for first-timers',
               'Book a weekday morning slot. The photo zone gets crowded after 2pm. Lockers are on B1 and the gift shop takes foreign cards. Allow about 90 minutes.',
               'dummy-k-pop.jpg', 96, '2026-10-02 15:40:00'
        UNION ALL SELECT 'k-drama', 'visitor@test.com', 'Filming spots from recent K-dramas',
               'Ikseon-dong hanok alleys and the Seoul Library steps showed up in two dramas I watched. Go early on weekdays. Cafes nearby fill up by noon.',
               'dummy-k-drama.jpg', 74, '2026-10-03 09:10:00'
        UNION ALL SELECT 'k-movie', 'lucas@test.com', 'Where to watch Korean movies with English subtitles',
               'CGV Yongsan and Megabox COEX often mark English subtitles on the app. Check the subtitle icon before you pay. Weekday matinees are cheaper.',
               'dummy-k-movie.jpg', 51, '2026-10-04 18:05:00'
        UNION ALL SELECT 'k-beauty', 'emma@test.com', 'Olive Young haul that actually worked',
               'Sunscreen sticks and sheet masks were worth it. Skip the huge sets if you only stay a week. Staff at the Myeongdong flagship can point to samples.',
               'dummy-k-beauty.jpg', 143, '2026-10-05 13:25:00'
        UNION ALL SELECT 'k-fashion', 'mina@test.com', 'Dongdaemun night market shopping guide',
               'Wholesale malls open late. Bring cash for small stalls and ask for a receipt if you need tax refund. Shoes run small — try them on.',
               'dummy-k-fashion.jpg', 88, '2026-10-06 21:00:00'
        UNION ALL SELECT 'travel', 'tourist@test.com', '2-day Seoul itinerary for first-time visitors',
               'Day 1: Gyeongbokgung, Bukchon, Insadong, Cheonggyecheon. Day 2: Hongdae morning, Hangang at sunset, Namsan if the sky is clear. Use the subway, not taxis, at rush hour.',
               'dummy-travel.jpg', 210, '2026-10-07 08:30:00'
        UNION ALL SELECT 'traditional', 'visitor@test.com', 'Hanbok rental and Bukchon photo spots',
               'Rent near Anguk Station and walk up to the Bukchon observatory. Weekends are packed. A two-hour rental was enough for photos and a cafe stop.',
               'dummy-traditional.jpg', 67, '2026-10-08 10:45:00'
        UNION ALL SELECT 'festivals', 'lucas@test.com', 'Lantern festival evening — what to expect',
               'Arrive before sunset if you want a spot along the stream. Food stalls take cards, but some games are cash only. The crowd is slow-moving, so plan your exit station.',
               'dummy-festivals.jpg', 59, '2026-10-09 19:15:00'
        UNION ALL SELECT 'accommodation', 'emma@test.com', 'Hanok stay in Ikseon-dong: honest review',
               'The room was small but quiet after 11pm. Floor heating worked well. Breakfast was simple. Book a place with a private bathroom if you are not used to shared ones.',
               'dummy-accommodation.jpg', 81, '2026-10-10 12:00:00'
        UNION ALL SELECT 'shopping', 'mina@test.com', 'Myeongdong vs Hongdae: where I actually shopped',
               'Myeongdong is better for beauty and souvenirs. Hongdae had more vintage clothes and cheaper cafes. I did both in one day using line 2.',
               'dummy-shopping.jpg', 112, '2026-10-11 16:20:00'
        UNION ALL SELECT 'nightlife', 'tourist@test.com', 'Hongdae Friday night for tourists',
               'Street performances start around 8pm. Clubs check ID. If you just want food and busking, stay on the main walking street and leave before the last subway.',
               'dummy-nightlife.jpg', 77, '2026-10-12 22:10:00'
        UNION ALL SELECT 'k-gaming', 'lucas@test.com', 'First PC bang visit in Seoul',
               'High-end chairs, fast PCs, and ramen you can order from the desk. Show your passport if they ask for age. A two-hour session was about the price of a coffee.',
               'dummy-k-gaming.jpg', 44, '2026-10-13 20:30:00'
        UNION ALL SELECT 'tips', 'visitor@test.com', 'T-money, subway, and convenience store basics',
               'Get a T-money card at the airport or any convenience store. Subway exits are numbered — check Naver Map before you leave the station. Convenience stores have hot water and decent meals after midnight.',
               'dummy-tips.jpg', 256, '2026-10-14 07:50:00'
    ) s
    JOIN category c ON c.code = s.code
    JOIN member m ON m.email = s.email
    LEFT JOIN post existing ON existing.title = s.title
    WHERE existing.id IS NULL
) seed;

UPDATE post SET image_filename = 'dummy-k-food.jpg' WHERE title = 'Must-try kimchi jjigae near Myeongdong';
UPDATE post SET image_filename = 'dummy-k-pop.jpg' WHERE title = 'HYBE Insight visit tips for first-timers';
UPDATE post SET image_filename = 'dummy-k-drama.jpg' WHERE title = 'Filming spots from recent K-dramas';
UPDATE post SET image_filename = 'dummy-k-movie.jpg' WHERE title = 'Where to watch Korean movies with English subtitles';
UPDATE post SET image_filename = 'dummy-k-beauty.jpg' WHERE title = 'Olive Young haul that actually worked';
UPDATE post SET image_filename = 'dummy-k-fashion.jpg' WHERE title = 'Dongdaemun night market shopping guide';
UPDATE post SET image_filename = 'dummy-travel.jpg' WHERE title = '2-day Seoul itinerary for first-time visitors';
UPDATE post SET image_filename = 'dummy-traditional.jpg' WHERE title = 'Hanbok rental and Bukchon photo spots';
UPDATE post SET image_filename = 'dummy-festivals.jpg' WHERE title = 'Lantern festival evening — what to expect';
UPDATE post SET image_filename = 'dummy-accommodation.jpg' WHERE title = 'Hanok stay in Ikseon-dong: honest review';
UPDATE post SET image_filename = 'dummy-shopping.jpg' WHERE title = 'Myeongdong vs Hongdae: where I actually shopped';
UPDATE post SET image_filename = 'dummy-nightlife.jpg' WHERE title = 'Hongdae Friday night for tourists';
UPDATE post SET image_filename = 'dummy-k-gaming.jpg' WHERE title = 'First PC bang visit in Seoul';
UPDATE post SET image_filename = 'dummy-tips.jpg' WHERE title = 'T-money, subway, and convenience store basics';

INSERT INTO comment (post_id, member_id, content, created_at)
SELECT post_id, member_id, content, created_at FROM (
    SELECT p.id AS post_id, m.id AS member_id, s.content, s.created_at
    FROM (
        SELECT 'Must-try kimchi jjigae near Myeongdong' AS title, 'emma@test.com' AS email,
               'Went yesterday. The sundubu next door was just as good if the jjigae place is full.' AS content,
               '2026-10-02 09:15:00' AS created_at
        UNION ALL SELECT 'Must-try kimchi jjigae near Myeongdong', 'mina@test.com',
               'Did they have an English menu? I am visiting next week.',
               '2026-10-02 14:40:00'
        UNION ALL SELECT '2-day Seoul itinerary for first-time visitors', 'lucas@test.com',
               'This itinerary worked for me. Add a hanbok hour on day 1 if the palace weather is good.',
               '2026-10-08 11:05:00'
        UNION ALL SELECT 'T-money, subway, and convenience store basics', 'tourist@test.com',
               'T-money also works on buses. Keep a spare card if you are traveling with friends.',
               '2026-10-14 18:22:00'
        UNION ALL SELECT 'Olive Young haul that actually worked', 'visitor@test.com',
               'The sunscreen stick was the best item in my bag. Reapplied on the palace walk.',
               '2026-10-06 10:12:00'
    ) s
    JOIN post p ON p.title = s.title
    JOIN member m ON m.email = s.email
    LEFT JOIN comment existing ON existing.post_id = p.id AND existing.member_id = m.id AND existing.content = s.content
    WHERE existing.id IS NULL
) seed;

-- =============================================================================
-- 참고: 예전에 만든 DB에 post에 image_filename 이 없을 때만 아래 한 줄 실행
-- ALTER TABLE post ADD COLUMN image_filename VARCHAR(255) DEFAULT NULL AFTER content;
-- =============================================================================
-- 끝
-- =============================================================================
