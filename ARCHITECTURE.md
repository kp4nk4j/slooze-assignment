# Slooze Architecture & Design Document

## 1. System Overview

Slooze is a multi-tenant food ordering platform designed with strict data isolation and role-based access control. The system connects Users (Admins, Managers, Members) with Restaurants and Orders, ensuring that data visibility is restricted based on both Role and Geography.

## 2. Tech Stack Decisions

- **NestJS (Backend):** Chosen for its modular architecture, strict TypeScript support, and built-in Dependency Injection, which is crucial for scalable applications.
- **TypeORM:** Used as the ORM to handle complex relationships (OneToMany/ManyToOne) between Orders, Users, and Items while maintaining SQL data integrity.
- **PostgreSQL:** Selected for its reliability with relational data and ACID compliance, which is critical for financial transactions (Orders/Payments).
- **Next.js (Frontend):** Chosen for its server-side rendering capabilities and file-based routing.
- **Shadcn/UI & Tailwind:** Used to ensure a consistent, accessible, and responsive design system without the bloat of traditional component libraries.

## 3. Database Schema Design

The database is normalized to 3NF to prevent data redundancy.

### Key Entities:

1.  **User:** Stores authentication data, Role (`admin`, `manager`, `member`), and Country (`india`, `america`).
2.  **Restaurant:** Parent entity for menu items.
3.  **MenuItem:** Linked to Restaurants.
4.  **Order:** The central transaction entity. Contains `totalPrice`, `status`, `paymentMethod`, and `userId`.
5.  **OrderItem:** A junction table linking Orders to MenuItems.
    - _Design Note:_ We store a snapshot of the `price` in `OrderItem` at the time of purchase. This ensures historical data remains accurate even if the Restaurant changes the menu price later.

## 4. Security & Access Control (RBAC)

We implemented a multilayered security model:

### Layer 1: Authentication (AuthGuard)

- Standard JWT (JSON Web Token) strategy.
- Tokens are signed with a secure secret and expire in 7 days.

### Layer 2: Role Authorization (RolesGuard)

- Custom `@Roles()` decorator acts as a gatekeeper.
- **Admin:** Full access to all endpoints.
- **Manager:** Restricted from system-level changes (like "Update Payment Method").
- **Member:** Restricted to "Read" and "Create" access only.

### Layer 3: Data Isolation (The "Country" Bonus)

- We did not rely solely on Roles. We implemented **Row-Level Security logic** in the Service layer.
- When a `Manager` requests data (e.g., `GET /order`), the system intercepts the query and automatically appends a `WHERE user.country = manager.country` clause.
- This ensures strict data sovereignty: An Indian Manager physically cannot retrieve American orders via the API.

## 5. Future Improvements

- **Caching:** Redis could be added to cache the Restaurant Menu `GET` requests to reduce DB load.
- **Webhooks:** For the "Payment" feature, we would integrate Stripe/Razorpay webhooks instead of the manual "Pay" button used for this MVP.
