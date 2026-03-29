# Red Store Backend

Dedicated Node.js + Express + MongoDB backend for Red Store frontend.

## Features

- JWT auth: register, login, profile
- Product APIs (list, filter, detail)
- Cart APIs synced per user
- Checkout and order history APIs
- Auto-seeds products when DB is empty

## Setup

1. Copy `.env.example` to `.env`.
2. Update Mongo URI and JWT secret.
3. Install dependencies:

```bash
npm install
```

4. Start dev server:

```bash
npm run dev
```

5. Optional manual reseed:

```bash
npm run seed
```

## API Base URL

`http://localhost:5000/api`

## Important Endpoints

- `POST /auth/register`
- `POST /auth/login`
- `GET /auth/me`
- `PUT /auth/me`
- `GET /products`
- `GET /products/:id`
- `GET /cart` (auth)
- `POST /cart/items` (auth)
- `PATCH /cart/items` (auth)
- `DELETE /cart/items` (auth)
- `DELETE /cart/clear` (auth)
- `POST /orders/checkout` (auth)
- `GET /orders/my` (auth)
