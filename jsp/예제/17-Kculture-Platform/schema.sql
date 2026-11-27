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

-- 테스트 회원 (비밀번호: 1234) — 이미 있으면 건너뜀
INSERT IGNORE INTO member (email, password, name, nationality, language) VALUES
('tourist@test.com', '1234', 'John', 'USA', 'en'),
('visitor@test.com', '1234', '田中', 'Japan', 'ja'),
('emma@test.com', '1234', 'Emma', 'UK', 'en');

-- 더미 게시글
-- category_id / member_id 숫자를 직접 쓰지 말고 code·email로 조회 (FK 1452 방지)
INSERT INTO post (category_id, member_id, title, content, view_count)
SELECT 1, id, 'Best kimchi stew near Hongdae',
       'I tried three places near Hongdae. My favorite was a small shop by the exit 9 — spicy but perfect with rice. Cash only!', 42
FROM member WHERE email = 'tourist@test.com'
UNION ALL
SELECT 1, id, '韓食堂おすすめ（明洞）',
       '明洞で食べたサムギョプサルがとても美味しかったです。英語メニューもあります。', 28
FROM member WHERE email = 'visitor@test.com'
UNION ALL
SELECT 2, id, 'K-Pop concert tips for first-timers',
       'Buy official lightstick early, arrive 2 hours before, and download the venue map. Earplugs help!', 65
FROM member WHERE email = 'emma@test.com'
UNION ALL
SELECT 2, id, 'Where to buy albums in Seoul',
       'Hottracks and Kyobo are safe. Check pre-order benefits if you want photocards.', 19
FROM member WHERE email = 'tourist@test.com'
UNION ALL
SELECT 3, id, 'Crash Landing on You filming spots',
       'Some outdoor scenes are not open to public, but the tourist info center has a nice map for drama fans.', 37
FROM member WHERE email = 'visitor@test.com'
UNION ALL
SELECT 3, id, 'Drama cafe hopping in Ikseon-dong',
       'Cute hanok cafes. Order one drink and take photos politely — seats are limited.', 22
FROM member WHERE email = 'emma@test.com'
UNION ALL
SELECT 4, id, 'Korean movie night recommendations',
       'Start with Train to Busan and Parasite. English subtitles are easy to find on major platforms.', 15
FROM member WHERE email = 'tourist@test.com'
UNION ALL
SELECT 5, id, 'Olive Young shopping list',
       'Sunscreen, sheet masks, and lip tint were my top buys. Ask staff for samples!', 51
FROM member WHERE email = 'emma@test.com'
UNION ALL
SELECT 7, id, 'One-day trip: Gyeongbokgung + Bukchon',
       'Rent a hanbok nearby, visit the palace in the morning, then walk Bukchon. Comfortable shoes required.', 88
FROM member WHERE email = 'tourist@test.com'
UNION ALL
SELECT 7, id, '釜山旅行メモ（海雲台）',
       '海雲台ビーチは朝が空いていて写真が撮りやすいです。夕方は人が多いので注意。', 33
FROM member WHERE email = 'visitor@test.com'
UNION ALL
SELECT 8, id, 'Temple stay beginner guide',
       'Book in English on the official site. Bring modest clothes. Quiet hours are strict but peaceful.', 27
FROM member WHERE email = 'emma@test.com'
UNION ALL
SELECT 9, id, 'Spring cherry blossom festivals',
       'Yeouido and Jinhae are popular. Go on weekdays if you can — weekends are crowded.', 44
FROM member WHERE email = 'tourist@test.com'
UNION ALL
SELECT 10, id, 'Clean guesthouse near Seoul Station',
       'Booked a guesthouse 5 min walk from the station. Good for early KTX. Lockers available.', 18
FROM member WHERE email = 'visitor@test.com'
UNION ALL
SELECT 11, id, 'Myeongdong vs Hongdae shopping',
       'Myeongdong: cosmetics & souvenirs. Hongdae: street fashion & indie brands.', 39
FROM member WHERE email = 'emma@test.com'
UNION ALL
SELECT 14, id, 'T-money and subway basics',
       'Get a T-money card at convenience stores. Tap in and out. Google Maps works well with transit.', 72
FROM member WHERE email = 'tourist@test.com'
UNION ALL
SELECT 14, id, 'Wi-Fi and SIM tips',
       'Airport SIM is easy. Pocket Wi-Fi is better if you share with friends.', 31
FROM member WHERE email = 'visitor@test.com';

-- 더미 댓글 (게시글 제목 + 회원 이메일로 연결)
INSERT INTO comment (post_id, member_id, content)
SELECT p.id, m.id, x.content
FROM (
  SELECT 'Best kimchi stew near Hongdae' AS title, 'visitor@test.com' AS email,
         'Thank you! I will try that shop this weekend.' AS content
  UNION ALL SELECT 'Best kimchi stew near Hongdae', 'emma@test.com',
         'Was it very spicy? Any mild option?'
  UNION ALL SELECT 'K-Pop concert tips for first-timers', 'tourist@test.com',
         'Earplugs tip is gold. Thanks Emma!'
  UNION ALL SELECT 'Crash Landing on You filming spots', 'tourist@test.com',
         'Do you remember the name of the info center?'
  UNION ALL SELECT 'One-day trip: Gyeongbokgung + Bukchon', 'visitor@test.com',
         'Hanbok rental near the palace — highly recommend.'
  UNION ALL SELECT 'One-day trip: Gyeongbokgung + Bukchon', 'emma@test.com',
         'Great route. I did the same in one day.'
  UNION ALL SELECT 'T-money and subway basics', 'emma@test.com',
         'T-money also works on buses. Super convenient.'
  UNION ALL SELECT 'T-money and subway basics', 'visitor@test.com',
         '便利でした！駅のコンビニで買えます。'
) AS x
JOIN post p ON p.title = x.title
JOIN member m ON m.email = x.email;
