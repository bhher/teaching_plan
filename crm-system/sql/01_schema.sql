-- =============================================
-- CRM 고객 · 주문 · 생산 · 상담 스키마 (MySQL 8.0)
-- =============================================
CREATE DATABASE IF NOT EXISTS crm_db DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE crm_db;

DROP TABLE IF EXISTS consultations;
DROP TABLE IF EXISTS orders;
DROP TABLE IF EXISTS productions;
DROP TABLE IF EXISTS customers;

CREATE TABLE customers (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    company VARCHAR(100),
    email VARCHAR(150) NOT NULL,
    phone VARCHAR(30),
    grade VARCHAR(20) DEFAULT 'SILVER',      -- VIP, GOLD, SILVER, BRONZE
    region VARCHAR(50),
    status VARCHAR(20) DEFAULT 'ACTIVE',     -- ACTIVE, INACTIVE, CHURNED
    joined_date DATE NOT NULL
);

CREATE TABLE orders (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    customer_id BIGINT NOT NULL,
    customer_name VARCHAR(100),
    product_name VARCHAR(150) NOT NULL,
    quantity INT NOT NULL,
    unit_price DECIMAL(15, 2) NOT NULL,
    total_amount DECIMAL(15, 2) NOT NULL,
    status VARCHAR(20) DEFAULT 'PENDING',    -- PENDING, PROCESSING, SHIPPED, COMPLETED, CANCELLED
    order_date DATE NOT NULL,
    CONSTRAINT fk_orders_customer FOREIGN KEY (customer_id) REFERENCES customers(id) ON DELETE CASCADE
);

CREATE TABLE productions (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    product_name VARCHAR(150) NOT NULL,
    line_name VARCHAR(50) NOT NULL,
    target_qty INT NOT NULL,
    produced_qty INT NOT NULL,
    defect_qty INT DEFAULT 0,
    status VARCHAR(20) DEFAULT 'IN_PROGRESS', -- PLANNED, IN_PROGRESS, COMPLETED
    production_date DATE NOT NULL
);

CREATE TABLE consultations (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    customer_id BIGINT,
    customer_name VARCHAR(100),
    title VARCHAR(200) NOT NULL,
    content TEXT NOT NULL,
    ai_summary TEXT,
    sentiment VARCHAR(20),
    consulted_at DATETIME DEFAULT CURRENT_TIMESTAMP
);
