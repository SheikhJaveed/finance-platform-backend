# Finance Platform Backend: Project Overview

This document provides a comprehensive breakdown of the Finance Platform Backend we've built, explaining what it does, why it exists, and how it translates to a real-world financial system.

## 1. What is this project?
At its core, this is a **RESTful API Backend** for a Finance Dashboard. It serves as the "brain" and the "database vault" for an application where users (like company employees or accountants) track money coming in (**Income**) and money going out (**Expenses**).

It doesn't have a visual "website" yet—instead, it provides the data that a website would display.

## 2. Core Features Built

### Authentication & Security
- **Goal:** Ensure only authorized people can see sensitive financial data.
- **How it works:** Users register and log in. Upon login, the server gives them a **JWT (JSON Web Token)**. Think of this like a digital "access badge" that they must show every time they request data.
- **Protection:** We've added "Rate Limiting" to prevent hackers from trying to guess passwords thousands of times a second.

### Role-Based Access Control (RBAC)
In finance, not everyone should see everything. We implemented three distinct roles:
1. **Viewer:** A manager who just needs to see the "Big Picture" (Dashboard summaries). They cannot see individual private transactions or edit anything.
2. **Analyst:** A specialized worker who can see the deep details of every record to perform audits, but they are still not allowed to change or delete data.
3. **Admin:** The super-user. They can manage other users, fix mistakes in records, and delete entries.

### Financial Records Management
- This is the "Ledger." Every entry tracks the **Amount**, **Category** (e.g., "Software", "Rent"), **Type** (Income/Expense), and the **Date**.
- **Soft Delete:** Notice that when an Admin "deletes" something, it isn't actually erased from the database. Instead, it's marked with a `deletedAt` timestamp. In finance, this is crucial for **auditing**—you never actually delete money history; you just hide it from the active view.

### Dashboard Analytics
Instead of just showing a long list of 1,000 transactions, the backend does the "math" for the frontend:
- **Summary:** Calculates `Total Income - Total Expenses = Net Balance`.
- **Trends:** Groups data by month so you can see if the company is growing or spending too much over time.
- **Categories:** Shows where the most money is being spent (e.g., "We spent 40% on Marketing this month").

---

## How to Test the Project Flow (Swagger Guide)

Follow these steps to experience the full financial lifecycle of the platform:

### Step 1: Create a New Account (Register)
- Open `POST /auth/register`.
- Click **Try it out**.
- Enter your details (e.g., `email: "newuser@example.com"`, `password: "password123"`, `name: "John Doe"`, `role: "ADMIN"`).
- Hit **Execute**.
- **The Flow:** The server validates the input, hashes your password securely, and saves you as a new user in PostgreSQL.

### Step 2: Get Your Access Key (Login)
- Open `POST /auth/login`.
- Click **Try it out**.
- Enter the email and password you just registered (or use the pre-seeded `admin@example.com` / `admin123`).
- Hit **Execute**.
- **The Flow:** The server verifies your credentials and returns a long `token` string.
- **Action:** Copy this `token` (excluding the quotes).

### Step 3: "Log In" the Browser (Authorize)
- Scroll to the top of the page and click the green **Authorize** button with the padlock icon.
- In the popup, paste your token into the Value box.
- Click **Authorize** and then **Close**.
- **Why?** You are now "logged in" for this session. Every subsequent request will automatically include this token in the header, letting the server know who you are.

### Step 4: Fetch a Financial Summary
- Run `GET /dashboard/summary`.
- **The Flow:** The "Bouncer" (Auth Middleware) sees your token, confirms you are an Admin, and allows the server to calculate your totals from the database.

### Step 5: Document a Transaction
- Run `POST /records` with a simple date format like `{"amount": 500, "type": "INCOME", "category": "Consulting", "date": "2026-04-03"}`.
- **The Flow:** The server records the entry and maps it to your User ID automatically.

---

## Checking the Database (PSQL Commands)

If you want to see exactly how your actions change the database in real-time, follow these steps to use the PostgreSQL interactive shell:

### 1. Enter the Database Shell
Open your terminal and run:
```bash
psql -d finance_db
```

### 2. Run these SQL Commands
Once you see the `finance_db=#` prompt, you can run the following queries (don't forget the semicolon `;` at the end!):

- **View all Users:**
  ```sql
  SELECT id, email, name, role, status FROM "User";
  ```

- **View all Financial Transactions:**
  Check this before and after you run an "Income" or "Expense" command in Swagger.
  ```sql
  SELECT id, amount, type, category, date, "deletedAt" FROM "FinancialRecord";
  ```

- **Verify a "Soft Delete":**
  After you delete a record in Swagger, run this. You will see the record still exists, but its `deletedAt` column is now filled.
  ```sql
  SELECT id, category, amount, "deletedAt" FROM "FinancialRecord" WHERE "deletedAt" IS NOT NULL;
  ```

> [!TIP]
> Use `\q` to exit the database shell and return to your normal terminal.

---

## For Developers: How to understand the codebase

If a new developer joins and wants to know how the project works:

1. **Start at `src/routes/index.js`**: This is the map of the entire API. It shows which folders handle which features (Auth, Users, Records, Dashboard).
2. **Follow a feature to its `Controller`**: For example, `record.controller.js`. This is where the request first lands. It extracts the data and sends it to the "Brain."
3. **Check the `Service`**: This is where the heavy lifting happens. `record.service.js` is where you'll find the logic that actually calculates balances or filters data from the database.
4. **The "Bouncer" (`src/middleware`)**: If you want to know how security works, look at `auth.js` (checks if you are logged in) and `rbac.js` (checks if your role has permission for that specific action).
5. **The "Blueprint" (`prisma/schema.prisma`)**: This file defines exactly what a "User" or a "Record" looks like. It is the single source of truth for the entire database structure.
