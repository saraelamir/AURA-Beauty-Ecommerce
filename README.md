# AURA — Full-Stack Beauty E-Commerce Platform

A production-style e-commerce platform for beauty products (skincare, haircare, makeup) with three user roles (Customer, Seller, Admin) and an AI-powered personalized routine consultant.

---

## 🧱 Tech Stack

**Frontend**
- React 19 (Vite)
- React Router
- Framer Motion (animations)
- Tailwind CSS
- Axios
- Stripe.js (payments)
- i18n — English / Arabic with full RTL support

**Backend**
- Node.js + Express (MVC architecture)
- MongoDB + Mongoose
- JWT authentication + role-based access control (Customer / Seller / Admin)
- Google Gemini (`gemini-2.5-flash`) for AI recommendations
- Stripe (payments) + Cash on Delivery
- Nodemailer (email notifications)

---

## 📁 Project Structure

```
project/
├── frontend/                # React app (Vite)
│   └── src/
│       ├── pages/            # customer, seller, admin pages
│       ├── components/
│       ├── context/
│       └── utils/api.js      # all API calls
│
└── backend/                  # Express API
    └── src/
        ├── models/           # Mongoose schemas
        ├── controllers/
        ├── routes/
        ├── middleware/       # auth, validation, error handling
        └── services/         # AI service, email service
```

---

## ✨ Features

### Authentication & Roles
- Register / login / logout with JWT
- Role-based access: Customer, Seller, Admin
- Google login endpoint structure

### Customer
- Product browsing with search, filters & categories
- Cart + checkout (Cash on Delivery / Stripe-ready)
- Order history & tracking
- Wishlist, profile management
- Product reviews & ratings
- AI-powered skincare/haircare/makeup quiz (see below)

### Seller
- Seller dashboard with sales metrics
- Manage own products (create / edit / delete)
- View & fulfill own orders — update order status (pending → processing → shipped → delivered)
- Create and manage promo coupons scoped to their own store

### Admin
- Platform-wide dashboard & analytics
- Manage users (block / delete / approve sellers)
- Manage all products & orders (including cancellation)
- Manage global promo coupons

---

## 🧠 AI Feature: Personalized Beauty Consultant

Instead of generic recommendations, users go through a short quiz and get a real, actionable routine:

1. **Input** — user picks a category (skincare / haircare / makeup), their skin/hair type, and specific concerns (e.g. acne, dryness, frizz).
2. **Grounding in real inventory** — the backend first filters the actual product database for matching items. The AI is only ever given *real, in-stock products* to work with — it cannot invent items.
3. **Generation (Google Gemini)** — the matching products are sent to Gemini with a structured prompt that returns:
   - A step-by-step **morning routine**
   - A step-by-step **night routine**
   - A list of **personalized tips**
   - A short **explanation** of why the routine fits the user
   - All fully localized (English/Arabic) based on the user's selected language
4. **Product linking** — the exact matching products are shown alongside the routine as clickable product cards, so users can go from "here's your routine" to purchasing in one flow.
5. **Reliability fallback** — if the Gemini call fails or times out, the system automatically falls back to a hand-written routine for that category, so the feature never breaks the user experience.

---

## 🎥 Demo

📺 [Watch the full demo video](https://drive.google.com/file/d/1PV-GeQpiSiDfP3FlfOdyZV07bFOI5zft/view?usp=drive_link)

---

## 📸 Screenshots

### Storefront
| Landing Page | Products Page | Product Details |
|---|---|---|
| ![Landing Page](./screenshots/landing-page.jpeg) | ![Products Page](./screenshots/products-page.png) | ![Product Details](./screenshots/product-details-page.png) |

### AI Beauty Consultant
| Quiz — Step 1 | Quiz — Step 2 | Generated Routine |
|---|---|---|
| ![AI Quiz Page 1](./screenshots/ai-quiz-page1.png) | ![AI Quiz Page 2](./screenshots/ai-quiz-page2.jpeg) | ![AI Routine Result](./screenshots/ai-routine-result.png) |

### Checkout
![Checkout Page](./screenshots/chickoutPage.png)

### Seller Dashboard
| Dashboard Overview | Add Product | Coupons |
|---|---|---|
| ![Seller Dashboard](./screenshots/seller-dashboard.jpeg) | ![Seller Add Product](./screenshots/seller-add-product.png) | ![Seller Coupons](./screenshots/seller-coupons.png) |

### Filtering
![Filtering](./screenshots/filteration.png)

---

## ⚙️ Setup Instructions

### Prerequisites
- Node.js (v18+ recommended)
- MongoDB running locally or a connection URI (e.g. MongoDB Atlas)
- A Google Gemini API key (for the AI feature)
- A Stripe secret key (optional, for card payments)

### 1. Backend

```bash
cd backend
npm install
cp .env.example .env
```

Fill in `.env`:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/ecommerce_platform
JWT_SECRET=your_jwt_secret
JWT_EXPIRES_IN=7d
GOOGLE_CLIENT_ID=
GOOGLE_CLIENT_SECRET=
FRONTEND_URL=http://localhost:5173
BACKEND_URL=http://localhost:5000
EMAIL=
EMAIL_PASS=
GEMINI_API_KEY=your_gemini_api_key
STRIPE_SECRET_KEY=your_stripe_secret_key
```

Run the server:

```bash
npm run dev
```

API available at: `http://localhost:5000/api/health`

### 2. Frontend

```bash
cd frontend
npm install
npm run dev
```

App available at: `http://localhost:5173`

---

## 📮 API Testing

A Postman collection is included:
- `backend/postman/ecommerce-api.postman_collection.json`
- `backend/postman/API_DOCUMENTATION.md`

---

## 🗺️ Roadmap / Ideas
- Order cancellation flow for customers
- Seller payout / earnings breakdown
- Push/email notifications on order status changes
- Product recommendation history per user