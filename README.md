# SpendSmart
Track smart, spend wise

## Project Details

| Field | Details |
|---|---|
| Project Name | SpendSmart |
| Tagline | Track smart, spend wise |
| Frontend | React.js + Bootstrap |
| Backend | Java + Spring Boot |
| Database | MySQL |
| Primary Language | Java |
| Deadline | June 30 |

## Day 1 - Project Title

Title: SpendSmart

A web-based expense tracking application that helps users track daily expenses, categorize spending, and visualize habits through interactive charts.

## Day 2 - Problem Statement

In today's fast-paced life, most students and working individuals do not keep track of their daily expenses. They spend money on food, travel, bills, and other needs without realizing how much they are spending in each category. By the end of the month, they are left with no clear idea of where their money went or why their savings are low. SpendSmart solves this by allowing users to add daily expenses, organize them by category, and view interactive charts that clearly show their spending pattern helping them make smarter financial decisions every day.

## Day 3 - Project Objectives

1. To allow users to register and login securely using JWT authentication
2. To enable users to add, view and delete their daily expenses
3. To categorize expenses under Food, Travel, Bills and Others
4. To display total income, total expense and remaining balance on a dashboard
5. To show a pie chart and bar chart for visual spending analysis
6. To filter expenses by month and category
7. To store all data securely in a MySQL database
8. To build a responsive web interface using React.js and Bootstrap

## Day 4 - Module List

### Users
- Register with name, email and password
- Login with email and password
- Secure authentication using JWT token

### Expense Management
- Add new expense with amount, category, date and description
- View all expenses in a table
- Delete an expense

### Category Management
- 4 fixed categories - Food, Travel, Bills, Others
- Each expense is linked to one category

### Dashboard
- Show total income
- Show total expense
- Show remaining balance
- Display all recent expenses

### Charts and Analytics
- Pie chart showing spending by category
- Bar chart showing monthly expense comparison

### Filter and Search
- Filter expenses by month
- Filter expenses by category

## Day 5 - Use Case Diagram

### Actor
- User (the person using SpendSmart)

### Use Cases
1. Register
2. Login
3. Add Expense
4. View Expenses
5. Delete Expense
6. View Dashboard
7. View Charts
8. Filter Expenses
9. Logout

### Description
The User is the only actor in SpendSmart.
After registering and logging in, the user can
add, view and delete expenses, view the dashboard
summary, see spending charts and filter expenses
by category or month.

## Day 6 - Table List

### Table 1 - USERS
Stores all registered users
- id (INT) - Primary Key
- name (VARCHAR 100) - Full name
- email (VARCHAR 100) - Login email
- password (VARCHAR 255) - Encrypted password

### Table 2 - CATEGORIES
Stores expense categories
- id (INT) - Primary Key
- name (VARCHAR 50) - Food, Travel, Bills, Others

### Table 3 - EXPENSES
Stores all expense entries
- id (INT) - Primary Key
- amount (DECIMAL 10,2) - Expense amount
- description (VARCHAR 255) - Short note
- date (DATE) - Date of expense
- user_id (INT) - Foreign Key linking to USERS
- category_id (INT) - Foreign Key linking to CATEGORIES

## Day 7 - ER Diagram

### Entities and Relationships

USERS ||--o{ EXPENSES : has
- One User can have many Expenses
- Each Expense belongs to only one User

CATEGORIES ||--o{ EXPENSES : contains
- One Category can have many Expenses
- Each Expense belongs to only one Category

### Relationships Summary
- USERS to EXPENSES = One to Many
- CATEGORIES to EXPENSES = One to Many
- user_id in EXPENSES links to id in USERS
- category_id in EXPENSES links to id in CATEGORIES

## Day 8 - SQL Schema

### Database Name: spendsmart

CREATE DATABASE spendsmart;
USE spendsmart;

CREATE TABLE users (
  id        INT AUTO_INCREMENT PRIMARY KEY,
  name      VARCHAR(100) NOT NULL,
  email     VARCHAR(100) NOT NULL UNIQUE,
  password  VARCHAR(255) NOT NULL
);

CREATE TABLE categories (
  id    INT AUTO_INCREMENT PRIMARY KEY,
  name  VARCHAR(50) NOT NULL
);

INSERT INTO categories (name) VALUES
  ('Food'),
  ('Travel'),
  ('Bills'),
  ('Others');

CREATE TABLE expenses (
  id           INT AUTO_INCREMENT PRIMARY KEY,
  amount       DECIMAL(10,2) NOT NULL,
  description  VARCHAR(255),
  date         DATE NOT NULL,
  user_id      INT NOT NULL,
  category_id  INT NOT NULL,
  FOREIGN KEY (user_id) REFERENCES users(id),
  FOREIGN KEY (category_id) REFERENCES categories(id)
);

## Day 9 - Wireframes

### Pages Designed

1. Login Page
   - Email input field
   - Password input field
   - Login button
   - Link to Register page

2. Register Page
   - Full Name input field
   - Email input field
   - Password input field
   - Confirm Password input field
   - Register button
   - Link to Login page

3. Dashboard Page
   - Navigation bar (SpendSmart, Dashboard, Expenses, Logout)
   - Total Income card
   - Total Expense card
   - Remaining Balance card
   - Pie Chart - spending by category
   - Bar Chart - monthly comparison
   - Recent expenses table

4. Add Expense Page
   - Navigation bar
   - Amount input field
   - Category dropdown (Food, Travel, Bills, Others)
   - Date input field
   - Description input field
   - Add Expense button
   - Cancel button

   ## Day 10 - UI Screens

### Screen 1 - Login Page
- Dark blue gradient background
- White centered card
- SpendSmart logo and tagline
- Email and password input fields
- Purple Login button
- Link to Register page

### Screen 2 - Dashboard Page
- Dark blue navigation bar
- 3 summary cards:
  - Total Income (green)
  - Total Expense (red)
  - Remaining Balance (purple)
- Pie chart - spending by category (Food, Travel, Bills, Others)
- Bar chart - monthly expense comparison
- Recent expenses table with category badges and delete button
- Add Expense button

### Color Theme
- Primary: #6366f1 (Purple)
- Success: #10b981 (Green)
- Danger: #ef4444 (Red)
- Background: #1a1f36 (Dark Blue)

## Day 11 - Navigation Bar and Add Expense Form

### Component 1 - Desktop Navigation Bar
- SpendSmart logo on left
- Dashboard, Expenses, Add Expense links in center
- User avatar, welcome name and Logout on right
- Active page highlighted in white

### Component 2 - Mobile Navigation Bar
- Hamburger menu on top right
- Bottom navigation bar with 4 icons
- Dashboard, Expenses, Add, Logout

### Screen 3 - Add Expense Form
- Amount field with Rupee symbol
- Category selection buttons (Food, Travel, Bills, Others)
- Date picker field
- Description text area
- Add Expense and Cancel buttons

### Screen 4 - Register Page
- Full Name field
- Email field
- Password field with strength bar
- Confirm Password field
- Create Account button
- Link to Login page

### Color Theme
- Primary: #6366f1 (Purple)
- Success: #10b981 (Green)
- Warning: #f59e0b (Amber)
- Danger: #ef4444 (Red)
- Dark Background: #1a1f36

## Day 13 - React Project Setup

- Created React app using create-react-app
- Installed Bootstrap, React Router, Axios
- Set up routing for 4 pages:
  - / (Login)
  - /register (Register)
  - /dashboard (Dashboard)
  - /add-expense (Add Expense)
- Verified routing works correctly

## Day 14 - Login Page

- Created pages folder inside src
- Built Login.js with:
  - Email input field
  - Password input field
  - Form validation (shows error if fields are empty)
  - Login button with gradient styling
  - Link to Register page
  - Navigates to Dashboard on successful login
- Connected Login page to App.js routing
- Tested in browser - working correctly

## Day 15 - Register Page

- Built Register.js with:
  - Full Name input field
  - Email input field
  - Password input field
  - Confirm Password input field
  - Form validation:
    - Checks all fields are filled
    - Checks passwords match
    - Checks password is at least 6 characters
  - Create Account button with gradient styling
  - Link to Login page
  - Navigates to Login on successful registration
- Connected Register page to App.js routing
- Tested in browser - working correctly

## Day 16 - Dashboard Page

- Built Dashboard.js with:
  - Navbar with SpendSmart logo, Dashboard, Add Expense links and Logout
  - Total Income card (green gradient)
  - Total Expense card (red gradient)
  - Remaining Balance card (purple gradient) - calculated automatically
  - Recent Expenses table with:
    - Description, Category, Date, Amount columns
    - Color coded category badges (Food, Travel, Bills)
  - Add Expense button linking to Add Expense page
  - Logout button navigating back to Login page
- Connected Dashboard page to App.js routing
- Tested in browser - working correctly with dummy data

## Day 17 - Add Expense Form

- Built AddExpense.js with:
  - Amount input field (number type)
  - Date picker field
  - Category selection badges (Food, Travel, Bills, Others) - clickable with highlight on selection
  - Description textarea
  - Form validation:
    - Checks amount and date are filled
    - Checks amount is greater than 0
  - Add Expense button (gradient styling)
  - Cancel button linking back to Dashboard
  - Navbar matching Dashboard page
- Connected Add Expense page to App.js routing
- Tested in browser - working correctly

## Day 18 - Expense List with Filters

- Built Expenses.js with:
  - Filter dropdown by Category (All, Food, Travel, Bills, Others)
  - Filter dropdown by Month (auto generated from data)
  - Live count and total amount based on applied filters
  - Expenses table with Description, Category, Date, Amount columns
  - Delete button that removes an expense instantly
  - Empty state message when no expenses match filter
  - Navbar matching other pages
- Connected Expenses page to App.js routing
- Fixed a JSX closing tag error (Link vs span mismatch)
- Tested in browser - filters and delete working correctly

## Day 19 - Testing and Bug Fixes

- Added Expenses link to Dashboard navbar
- Added Expenses link to Add Expense page navbar
- Performed full manual testing across all 5 pages:
  - Login page validation and navigation
  - Register page validation and navigation
  - Dashboard cards and navigation links
  - Add Expense form validation and category selection
  - Expenses page filters and delete functionality
  - Logout functionality
- All 14 test cases passed successfully
- No UI bugs found

## Phase 2 Complete - Frontend (React)
All 5 pages built and tested:
1. Login Page
2. Register Page
3. Dashboard Page
4. Add Expense Page
5. Expenses List Page (with filters)

## Day 20 - Spring Boot Project Setup

- Created Spring Boot project using Spring Initializr
  - Group: com.spendsmart
  - Artifact: backend
  - Spring Boot version: 4.1.0
  - Java: 17
- Added dependencies:
  - Spring Web
  - Spring Data JPA
  - MySQL Driver
  - Spring Security
  - Validation
  - Lombok
- Installed IntelliJ IDEA Community Edition
- Opened backend project in IntelliJ
- Configured Project JDK (17)
- Verified project compiles successfully
- Confirmed Spring Boot requires database configuration (expected - will configure tomorrow)

## Day 21 - Connect Spring Boot to MySQL

- Ran SQL schema in MySQL Workbench:
  - Created spendsmart database
  - Created users, categories, expenses tables
  - Inserted 4 default categories (Food, Travel, Bills, Others)
- Verified tables using SHOW TABLES command
- Configured application.properties:
  - MySQL connection URL, username, password
  - JPA/Hibernate settings (ddl-auto=update)
  - Server port set to 8080
- Ran BackendApplication successfully
- Verified connection by visiting localhost:8080
  - Spring Security default login page appeared
  - Confirms server is running and connected to database correctly

  ## Day 22 - Entity Classes and JPA Repositories

### Entity Classes Created:
- User.java - maps to users table (id, name, email, password)
- Category.java - maps to categories table (id, name)
- Expense.java - maps to expenses table (id, amount, description, date, user_id, category_id)

### Repositories Created:
- UserRepository.java - findByEmail() method
- CategoryRepository.java - basic CRUD operations
- ExpenseRepository.java - findByUserId() method

### Issues Fixed:
- Enabled Lombok annotation processing
- Fixed file naming (lowercase to uppercase)
- Application running successfully on port 8080
- Verified at localhost:8080 - Spring Security login page shows correctly

## Day 23 - REST APIs

### Packages Created:
- dto - Data Transfer Objects
- service - Business logic
- controller - REST API endpoints
- config - Security configuration

### Files Created:
- ExpenseRequest.java - DTO for adding expenses
- ExpenseService.java - Business logic for expenses
- ExpenseController.java - REST APIs for expenses
- CategoryController.java - REST API for categories
- SecurityConfig.java - Temporarily disabled Spring Security

### APIs Working:
- GET /api/categories - Returns all 4 categories from database
- GET /api/expenses - Returns all expenses
- GET /api/expenses/user/{userId} - Returns expenses by user
- POST /api/expenses - Adds new expense
- DELETE /api/expenses/{id} - Deletes expense

### Verified:
- localhost:8080/api/categories returns Food, Travel, Bills, Others
- localhost:8080/api/expenses returns empty array (no expenses yet)

## Day 24 - JWT Security

- Replaced the temporary `permitAll()` configuration with real security:
  - `JwtAuthFilter` reads `Authorization: Bearer <token>` and authenticates the request
  - `CustomUserDetailsService` loads users by email
  - `SecurityConfig` is now stateless; only `/api/auth/**` is public, everything else returns 401 without a valid token
  - CORS is configured once in `SecurityConfig` (replaces `@CrossOrigin` on each controller)
- Every endpoint now works on the **logged-in user's own data**. The user comes from the token, never from the request body
  - Removed `GET /api/expenses` (all users) and `GET /api/expenses/user/{userId}`
  - Deleting someone else's expense returns 404
- Fixed a data leak: expenses are returned as `ExpenseResponse`, so the password hash is no longer sent to the browser
- Added `GlobalExceptionHandler`: clean JSON errors (`{status, message, errors}`) with correct status codes (400 validation, 401 bad login, 404, 409 duplicate email) instead of raw 500s
- Added bean validation to the request DTOs (amount > 0, date required, password length, valid email...)
- Login returns the same message for unknown email and wrong password
- `DataSeeder` inserts the 4 categories on first start if the table is empty

## Day 25 - Income and Dashboard APIs

- The dashboard needs "Total Income" but the original schema had no income data, so a 4th table was added:
  - `incomes` (id, amount, description, date, user_id) with `Income` entity, repository, service and controller
- `GET /api/dashboard/summary[?month=yyyy-MM]` returns total income, total expense, balance, per-category totals (pie chart) and per-month totals (bar chart) in one call
- `GET /api/expenses` accepts optional `month` and `categoryId` filters
- `database/schema.sql` added (optional: Hibernate also creates the tables with `ddl-auto=update`)
- Database password and JWT secret can now be set with environment variables (`DB_PASSWORD`, `JWT_SECRET`...)

## Day 26 - Connecting React to the API

- Added `api.js` (Axios instance, adds the token to every request, sends the user back to Login on 401) and `auth.js` (token in localStorage)
- Login and Register now call the backend; server error messages are shown on the form
- Added `ProtectedRoute` / `GuestRoute`: logged-out users cannot open app pages, logged-in users skip the login page
- Shared `Navbar` component replaces the copy in every page - avatar and name, active link highlighted, and a mobile bottom bar (Dashboard, Expenses, Add, Logout)
- Removed the `console.log` that printed passwords

## Day 27 - Expenses, Income and Dashboard on Real Data

- Add Expense posts to the API; categories are loaded from the database
- Expenses page loads from the API; category and month filters work on the live data; delete calls the API
- New Add Income page (`/add-income`)
- Dashboard shows real totals, recent expenses and recent income with delete, and a month selector

## Day 28 - Charts

- Installed `chart.js` and `react-chartjs-2`
- Pie chart: spending by category (follows the month selector)
- Bar chart: income vs expense for every month
- Friendly empty states when there is no data yet

## Day 29 - Automated Tests

- Frontend (Jest + React Testing Library): 25 tests - route guards, login success/failure, register validation, add expense, dashboard data, month selector, delete, logout, helpers
- Backend (JUnit + Mockito): JWT generation/validation/expiry, expense ownership and filters, dashboard totals
- `BackendApplicationTests` now uses an in-memory H2 database (`src/test/resources/application.properties`) so tests no longer need MySQL running

## Day 30 - Final Review and Documentation

- Replaced the default Create React App title, description and manifest
- Removed unused CRA files
- Documented how to run the project (below)

---

## Phase 3 Complete - Full Stack

All 9 use cases are implemented: Register, Login, Add Expense, View Expenses, Delete Expense, View Dashboard, View Charts, Filter Expenses, Logout.

## How to Run

**Requirements:** Java 17, Maven (or the included `mvnw`), Node 18+, MySQL 8

1. **Database** - create an empty database: `CREATE DATABASE spendsmart;`
   (tables and the 4 categories are created automatically on first start)
2. **Backend**
   ```
   cd backend
   ./mvnw spring-boot:run        # Windows: mvnw.cmd spring-boot:run
   ```
   Runs on http://localhost:8080. Defaults: MySQL user `root`, password `root`.
   Override with environment variables `DB_URL`, `DB_USERNAME`, `DB_PASSWORD`, `JWT_SECRET`.
3. **Frontend**
   ```
   cd frontend
   npm install
   npm start
   ```
   Opens http://localhost:3000. To point at a different backend set `REACT_APP_API_URL` (default `http://localhost:8080/api`).
4. **Tests**
   ```
   cd backend && ./mvnw test
   cd frontend && npm test
   ```

## API Reference

All endpoints except `/api/auth/**` need the header `Authorization: Bearer <token>`.

| Method | URL | Description |
|---|---|---|
| POST | /api/auth/register | `{name, email, password}` -> `{token, userId, name, email}` |
| POST | /api/auth/login | `{email, password}` -> `{token, userId, name, email}` |
| GET | /api/categories | The 4 categories |
| GET | /api/expenses?month=yyyy-MM&categoryId=1 | My expenses, newest first (filters optional) |
| POST | /api/expenses | `{amount, categoryId, date, description}` |
| DELETE | /api/expenses/{id} | Delete one of my expenses |
| GET | /api/incomes | My income entries |
| POST | /api/incomes | `{amount, date, description}` |
| DELETE | /api/incomes/{id} | Delete one of my income entries |
| GET | /api/dashboard/summary?month=yyyy-MM | Totals, category totals, monthly totals |

## Updated Table List

`incomes` was added in Day 25 (see `database/schema.sql`). Primary and foreign keys are `BIGINT` to match the `Long` ids used by the entities.
