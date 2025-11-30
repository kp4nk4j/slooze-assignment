# Slooze Food Delivery Application 🍔

A full-stack food ordering application with Role-Based Access Control (RBAC) and country-specific data privacy.

## 🚀 Tech Stack

- **Backend:** NestJS, TypeORM, PostgreSQL, JWT Authentication.
- **Frontend:** Next.js (App Router), Tailwind CSS, shadcn/ui, Axios.
- **Database:** PostgreSQL.

## ✨ Features

- **Authentication:** Sign Up & Login with JWT.
- **RBAC (Role-Based Access Control):**
  - **Admin:** Full access (View all, Pay, Cancel, Update Payment Method).
  - **Manager:** Country-locked access (Can only view/manage orders from their own country).
  - **Member:** Can only create orders and view their own history.
- **Order Management:** Create orders, calculate totals dynamically, track payment status.
- **Audit Trail:** Tracks exactly _who_ marked an order as paid.

---

## 🛠️ Setup Instructions

### 1. Prerequisites

- Node.js (v18 or later)
- PostgreSQL (running locally or via Docker)

### 2. Backend Setup

1.  Navigate to the backend folder:
    ```bash
    cd backend
    ```
2.  Install dependencies:
    ```bash
    npm install
    ```
3.  Create a `.env` file in the `backend/` root:
    ```env
    JWT_SECRET=your_super_secret_key_here
    # Database Config (Update with your credentials)
    DB_HOST=localhost
    DB_PORT=5432
    DB_USERNAME=postgres
    DB_PASSWORD=your_password
    DB_NAME=slooze_db
    ```
4.  Start the server:
    ```bash
    npm run start:dev
    ```
    _Server runs on: http://localhost:3000_

### 3. Frontend Setup

1.  Open a new terminal and navigate to the frontend folder:
    ```bash
    cd frontend
    ```
2.  Install dependencies:
    ```bash
    npm install
    ```
3.  Create a `.env.local` file in the `frontend/` root:
    ```env
    NEXT_PUBLIC_API_URL=http://localhost:3000
    ```
4.  Start the frontend:
    ```bash
    npm run dev
    ```
    _Client runs on: http://localhost:3001_

---

## 🧪 Testing the Application

### Seed Data (Optional)

To quickly populate the database with Restaurants and Menu Items:

- **Method:** POST
- **URL:** `http://localhost:3000/restaurant/seed`

### User Roles for Testing

You can create users via the Sign Up page or use these scenarios:

1.  **Admin:** Can see ALL orders and change payment methods.
2.  **Manager (USA):** Can only see orders created by USA users.
3.  **Manager (India):** Can only see orders created by India users.
4.  **Member:** Can only see their own orders.

---

## 📂 Architecture Overview

- **Modular Monolith:** The backend is divided into domain modules (`Auth`, `Restaurant`, `Order`).
- **Guards & Decorators:**
  - `AuthGuard`: Validates JWT tokens.
  - `RolesGuard`: Enforces RBAC permissions based on `@Roles()` decorator.
- **TypeORM Relations:**
  - `OneToMany` / `ManyToOne` relationships link Users, Orders, and Items efficiently.
