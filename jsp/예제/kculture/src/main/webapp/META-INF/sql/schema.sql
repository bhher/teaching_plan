-- K-컬쳐 외국인 관광객 커뮤니티 플랫폼
CREATE DATABASE IF NOT EXISTS kculture_platform DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE kculture_platform;

-- 회원 (외국인 관광객)
CREATE TABLE member (
    id INT AUTO_INCREMENT PRIMARY KEY,
    email VARCHAR(100) NOT NULL UNIQUE,
    password VARCHAR(100) NOT NULL,
    name VARCHAR(50) NOT NULL,
    nationality VARCHAR(50) DEFAULT NULL,    -- 국적
    language VARCHAR(20) DEFAULT 'en',       -- 선호 언어
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- K-컬쳐 카테고리 (다각화)
CREATE TABLE category (
    id INT AUTO_INCREMENT PRIMARY KEY,
    code VARCHAR(30) NOT NULL UNIQUE,
    name_en VARCHAR(50) NOT NULL,
    name_ko VARCHAR(50) NOT NULL,
    icon VARCHAR(20) DEFAULT '📌',
    sort_order INT DEFAULT 0
);

-- K-컬쳐 카테고리 (다각화 확장)
INSERT INTO category (code, name_en, name_ko, icon, sort_order) VALUES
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

-- 게시글
CREATE TABLE post (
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

-- 댓글
CREATE TABLE comment (
    id INT AUTO_INCREMENT PRIMARY KEY,
    post_id INT NOT NULL,
    member_id INT NOT NULL,
    content TEXT NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (post_id) REFERENCES post(id) ON DELETE CASCADE,
    FOREIGN KEY (member_id) REFERENCES member(id)
);

-- 테스트 회원 (비밀번호: 1234)
INSERT INTO member (email, password, name, nationality, language) VALUES
('tourist@test.com', '1234', 'John', 'USA', 'en'),
('visitor@test.com', '1234', '田中', 'Japan', 'ja'),
('emma@test.com', '1234', 'Emma', 'UK', 'en'),
('lucas@test.com', '1234', 'Lucas', 'France', 'fr'),
('mina@test.com', '1234', 'Mina', 'Taiwan', 'zh');

-- 더미 게시글 (카테고리·회원은 code/email로 연결)
INSERT INTO post (category_id, member_id, title, content, image_filename, view_count, created_at)
SELECT c.id, m.id, 'Must-try kimchi jjigae near Myeongdong',
       'I tried three spots around Myeongdong Station exit 6. The small alley restaurant with the red sign had the best kimchi jjigae and free refill rice. Go before 12:30 to avoid the lunch line. Card payment works.',
       'dummy-k-food.jpg', 128, '2026-10-01 11:20:00'
FROM category c JOIN member m ON m.email = 'tourist@test.com' WHERE c.code = 'k-food';

INSERT INTO post (category_id, member_id, title, content, image_filename, view_count, created_at)
SELECT c.id, m.id, 'HYBE Insight visit tips for first-timers',
       'Book a weekday morning slot. The photo zone gets crowded after 2pm. Lockers are on B1 and the gift shop takes foreign cards. Allow about 90 minutes.',
       'dummy-k-pop.jpg', 96, '2026-10-02 15:40:00'
FROM category c JOIN member m ON m.email = 'emma@test.com' WHERE c.code = 'k-pop';

INSERT INTO post (category_id, member_id, title, content, image_filename, view_count, created_at)
SELECT c.id, m.id, 'Filming spots from recent K-dramas',
       'Ikseon-dong hanok alleys and the Seoul Library steps showed up in two dramas I watched. Go early on weekdays. Cafes nearby fill up by noon.',
       'dummy-k-drama.jpg', 74, '2026-10-03 09:10:00'
FROM category c JOIN member m ON m.email = 'visitor@test.com' WHERE c.code = 'k-drama';

INSERT INTO post (category_id, member_id, title, content, image_filename, view_count, created_at)
SELECT c.id, m.id, 'Where to watch Korean movies with English subtitles',
       'CGV Yongsan and Megabox COEX often mark English subtitles on the app. Check the subtitle icon before you pay. Weekday matinees are cheaper.',
       'dummy-k-movie.jpg', 51, '2026-10-04 18:05:00'
FROM category c JOIN member m ON m.email = 'lucas@test.com' WHERE c.code = 'k-movie';

INSERT INTO post (category_id, member_id, title, content, image_filename, view_count, created_at)
SELECT c.id, m.id, 'Olive Young haul that actually worked',
       'Sunscreen sticks and sheet masks were worth it. Skip the huge sets if you only stay a week. Staff at the Myeongdong flagship can point to samples.',
       'dummy-k-beauty.jpg', 143, '2026-10-05 13:25:00'
FROM category c JOIN member m ON m.email = 'emma@test.com' WHERE c.code = 'k-beauty';

INSERT INTO post (category_id, member_id, title, content, image_filename, view_count, created_at)
SELECT c.id, m.id, 'Dongdaemun night market shopping guide',
       'Wholesale malls open late. Bring cash for small stalls and ask for a receipt if you need tax refund. Shoes run small — try them on.',
       'dummy-k-fashion.jpg', 88, '2026-10-06 21:00:00'
FROM category c JOIN member m ON m.email = 'mina@test.com' WHERE c.code = 'k-fashion';

INSERT INTO post (category_id, member_id, title, content, image_filename, view_count, created_at)
SELECT c.id, m.id, '2-day Seoul itinerary for first-time visitors',
       'Day 1: Gyeongbokgung, Bukchon, Insadong, Cheonggyecheon. Day 2: Hongdae morning, Hangang at sunset, Namsan if the sky is clear. Use the subway, not taxis, at rush hour.',
       'dummy-travel.jpg', 210, '2026-10-07 08:30:00'
FROM category c JOIN member m ON m.email = 'tourist@test.com' WHERE c.code = 'travel';

INSERT INTO post (category_id, member_id, title, content, image_filename, view_count, created_at)
SELECT c.id, m.id, 'Hanbok rental and Bukchon photo spots',
       'Rent near Anguk Station and walk up to the Bukchon observatory. Weekends are packed. A two-hour rental was enough for photos and a cafe stop.',
       'dummy-traditional.jpg', 67, '2026-10-08 10:45:00'
FROM category c JOIN member m ON m.email = 'visitor@test.com' WHERE c.code = 'traditional';

INSERT INTO post (category_id, member_id, title, content, image_filename, view_count, created_at)
SELECT c.id, m.id, 'Lantern festival evening — what to expect',
       'Arrive before sunset if you want a spot along the stream. Food stalls take cards, but some games are cash only. The crowd is slow-moving, so plan your exit station.',
       'dummy-festivals.jpg', 59, '2026-10-09 19:15:00'
FROM category c JOIN member m ON m.email = 'lucas@test.com' WHERE c.code = 'festivals';

INSERT INTO post (category_id, member_id, title, content, image_filename, view_count, created_at)
SELECT c.id, m.id, 'Hanok stay in Ikseon-dong: honest review',
       'The room was small but quiet after 11pm. Floor heating worked well. Breakfast was simple. Book a place with a private bathroom if you are not used to shared ones.',
       'dummy-accommodation.jpg', 81, '2026-10-10 12:00:00'
FROM category c JOIN member m ON m.email = 'emma@test.com' WHERE c.code = 'accommodation';

INSERT INTO post (category_id, member_id, title, content, image_filename, view_count, created_at)
SELECT c.id, m.id, 'Myeongdong vs Hongdae: where I actually shopped',
       'Myeongdong is better for beauty and souvenirs. Hongdae had more vintage clothes and cheaper cafes. I did both in one day using line 2.',
       'dummy-shopping.jpg', 112, '2026-10-11 16:20:00'
FROM category c JOIN member m ON m.email = 'mina@test.com' WHERE c.code = 'shopping';

INSERT INTO post (category_id, member_id, title, content, image_filename, view_count, created_at)
SELECT c.id, m.id, 'Hongdae Friday night for tourists',
       'Street performances start around 8pm. Clubs check ID. If you just want food and busking, stay on the main walking street and leave before the last subway.',
       'dummy-nightlife.jpg', 77, '2026-10-12 22:10:00'
FROM category c JOIN member m ON m.email = 'tourist@test.com' WHERE c.code = 'nightlife';

INSERT INTO post (category_id, member_id, title, content, image_filename, view_count, created_at)
SELECT c.id, m.id, 'First PC bang visit in Seoul',
       'High-end chairs, fast PCs, and ramen you can order from the desk. Show your passport if they ask for age. A two-hour session was about the price of a coffee.',
       'dummy-k-gaming.jpg', 44, '2026-10-13 20:30:00'
FROM category c JOIN member m ON m.email = 'lucas@test.com' WHERE c.code = 'k-gaming';

INSERT INTO post (category_id, member_id, title, content, image_filename, view_count, created_at)
SELECT c.id, m.id, 'T-money, subway, and convenience store basics',
       'Get a T-money card at the airport or any convenience store. Subway exits are numbered — check Naver Map before you leave the station. Convenience stores have hot water and decent meals after midnight.',
       'dummy-tips.jpg', 256, '2026-10-14 07:50:00'
FROM category c JOIN member m ON m.email = 'visitor@test.com' WHERE c.code = 'tips';

-- 더미 댓글
INSERT INTO comment (post_id, member_id, content, created_at)
SELECT p.id, m.id, 'Went yesterday. The sundubu next door was just as good if the jjigae place is full.', '2026-10-02 09:15:00'
FROM post p JOIN member m ON m.email = 'emma@test.com'
WHERE p.title = 'Must-try kimchi jjigae near Myeongdong';

INSERT INTO comment (post_id, member_id, content, created_at)
SELECT p.id, m.id, 'Did they have an English menu? I am visiting next week.', '2026-10-02 14:40:00'
FROM post p JOIN member m ON m.email = 'mina@test.com'
WHERE p.title = 'Must-try kimchi jjigae near Myeongdong';

INSERT INTO comment (post_id, member_id, content, created_at)
SELECT p.id, m.id, 'This itinerary worked for me. Add a hanbok hour on day 1 if the palace weather is good.', '2026-10-08 11:05:00'
FROM post p JOIN member m ON m.email = 'lucas@test.com'
WHERE p.title = '2-day Seoul itinerary for first-time visitors';

INSERT INTO comment (post_id, member_id, content, created_at)
SELECT p.id, m.id, 'T-money also works on buses. Keep a spare card if you are traveling with friends.', '2026-10-14 18:22:00'
FROM post p JOIN member m ON m.email = 'tourist@test.com'
WHERE p.title = 'T-money, subway, and convenience store basics';

INSERT INTO comment (post_id, member_id, content, created_at)
SELECT p.id, m.id, 'The sunscreen stick was the best item in my bag. Reapplied on the palace walk.', '2026-10-06 10:12:00'
FROM post p JOIN member m ON m.email = 'visitor@test.com'
WHERE p.title = 'Olive Young haul that actually worked';
