# Full-Stack Ecommerce Platform (Backend Only)

Production-style ecommerce backend system built with:

- **Backend:** Node.js + Express (MVC Architecture)
- **Database:** MongoDB + Mongoose
- **Auth:** JWT + Google login endpoint structure
- **API Testing:** Postman Collection

---


## Project Structure

backend/
postman/

- `backend/` → Express REST API server  
- `postman/` → API collection + documentation  

---

## Setup Instructions

### 1. Prerequisites
- Install Node.js
- Install and run MongoDB locally

---

### 2. Backend Setup

cd backend
npm install

---

### Configure Environment

Copy `.env.example` to `.env` and fill:

MONGO_URI=
JWT_SECRET=
PORT=5000
GOOGLE_CLIENT_ID=
GOOGLE_CLIENT_SECRET=

---

### Run Server

npm run dev

Server runs at:
http://localhost:5000/api/health

---

## Key Features Implemented

### Authentication
- User register / login / logout
- JWT authentication middleware
- Google login endpoint structure
- Role-based access control (User / Admin / Seller)

### Users
- Profile management
- Wishlist
- Order history

### Products
- CRUD operations
- Filtering, searching, pagination
- Category & inventory support

### Cart
- Persistent cart stored in MongoDB

### Orders & Checkout
- Order creation system
- Order status tracking
- Payment structure (COD / Stripe-ready / wallet-ready)

### Admin Features
- User management
- Product management
- Order tracking
- Basic analytics endpoints

### Seller Features
- Seller dashboard endpoints
- Product management
- Order handling

### Reviews & Ratings
- Add / get product reviews
- Rating system

### Coupons
- Promo code system

### Extras
- i18n-ready structure (future support)
- Mock email notification service

---

## Postman

Import collection:
postman/ecommerce-api.postman_collection.json

API documentation:
postman/API_DOCUMENTATION.md

---

