-- =============================================
-- [3] SQL 고객 · 주문 · 생산 데이터 분석 쿼리 모음
-- =============================================
USE crm_db;

-- 1. 고객 등급별 고객 수 및 누적 매출 (LEFT JOIN + GROUP BY)
SELECT
    c.grade,
    COUNT(DISTINCT c.id) AS customer_count,
    COUNT(o.id) AS order_count,
    COALESCE(SUM(o.total_amount), 0) AS total_revenue
FROM customers c
LEFT JOIN orders o ON c.id = o.customer_id AND o.status <> 'CANCELLED'
GROUP BY c.grade
ORDER BY total_revenue DESC;

-- 2. 고객별 매출 순위 (윈도우 함수 RANK)
SELECT
    c.id,
    c.name,
    c.company,
    c.grade,
    COUNT(o.id) AS order_count,
    COALESCE(SUM(o.total_amount), 0) AS total_spent,
    RANK() OVER (ORDER BY COALESCE(SUM(o.total_amount), 0) DESC) AS sales_rank
FROM customers c
LEFT JOIN orders o ON c.id = o.customer_id AND o.status <> 'CANCELLED'
GROUP BY c.id, c.name, c.company, c.grade;

-- 3. 월별 주문 건수, 매출 및 전월 대비 증감 (LAG)
WITH monthly AS (
    SELECT
        DATE_FORMAT(order_date, '%Y-%m') AS ym,
        COUNT(*) AS order_cnt,
        SUM(total_amount) AS revenue
    FROM orders
    WHERE status <> 'CANCELLED'
    GROUP BY DATE_FORMAT(order_date, '%Y-%m')
)
SELECT
    ym,
    order_cnt,
    revenue,
    LAG(revenue) OVER (ORDER BY ym) AS prev_month_revenue,
    revenue - COALESCE(LAG(revenue) OVER (ORDER BY ym), 0) AS mom_diff
FROM monthly
ORDER BY ym;

-- 4. 제품별 판매 수량 및 매출 비중
SELECT
    product_name,
    SUM(quantity) AS total_qty,
    SUM(total_amount) AS product_revenue,
    ROUND(SUM(total_amount) * 100.0 / SUM(SUM(total_amount)) OVER (), 2) AS revenue_share_pct
FROM orders
WHERE status <> 'CANCELLED'
GROUP BY product_name
ORDER BY product_revenue DESC;

-- 5. 지역별 고객 분포 및 활성 고객 비율
SELECT
    region,
    COUNT(*) AS total_customers,
    SUM(CASE WHEN status = 'ACTIVE' THEN 1 ELSE 0 END) AS active_customers,
    ROUND(SUM(CASE WHEN status = 'ACTIVE' THEN 1 ELSE 0 END) * 100.0 / COUNT(*), 1) AS active_rate_pct
FROM customers
GROUP BY region
ORDER BY total_customers DESC;

-- 6. 최근 60일 이내 주문이 없는 휴면/이탈 위험 고객 탐지
SELECT
    c.id,
    c.name,
    c.company,
    c.status,
    MAX(o.order_date) AS last_order_date,
    DATEDIFF(CURDATE(), MAX(o.order_date)) AS days_since_last_order
FROM customers c
LEFT JOIN orders o ON c.id = o.customer_id
GROUP BY c.id, c.name, c.company, c.status
HAVING last_order_date IS NULL OR days_since_last_order >= 60
ORDER BY days_since_last_order DESC;

-- 7. 생산 라인별 목표 달성률 및 불량률 분석
SELECT
    line_name,
    SUM(target_qty) AS total_target,
    SUM(produced_qty) AS total_produced,
    SUM(defect_qty) AS total_defects,
    ROUND(SUM(produced_qty) * 100.0 / SUM(target_qty), 2) AS achievement_rate_pct,
    ROUND(SUM(defect_qty) * 100.0 / NULLIF(SUM(produced_qty), 0), 2) AS defect_rate_pct
FROM productions
GROUP BY line_name
ORDER BY defect_rate_pct DESC;

-- 8. 제품별 주문 수량 대비 양품 생산 수량(재고 여유분) 비교
SELECT
    p.product_name,
    SUM(p.produced_qty - p.defect_qty) AS good_produced_qty,
    COALESCE(o.ordered_qty, 0) AS ordered_qty,
    SUM(p.produced_qty - p.defect_qty) - COALESCE(o.ordered_qty, 0) AS net_balance
FROM productions p
LEFT JOIN (
    SELECT product_name, SUM(quantity) AS ordered_qty
    FROM orders
    WHERE status <> 'CANCELLED'
    GROUP BY product_name
) o ON p.product_name = o.product_name
GROUP BY p.product_name, o.ordered_qty
ORDER BY net_balance ASC;
