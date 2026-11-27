-- K-컬쳐 외국인 관광객 커뮤니티 플랫폼
CREATE DATABASE IF NOT EXISTS kculture DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE kculture;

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

-- 게시글 (이미지 파일은 webapp/uploads 에 두고, DB에는 파일명만 저장)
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

-- 테스트 회원 (비밀번호: 1234) — 이미 있으면 건너뜀
INSERT IGNORE INTO member (email, password, name, nationality, language) VALUES
('tourist@test.com', '1234', 'John', 'USA', 'en'),
('visitor@test.com', '1234', '田中', 'Japan', 'ja'),
('emma@test.com', '1234', 'Emma', 'UK', 'en'),
('lucas@test.com', '1234', 'Lucas', 'France', 'fr'),
('mina@test.com', '1234', 'Mina', 'Taiwan', 'zh');

-- 더미 게시글
-- 카테고리는 code, 회원은 email 로 연결 (id 숫자를 고정하면 FK 1452 가 날 수 있음)
-- image_filename 은 src/main/webapp/uploads 의 파일명과 같아야 목록·상세에 이미지가 나온다
INSERT INTO post (category_id, member_id, title, content, image_filename, view_count)
SELECT c.id, m.id, x.title, x.content, x.image_filename, x.view_count
FROM (
    SELECT 'k-food' AS code, 'tourist@test.com' AS email,
           'Best kimchi stew near Hongdae' AS title,
           'I tried three places near Hongdae. My favorite was a small shop by the exit 9 — spicy but perfect with rice. Cash only!' AS content,
           'dummy-k-food.jpg' AS image_filename, 42 AS view_count
    UNION ALL SELECT 'k-food', 'visitor@test.com',
           '韓食堂おすすめ（明洞）',
           '明洞で食べたサムギョプサルがとても美味しかったです。英語メニューもあります。',
           'dummy-k-food.jpg', 28
    UNION ALL SELECT 'k-pop', 'emma@test.com',
           'K-Pop concert tips for first-timers',
           'Buy official lightstick early, arrive 2 hours before, and download the venue map. Earplugs help!',
           'dummy-k-pop.jpg', 65
    UNION ALL SELECT 'k-pop', 'tourist@test.com',
           'Where to buy albums in Seoul',
           'Hottracks and Kyobo are safe. Check pre-order benefits if you want photocards.',
           'dummy-k-pop.jpg', 19
    UNION ALL SELECT 'k-drama', 'visitor@test.com',
           'Crash Landing on You filming spots',
           'Some outdoor scenes are not open to public, but the tourist info center has a nice map for drama fans.',
           'dummy-k-drama.jpg', 37
    UNION ALL SELECT 'k-drama', 'emma@test.com',
           'Drama cafe hopping in Ikseon-dong',
           'Cute hanok cafes. Order one drink and take photos politely — seats are limited.',
           'dummy-k-drama.jpg', 22
    UNION ALL SELECT 'k-movie', 'tourist@test.com',
           'Korean movie night recommendations',
           'Start with Train to Busan and Parasite. English subtitles are easy to find on major platforms.',
           'dummy-k-movie.jpg', 15
    UNION ALL SELECT 'k-beauty', 'emma@test.com',
           'Olive Young shopping list',
           'Sunscreen, sheet masks, and lip tint were my top buys. Ask staff for samples!',
           'dummy-k-beauty.jpg', 51
    UNION ALL SELECT 'k-fashion', 'mina@test.com',
           'Dongdaemun night market shopping guide',
           'Wholesale malls open late. Bring cash for small stalls and ask for a receipt if you need tax refund.',
           'dummy-k-fashion.jpg', 33
    UNION ALL SELECT 'travel', 'tourist@test.com',
           'One-day trip: Gyeongbokgung + Bukchon',
           'Rent a hanbok nearby, visit the palace in the morning, then walk Bukchon. Comfortable shoes required.',
           'dummy-travel.jpg', 88
    UNION ALL SELECT 'travel', 'visitor@test.com',
           '釜山旅行メモ（海雲台）',
           '海雲台ビーチは朝が空いていて写真が撮りやすいです。夕方は人が多いので注意。',
           'dummy-travel.jpg', 33
    UNION ALL SELECT 'traditional', 'emma@test.com',
           'Temple stay beginner guide',
           'Book in English on the official site. Bring modest clothes. Quiet hours are strict but peaceful.',
           'dummy-traditional.jpg', 27
    UNION ALL SELECT 'festivals', 'tourist@test.com',
           'Spring cherry blossom festivals',
           'Yeouido and Jinhae are popular. Go on weekdays if you can — weekends are crowded.',
           'dummy-festivals.jpg', 44
    UNION ALL SELECT 'accommodation', 'visitor@test.com',
           'Clean guesthouse near Seoul Station',
           'Booked a guesthouse 5 min walk from the station. Good for early KTX. Lockers available.',
           'dummy-accommodation.jpg', 18
    UNION ALL SELECT 'shopping', 'emma@test.com',
           'Myeongdong vs Hongdae shopping',
           'Myeongdong: cosmetics & souvenirs. Hongdae: street fashion & indie brands.',
           'dummy-shopping.jpg', 39
    UNION ALL SELECT 'nightlife', 'lucas@test.com',
           'Hongdae Friday night for tourists',
           'Street performances start around 8pm. Clubs check ID. Stay on the main walking street if you only want food and busking.',
           'dummy-nightlife.jpg', 21
    UNION ALL SELECT 'k-gaming', 'lucas@test.com',
           'First PC bang visit in Seoul',
           'Fast PCs and snacks at the desk. A two-hour session was about the price of a coffee.',
           'dummy-k-gaming.jpg', 16
    UNION ALL SELECT 'tips', 'tourist@test.com',
           'T-money and subway basics',
           'Get a T-money card at convenience stores. Tap in and out. Google Maps works well with transit.',
           'dummy-tips.jpg', 72
    UNION ALL SELECT 'tips', 'visitor@test.com',
           'Wi-Fi and SIM tips',
           'Airport SIM is easy. Pocket Wi-Fi is better if you share with friends.',
           'dummy-tips.jpg', 31
) x
JOIN category c ON c.code = x.code
JOIN member m ON m.email = x.email;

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
