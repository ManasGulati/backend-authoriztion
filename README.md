# JWT Auth API — Secure REST Authentication Backend

> A production-structured Node.js REST API implementing full JWT-based authentication — signup, login, role-based access control, and protected routes — built with Express, MongoDB, and bcrypt.

---

## Table of Contents

- [Overview](#overview)
- [Tools and Technologies](#tools-and-technologies)
- [Project Structure](#project-structure)
- [Methods](#methods)
- [Key Insights](#key-insights)
- [API Endpoints](#api-endpoints)
- [How to Run This Project](#how-to-run-this-project)
- [Result and Conclusion](#result-and-conclusion)
- [Future Work](#future-work)
- [Author and Contact](#author-and-contact)

---

## Overview

JWT Auth API is a backend authentication service that handles user registration, login, and role-gated route access. It issues signed **JSON Web Tokens** on successful login, stores passwords as **bcrypt hashes**, and enforces access via a reusable **JWT middleware** chain.

The project is structured around the **MVC pattern** — models, controllers, middleware, and routes are each in their own layer — making it easy to extend or plug into any frontend. Three user roles (`Admin`, `Payed`, `Free`) are enforced at the route level, demonstrating real-world RBAC from day one.

---

## Tools and Technologies

| Technology | Purpose |
|---|---|
| **Node.js** | Runtime — async I/O, non-blocking request handling |
| **Express.js** | HTTP server, routing, middleware pipeline |
| **MongoDB + Mongoose** | NoSQL persistence; schema definition with validation |
| **bcrypt** | Password hashing with salt rounds — plaintext never stored |
| **jsonwebtoken (JWT)** | Stateless auth tokens — signed, expiry-scoped, role-embedded |
| **dotenv** | Environment variable management — secrets out of source |

> **Design Decision:** JWT payload carries `email`, `id`, and `role` — all the data needed for authorization decisions downstream, with no extra DB round-trips per request.

---

## Project Structure

```
├── config/
│   └── db.js              # Mongoose connection with error handling and process exit on failure
├── controllers/
│   └── authC.js           # loginC and signupC — core auth business logic
├── middleware/
│   └── auth.js            # JWT verify middleware + isAdmin role gate
├── models/
│   └── user.js            # Mongoose User schema — name, email, password, role, date
├── routes/
│   └── route.js           # Route declarations — public + protected endpoints
├── index.js               # App entry — Express setup, CORS headers, DB init, server start
├── .env.example           # Environment variable template (safe to commit)
├── package.json           # Dependencies and npm scripts
└── .gitignore
```

**Architecture pattern:** Strict MVC layering — routes delegate to controllers, controllers use models, middleware sits between. Each layer is independently testable and replaceable.

---

## Methods

**Password Security with bcrypt**

Passwords are hashed with `bcrypt.hash(password, 10)` before storage — 10 salt rounds balance security and performance. Login uses `bcrypt.compare` to verify without ever decrypting.

**JWT Issuance and Cookie Delivery**

On successful login, a JWT is signed with a secret key, set to expire in **2 hours**, and delivered via an `httpOnly` cookie (8-day expiry) to prevent XSS access. The token payload embeds `email`, `_id`, and `role`.

**Role-Based Access Control (RBAC)**

`auth` middleware verifies the JWT; `isAdmin` middleware checks the decoded role. Routes chain both: `router.get('/admin', auth, isAdmin, handler)` — clean, composable guard pattern.

**CORS Middleware**

Manual CORS headers allow cross-origin requests from any origin with explicit method and header allowlists — ready to be tightened to specific origins in production.

**Graceful DB Connection**

`db.js` catches Mongoose connection failures, logs the error, and calls `process.exit(1)` — preventing the server from silently running without a database.

---

## Key Insights

- **Separation of concerns:** Each file has one job. Adding a new resource means adding a model, a controller, and a route file — no existing code changes needed.
- **Security by default:** Passwords are never stored or returned in plaintext. The `password` field is explicitly deleted from the response object before sending login data back to the client.
- **Stateless auth scales horizontally:** JWT removes server-side session state — any instance can verify any token with just the shared secret.
- **Role enum at schema level:** `enum: ["Admin", "Payed", "Free"]` enforces valid roles at the database layer, not just in application logic.

---

## API Endpoints

| Method | Route | Access | Description |
|---|---|---|---|
| `POST` | `/signup` | Public | Register a new user — hashes password, stores to DB |
| `POST` | `/login` | Public | Authenticate user — returns JWT in cookie + response body |
| `GET` | `/admin` | JWT + Admin | Protected route — requires valid token and Admin role |

---

## How to Run This Project

**Prerequisites:** Node.js (v14+), npm, MongoDB running locally

**Step 1: Clone the repository**
```bash
git clone https://github.com/ManasGulati/jwt-auth-api.git
cd jwt-auth-api
```

**Step 2: Install dependencies**
```bash
npm install
```

**Step 3: Configure environment variables**
```bash
cp .env.example .env
# Edit .env — set your MongoDB URI and a strong JWT secret key
```

**Step 4: Start the server**
```bash
npm start
# or for development with auto-reload:
npm run dev
```

Server runs at `http://localhost:3000` by default. No frontend required — test endpoints with Postman or cURL.

**Sample signup request:**
```bash
curl -X POST http://localhost:3000/signup \
  -H "Content-Type: application/json" \
  -d '{"name":"Manas","role":"Admin","email":"m@m.com","password":"secret"}'
```

---

## Result and Conclusion

This project demonstrates backend fundamentals applied correctly — clean architecture, real security practices, and a working auth flow from signup to protected route access.

**Key achievements:**
- ✅ bcrypt password hashing — plaintext never persisted or returned
- ✅ JWT with role payload — stateless auth, no session store needed
- ✅ httpOnly cookie delivery — XSS-resistant token transport
- ✅ Composable middleware chain — `auth` + `isAdmin` stack cleanly on any route
- ✅ MVC structure — each layer independently replaceable or testable

---

## Future Work

- [ ] Add **refresh token** flow with token rotation for long-lived sessions
- [ ] Implement **input validation** with `express-validator` or `joi`
- [ ] Add **rate limiting** on `/login` to prevent brute-force attacks
- [ ] Write **unit and integration tests** with Jest and Supertest
- [ ] Containerize with **Docker** and add a `docker-compose.yml` for MongoDB
- [ ] Deploy to **Railway or Render** with environment secrets managed via dashboard

---

## Author and Contact

**Developed by:** Manas Gulati

- **GitHub:** [github.com/ManasGulati](https://github.com/ManasGulati)
- **LinkedIn:** [linkedin.com/in/manasgulatiryu](https://linkedin.com/in/manasgulatiryu)
- **Email:** manasgulati222@gmail.com

---

> Built with Node.js, Express, MongoDB, bcrypt, and JWT.
