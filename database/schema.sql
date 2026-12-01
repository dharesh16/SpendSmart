-- SpendSmart database schema (MySQL)
-- Optional: the backend creates/updates these tables itself (spring.jpa.hibernate.ddl-auto=update)
-- and seeds the 4 categories on first start. Run this file only if you prefer to create them by hand.

CREATE DATABASE IF NOT EXISTS spendsmart;
USE spendsmart;

CREATE TABLE IF NOT EXISTS users (
  id        BIGINT AUTO_INCREMENT PRIMARY KEY,
  name      VARCHAR(100) NOT NULL,
  email     VARCHAR(100) NOT NULL UNIQUE,
  password  VARCHAR(255) NOT NULL          -- BCrypt hash, never the real password
);

CREATE TABLE IF NOT EXISTS categories (
  id    BIGINT AUTO_INCREMENT PRIMARY KEY,
  name  VARCHAR(50) NOT NULL
);

INSERT INTO categories (name)
SELECT * FROM (SELECT 'Food' UNION ALL SELECT 'Travel' UNION ALL SELECT 'Bills' UNION ALL SELECT 'Others') AS seed
WHERE NOT EXISTS (SELECT 1 FROM categories);

CREATE TABLE IF NOT EXISTS expenses (
  id           BIGINT AUTO_INCREMENT PRIMARY KEY,
  amount       DECIMAL(10,2) NOT NULL,
  description  VARCHAR(255),
  date         DATE NOT NULL,
  user_id      BIGINT NOT NULL,
  category_id  BIGINT NOT NULL,
  FOREIGN KEY (user_id) REFERENCES users(id),
  FOREIGN KEY (category_id) REFERENCES categories(id)
);

-- Added in Phase 3: the dashboard needs a source for "Total Income"
CREATE TABLE IF NOT EXISTS incomes (
  id           BIGINT AUTO_INCREMENT PRIMARY KEY,
  amount       DECIMAL(10,2) NOT NULL,
  description  VARCHAR(255),
  date         DATE NOT NULL,
  user_id      BIGINT NOT NULL,
  FOREIGN KEY (user_id) REFERENCES users(id)
);
