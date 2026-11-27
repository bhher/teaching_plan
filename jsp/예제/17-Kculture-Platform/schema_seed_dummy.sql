-- 기존 kculture_platform DB에 더미 회원·게시글·댓글 추가
-- (schema.sql을 이미 실행한 뒤, 목록이 비어 있을 때 사용)
USE kculture_platform;

-- 회원 추가 (이미 있으면 건너뜀)
INSERT IGNORE INTO member (email, password, name, nationality, language) VALUES
('tourist@test.com', '1234', 'John', 'USA', 'en'),
('visitor@test.com', '1234', '田中', 'Japan', 'ja'),
('emma@test.com', '1234', 'Emma', 'UK', 'en');

-- 게시글이 없을 때만 더미 입력
INSERT INTO post (category_id, member_id, title, content, view_count)
SELECT * FROM (
  SELECT 1 AS category_id, m1.id AS member_id,
         'Best kimchi stew near Hongdae' AS title,
         'I tried three places near Hongdae. My favorite was a small shop by the exit 9 — spicy but perfect with rice. Cash only!' AS content,
         42 AS view_count
  FROM member m1 WHERE m1.email = 'tourist@test.com'
  UNION ALL
  SELECT 1, m2.id, '韓食堂おすすめ（明洞）',
         '明洞で食べたサムギョプサルがとても美味しかったです。英語メニューもあります。', 28
  FROM member m2 WHERE m2.email = 'visitor@test.com'
  UNION ALL
  SELECT 2, m3.id, 'K-Pop concert tips for first-timers',
         'Buy official lightstick early, arrive 2 hours before, and download the venue map. Earplugs help!', 65
  FROM member m3 WHERE m3.email = 'emma@test.com'
  UNION ALL
  SELECT 2, m1.id, 'Where to buy albums in Seoul',
         'Hottracks and Kyobo are safe. Check pre-order benefits if you want photocards.', 19
  FROM member m1 WHERE m1.email = 'tourist@test.com'
  UNION ALL
  SELECT 3, m2.id, 'Crash Landing on You filming spots',
         'Some outdoor scenes are not open to public, but the tourist info center has a nice map for drama fans.', 37
  FROM member m2 WHERE m2.email = 'visitor@test.com'
  UNION ALL
  SELECT 3, m3.id, 'Drama cafe hopping in Ikseon-dong',
         'Cute hanok cafes. Order one drink and take photos politely — seats are limited.', 22
  FROM member m3 WHERE m3.email = 'emma@test.com'
  UNION ALL
  SELECT 4, m1.id, 'Korean movie night recommendations',
         'Start with Train to Busan and Parasite. English subtitles are easy to find on major platforms.', 15
  FROM member m1 WHERE m1.email = 'tourist@test.com'
  UNION ALL
  SELECT 5, m3.id, 'Olive Young shopping list',
         'Sunscreen, sheet masks, and lip tint were my top buys. Ask staff for samples!', 51
  FROM member m3 WHERE m3.email = 'emma@test.com'
  UNION ALL
  SELECT 7, m1.id, 'One-day trip: Gyeongbokgung + Bukchon',
         'Rent a hanbok nearby, visit the palace in the morning, then walk Bukchon. Comfortable shoes required.', 88
  FROM member m1 WHERE m1.email = 'tourist@test.com'
  UNION ALL
  SELECT 7, m2.id, '釜山旅行メモ（海雲台）',
         '海雲台ビーチは朝が空いていて写真が撮りやすいです。夕方は人が多いので注意。', 33
  FROM member m2 WHERE m2.email = 'visitor@test.com'
  UNION ALL
  SELECT 8, m3.id, 'Temple stay beginner guide',
         'Book in English on the official site. Bring modest clothes. Quiet hours are strict but peaceful.', 27
  FROM member m3 WHERE m3.email = 'emma@test.com'
  UNION ALL
  SELECT 9, m1.id, 'Spring cherry blossom festivals',
         'Yeouido and Jinhae are popular. Go on weekdays if you can — weekends are crowded.', 44
  FROM member m1 WHERE m1.email = 'tourist@test.com'
  UNION ALL
  SELECT 10, m2.id, 'Clean guesthouse near Seoul Station',
         'Booked a guesthouse 5 min walk from the station. Good for early KTX. Lockers available.', 18
  FROM member m2 WHERE m2.email = 'visitor@test.com'
  UNION ALL
  SELECT 11, m3.id, 'Myeongdong vs Hongdae shopping',
         'Myeongdong: cosmetics & souvenirs. Hongdae: street fashion & indie brands.', 39
  FROM member m3 WHERE m3.email = 'emma@test.com'
  UNION ALL
  SELECT 14, m1.id, 'T-money and subway basics',
         'Get a T-money card at convenience stores. Tap in and out. Google Maps works well with transit.', 72
  FROM member m1 WHERE m1.email = 'tourist@test.com'
  UNION ALL
  SELECT 14, m2.id, 'Wi-Fi and SIM tips',
         'Airport SIM is easy. Pocket Wi-Fi is better if you share with friends.', 31
  FROM member m2 WHERE m2.email = 'visitor@test.com'
) AS seed
WHERE (SELECT COUNT(*) FROM post) = 0;

-- 댓글 (게시글이 있고 댓글이 없을 때만)
INSERT INTO comment (post_id, member_id, content)
SELECT p.id, m.id, c.content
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
) AS c
JOIN post p ON p.title = c.title
JOIN member m ON m.email = c.email
WHERE (SELECT COUNT(*) FROM comment) = 0;

SELECT COUNT(*) AS post_count FROM post;
SELECT COUNT(*) AS comment_count FROM comment;
