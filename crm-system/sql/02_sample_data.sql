USE crm_db;

INSERT INTO customers (name, company, email, phone, grade, region, status, joined_date) VALUES
('김민수', '한빛전자', 'minsu@hanbit.co.kr', '010-1234-5678', 'VIP', '서울', 'ACTIVE', '2025-03-12'),
('이서연', '푸른물류', 'seoyeon@pureun.co.kr', '010-2345-6789', 'GOLD', '경기', 'ACTIVE', '2025-05-20'),
('박지훈', '스마트팩토리', 'jihoon@smartf.kr', '010-3456-7890', 'VIP', '부산', 'ACTIVE', '2025-07-08'),
('최유진', '그린에너지', 'yujin@greenen.co.kr', '010-4567-8901', 'SILVER', '대전', 'ACTIVE', '2025-09-15'),
('정현우', '네오테크', 'hyunwoo@neotech.kr', '010-5678-9012', 'GOLD', '인천', 'INACTIVE', '2025-11-02'),
('강다은', '미래소재', 'daeun@mirae.co.kr', '010-6789-0123', 'BRONZE', '대구', 'CHURNED', '2026-01-18');

INSERT INTO orders (customer_id, customer_name, product_name, quantity, unit_price, total_amount, status, order_date) VALUES
(1, '김민수', '스마트 센서 A1', 50, 120000, 6000000, 'COMPLETED', '2026-07-10'),
(2, '이서연', '산업용 컨트롤러 B2', 20, 350000, 7000000, 'COMPLETED', '2026-08-14'),
(3, '박지훈', 'IoT 게이트웨이 C3', 30, 280000, 8400000, 'COMPLETED', '2026-09-22'),
(1, '김민수', '산업용 컨트롤러 B2', 15, 350000, 5250000, 'SHIPPED', '2026-10-18'),
(4, '최유진', '스마트 센서 A1', 40, 120000, 4800000, 'PROCESSING', '2026-11-05'),
(3, '박지훈', '전력 모니터링 모듈 D4', 25, 420000, 10500000, 'COMPLETED', '2026-11-28'),
(5, '정현우', 'IoT 게이트웨이 C3', 10, 280000, 2800000, 'PENDING', '2026-12-12');

INSERT INTO productions (product_name, line_name, target_qty, produced_qty, defect_qty, status, production_date) VALUES
('스마트 센서 A1', '라인-1', 500, 490, 8, 'COMPLETED', '2026-12-01'),
('산업용 컨트롤러 B2', '라인-2', 300, 285, 12, 'COMPLETED', '2026-12-05'),
('IoT 게이트웨이 C3', '라인-1', 400, 395, 5, 'COMPLETED', '2026-12-10'),
('전력 모니터링 모듈 D4', '라인-3', 250, 210, 15, 'IN_PROGRESS', '2026-12-18');
