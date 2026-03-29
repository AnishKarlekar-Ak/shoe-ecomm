# Red Store 2.0 GT

A modern e-commerce web project with a static frontend and a Node.js + Express + MongoDB backend.

[![Frontend](https://img.shields.io/badge/Frontend-HTML%20%7C%20CSS%20%7C%20JS-111827?style=for-the-badge)](#frontend)
[![Backend](https://img.shields.io/badge/Backend-Node.js%20%7C%20Express-166534?style=for-the-badge)](#backend)
[![Database](https://img.shields.io/badge/Database-MongoDB-14532d?style=for-the-badge)](#database)
[![Auth](https://img.shields.io/badge/Auth-JWT-1f2937?style=for-the-badge)](#authentication)

---

## Table of Contents

1. [Project Overview](#project-overview)
2. [Feature Highlights](#feature-highlights)
3. [Project Structure](#project-structure)
4. [Tech Stack](#tech-stack)
5. [Getting Started](#getting-started)
6. [Environment Variables](#environment-variables)
7. [Backend Scripts](#backend-scripts)
8. [API Reference](#api-reference)
9. [Frontend Pages](#frontend-pages)
10. [How Frontend Connects to Backend](#how-frontend-connects-to-backend)
11. [Troubleshooting](#troubleshooting)
12. [Future Improvements](#future-improvements)

---

## Project Overview

Red Store 2.0 GT is an online shopping project that includes:

- A responsive frontend built with HTML, CSS, and vanilla JavaScript.
- A dedicated REST API backend for authentication, products, cart, and orders.
- MongoDB storage with automatic initial product seeding.
- JWT-based user authentication with protected user-specific routes.

This setup keeps frontend and backend cleanly separated while still being simple to run locally.

---

## Feature Highlights

- User registration and login with JWT tokens.
- User profile fetch/update endpoints.
- Product listing with product details by ID.
- Authenticated cart management (add, update, remove, clear).
- Checkout flow and per-user order history.
- Health check endpoint for backend monitoring.
- Auto-seeding products when database is empty on first run.

---

## Project Structure

```text
Red store 2.0 GT/
|-- about.html
|-- cart.html
|-- checkout.html
|-- contact.html
|-- dashboard.html
|-- index.html
|-- login.html
|-- product.html
|-- shop.html
|-- signup.html
|-- css/
|   |-- animations.css
|   |-- redesign.css
|   |-- responsive.css
|   `-- style.css
|-- js/
|   |-- animations.js
|   |-- api.js
|   |-- auth.js
|   |-- cart.js
|   |-- main.js
|   `-- reviews.js
|-- images/
|   |-- banners/
|   `-- products/
`-- backend/
    |-- package.json
    |-- .env.example
    `-- src/
        |-- server.js
        |-- config/
        |   |-- db.js
        |   `-- env.js
        |-- data/
        |   `-- products.js
        |-- middleware/
        |   `-- auth.js
        |-- models/
        |   |-- Order.js
        |   |-- Product.js
        |   `-- User.js
        |-- routes/
        |   |-- auth.routes.js
        |   |-- cart.routes.js
        |   |-- order.routes.js
        |   `-- product.routes.js
        `-- utils/
            |-- seedProducts.js
            `-- token.js
```

---

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | HTML5, CSS3, Vanilla JavaScript |
| Backend Runtime | Node.js |
| Backend Framework | Express.js |
| Database | MongoDB + Mongoose |
| Authentication | JSON Web Tokens (JWT) |
| Security | Helmet, CORS |
| Logging | Morgan |
| Password Hashing | bcryptjs |
| Environment Config | dotenv |
| Dev Tooling | nodemon |

---

## Getting Started

### Prerequisites

Install these before running the project:

- Node.js 18+ (recommended)
- npm
- MongoDB (local service or remote cluster)

### 1. Clone and open project

```bash
git clone <your-repository-url>
cd "Red store 2.0 GT"
```

### 2. Configure backend environment

```bash
cd backend
copy .env.example .env
```

Edit `.env` and set secure values, especially `JWT_SECRET`.

### 3. Install backend dependencies

```bash
npm install
```

### 4. Run backend server

Development mode:

```bash
npm run dev
```

Production mode:

```bash
npm start
```

API base URL default:

```text
http://localhost:5000/api
```

Health check:

```text
GET http://localhost:5000/api/health
```

### 5. Run frontend

From project root (`Red store 2.0 GT`), open `index.html` using one of these options:

- VS Code Live Server extension
- Any static server (example below)

```bash
npx serve .
```

Then open the served URL in your browser.

---

## Environment Variables

Backend reads variables from `backend/.env`.

| Variable | Default | Description |
|---|---|---|
| `PORT` | `5000` | Express server port |
| `MONGODB_URI` | `mongodb://127.0.0.1:27017/red_store` | MongoDB connection string |
| `JWT_SECRET` | `dev-secret-change-me` | JWT signing secret (must be changed) |

Example:

```env
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/red_store
JWT_SECRET=replace-with-strong-secret
```

---

## Backend Scripts

Run these inside `backend/`:

| Script | Command | Purpose |
|---|---|---|
| Development | `npm run dev` | Starts server with nodemon |
| Start | `npm start` | Starts server with node |
| Seed Products | `npm run seed` | Manually seeds initial products |

---

## API Reference

Base URL: `http://localhost:5000/api`

### Authentication

| Method | Endpoint | Auth Required | Description |
|---|---|---|---|
| `POST` | `/auth/register` | No | Register user |
| `POST` | `/auth/login` | No | Login user |
| `GET` | `/auth/me` | Yes | Get current user profile |
| `PUT` | `/auth/me` | Yes | Update current user profile |

### Products

| Method | Endpoint | Auth Required | Description |
|---|---|---|---|
| `GET` | `/products` | No | Get product list |
| `GET` | `/products/:id` | No | Get single product |

### Cart

| Method | Endpoint | Auth Required | Description |
|---|---|---|---|
| `GET` | `/cart` | Yes | Get user cart items |
| `POST` | `/cart/items` | Yes | Add item to cart |
| `PATCH` | `/cart/items` | Yes | Update cart item |
| `DELETE` | `/cart/items` | Yes | Remove cart item |
| `DELETE` | `/cart/clear` | Yes | Clear cart |

### Orders

| Method | Endpoint | Auth Required | Description |
|---|---|---|---|
| `POST` | `/orders/checkout` | Yes | Create order from cart |
| `GET` | `/orders/my` | Yes | List current user orders |

---

## Frontend Pages

| Page | File |
|---|---|
| Home | `index.html` |
| Shop Listing | `shop.html` |
| Product Detail | `product.html` |
| Cart | `cart.html` |
| Checkout | `checkout.html` |
| Dashboard | `dashboard.html` |
| Login | `login.html` |
| Signup | `signup.html` |
| About | `about.html` |
| Contact | `contact.html` |

---

## How Frontend Connects to Backend

Frontend API logic is centralized in `js/api.js`.

- Default API base URL:
  - `http://localhost:5000/api`
- You can override it by defining:
  - `window.REDSTORE_API_BASE_URL`
- Auth token is stored in localStorage key:
  - `rs_auth_token`

Example override:

```html
<script>
  window.REDSTORE_API_BASE_URL = "https://your-api-domain.com/api";
</script>
<script src="js/api.js"></script>
```

---

## Troubleshooting

1. Backend does not start:
   - Confirm MongoDB is running and `MONGODB_URI` is valid.
   - Check if port `5000` is already in use.

2. Login works but protected routes fail:
   - Ensure token exists in localStorage under `rs_auth_token`.
   - Verify `JWT_SECRET` is consistent for token issuance and validation.

3. CORS/network issues from frontend:
   - Confirm backend is running at the same base URL used by `js/api.js`.
   - If using deployed backend, set `window.REDSTORE_API_BASE_URL` before loading `js/api.js`.

4. Empty products list:
   - First run should auto-seed products.
   - If needed, run `npm run seed` from `backend/`.

---

## Future Improvements

- Add automated tests for API routes and models.
- Add role-based access controls (admin/user).
- Introduce pagination/filter sorting for products.
- Add payment gateway integration for checkout.
- Add Docker setup and CI/CD pipeline.

---

## License

Use a license suitable for your project goals (for example, MIT). Update this section once finalized.
