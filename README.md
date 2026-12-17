# CampusBite 🍽️

A full-stack college canteen food ordering and queue management web application built with the MERN stack. Designed to speed up campus ordering, reduce counter wait times, and give students and canteen staff clear, real-time order visibility.

🔗 **Live Demo:** [https://canteen-fronteds.vercel.app](https://canteen-fronteds.vercel.app)

## ✨ Key Features

* **Security & Access Control**
  * Role-based access control for students/users and canteen staff
  * OTP verification and login attempt / brute-force lockout protection
* **Menu Browsing & Ordering**
  * Browse canteen menu items and place orders smoothly
  * Expandable item lists on orders for quick detail inspection
* **Live Order Tracking & Pickup**
  * Status filtering across orders
  * Active-order polling (every 15 seconds) and ready-time updates (every 30 seconds)
  * Four-step order progress tracking and pickup tokens for easy collection

## 🚀 How to Use

### For Students / Users
1. **Sign Up & Verify:** Create an account and complete OTP verification to access the app.
2. **Browse & Order:** Explore the canteen menu, select your items, and place an order.
3. **Track Live Progress:** Open the **Orders** page to filter orders by status and watch the 4-step progress tracker update automatically (every 15 seconds for active orders, every 30 seconds for ready-time updates).
4. **View Details & Pick Up:** Expand any order card to check item details, then show your **pickup token** at the counter to collect your food.

### For Canteen Staff / Admin
1. **Role-Based Login:** Sign in with your staff/admin credentials (protected with brute-force login lockout).
2. **Manage Incoming Orders:** Monitor active student orders in real time and update their status as food moves through preparation to ready for pickup.
3. **Hand Over with Token:** Verify the customer's pickup token to mark the order completed accurately.

## 🛠️ Tech Stack

* **Frontend:** React, Redux Toolkit, Tailwind CSS, Lucide Icons
* **Backend:** Node.js, Express.js
* **Database:** MongoDB
* **Deployment:** Vercel

## 📁 Project Structure

```text
Canteen/
├── client/              # React + Redux + Tailwind frontend
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── store/
│   │   └── services/
├── server/              # Node.js + Express + MongoDB backend
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   └── middleware/
├── .env.example
└── README.md
