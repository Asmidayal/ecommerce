# 💄 LeaBeauty – AI-Powered Cosmetics E-Commerce Website

LeaBeauty is a full-stack cosmetics e-commerce web application that allows users to explore and purchase beauty products, manage orders, make secure payments, and receive personalized beauty product recommendations through an AI-powered shopping assistant.

**Live Demo:** https://ecommerce-ilz9.onrender.com

## ✨ Key Features

- **User Authentication:** Secure user registration, login, logout, and password reset functionality using JWT authentication.
- **Product Browsing:** Explore cosmetics products, search and filter products, view product details, and check ratings and reviews.
- **Shopping Cart:** Add products to the cart, manage quantities, and proceed through the checkout process.
- **Order Management:** Place orders, view order history, track order status, and manage shipping information.
- **Secure Payments:** Integrated Razorpay payment gateway with payment signature verification.
- **AI Beauty Assistant:** Integrated Google Gemini AI to understand user preferences and recommend relevant beauty products from the available product catalog.
- **Admin Dashboard:** Manage products, users, orders, reviews, and monitor sales analytics through dashboard charts.
- **Image Management:** Cloudinary integration for uploading and managing user profile images.

## 🛠️ Tech Stack

- **Frontend:** React.js, JavaScript, Material UI, CSS
- **Backend:** Node.js, Express.js
- **Database:** MongoDB, Mongoose
- **State Management:** Redux Toolkit, React Redux
- **API Requests:** Axios
- **Authentication:** JSON Web Token (JWT)
- **AI Integration:** Google Gemini API
- **Payment Gateway:** Razorpay
- **Image Storage:** Cloudinary
- **Charts:** Recharts
- **Build Tool:** Vite

## 🚀 Getting Started

### Prerequisites

- Node.js
- npm
- MongoDB database
- Google Gemini API key
- Razorpay API credentials
- Cloudinary account

### Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/username/ecommerce.git
   cd ecommerce
   ```

2. Install frontend dependencies:

   ```bash
   cd frontend
   npm install
   ```

3. Set up environment variables:

   Create a `config.env` file inside `backend/config/` and add the required credentials:

   ```env
   PORT=5000
   NODE_ENV=DEVELOPMENT

   DB_URI=your_mongodb_connection_string

   JWT_SECRET=your_jwt_secret
   JWT_EXPIRES_IN=your_jwt_expiry
   EXPIRE_COOKIE=your_cookie_expiry

   CLOUDINARY_NAME=your_cloudinary_name
   API_KEY=your_cloudinary_api_key
   API_SECRET=your_cloudinary_api_secret

   RAZORPAY_API_KEY=your_razorpay_key
   RAZORPAY_API_SECRET=your_razorpay_secret

   GEMINI_API_KEY=your_gemini_api_key
   ```

4. Start the frontend:

   ```bash
   cd frontend
   npm run dev
   ```

5. Start the backend from the project root (after installing the backend dependencies):

   ```bash
   node backend/server.js
   ```

## 📂 Project Structure

```text
ecommerce/
│
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── controller/
│   ├── middlewares/
│   ├── models/
│   ├── routes/
│   ├── utils/
│   ├── app.js
│   └── server.js
│
├── frontend/
│   ├── public/
│   └── src/
│       ├── Admin/
│       ├── Orders/
│       ├── app/
│       ├── cart/
│       ├── components/
│       ├── features/
│       ├── pages/
│       └── user/
│
└── README.md
```

## 🤝 Contributing

Contributions, issues, and feature requests are welcome. Feel free to check the issues page before submitting a pull request.

## 📄 License

This project is currently not distributed under a specified open-source license.
