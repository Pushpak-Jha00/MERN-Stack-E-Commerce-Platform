<div align="center">

# 🛒 MERN Stack E-Commerce Platform

A modern, full-stack E-Commerce web application built with **MongoDB, Express.js, React.js, and Node.js**.  
Featuring dedicated User & Admin panels, real-time updates, inventory & return management, and secure Stripe payment integration.

[![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![Node.js](https://img.shields.io/badge/Node.js-Express_5-339933?style=for-the-badge&logo=node.js&logoColor=white)](https://nodejs.org/)
[![MongoDB](https://img.shields.io/badge/MongoDB-Mongoose-47A248?style=for-the-badge&logo=mongodb&logoColor=white)](https://www.mongodb.com/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![Stripe](https://img.shields.io/badge/Stripe-Payments-635BFF?style=for-the-badge&logo=stripe&logoColor=white)](https://stripe.com/)

[Live Demo](#live-demo) • [Features](#features) • [Installation](#installation-and-setup) • [Report Bug](https://github.com/your-username/your-repository/issues)

</div>

---

## 📋 Overview

Designed with scalability, security, and usability in mind, this platform delivers a seamless online shopping experience for customers while equipping administrators with powerful tools to manage products, inventory, orders, returns, and revenue analytics in real time.

---

## 📑 Table of Contents

- [Features](#features)
- [Technology Stack](#technology-stack)
- [Project Structure](#project-structure)
- [Installation and Setup](#installation-and-setup)
- [Environment Variables](#environment-variables)
- [Running the Application](#running-the-application)
- [Payment Integration](#payment-integration)
- [Order & Return Workflows](#order--return-workflows)
- [Security](#security)
- [Screenshots](#screenshots)
- [Live Demo](#live-demo)
- [Future Enhancements](#future-enhancements)
- [Author](#author)

---

## ✨ Features

### 🛍️ User Features
- **Authentication & Profile:** Registration, login, secure JWT authentication, and profile management.
- **Product Discovery:** Browse, search, view detailed product pages, and filter by category.
- **Shopping Experience:** Add to cart, update item quantities, and manage a personal wishlist.
- **Checkout & Payments:** Secure checkout powered by Stripe with real-time payment verification.
- **Orders & Returns:** View order history, track live order status, cancel orders, and submit return requests.
- **Real-Time Alerts:** Instant notifications powered by Socket.IO and toast alerts.
- **Responsive UI:** Smooth, mobile-first interface built with Tailwind CSS and Framer Motion.

### 🛠️ Admin Features
- **Analytics Dashboard:** Interactive sales statistics, revenue monitoring, and charts (Recharts).
- **Catalog Management:** Full CRUD operations for products and categories with Cloudinary image uploads.
- **Inventory Control:** Real-time stock tracking and low-inventory oversight.
- **Order Management:** View customer orders and update fulfillment statuses seamlessly.
- **Return Processing:** Review, approve, or reject customer return requests.
- **User Management:** View and manage registered platform users.

### 💳 Payment & Technical Highlights
- Stripe payment gateway integration with automatic order creation upon verified payment.
- Robust payment failure handling and refund/return support.
- RESTful API architecture with **Zod** schema validation and **React Hook Form**.
- Global state management with **Zustand** and API handling via **Axios**.

---

## 🧰 Technology Stack

### Frontend
| Technology | Purpose |
| :--- | :--- |
| **React 19** | User Interface Development |
| **React Router** | Client-side Routing |
| **Tailwind CSS 4** | Styling & Responsive Design |
| **Zustand** | Global State Management |
| **Axios** | HTTP Requests & API Integration |
| **Framer Motion** | Animations & Transitions |
| **React Hook Form** | Form State Management |
| **Zod** | Schema Validation |
| **React Hot Toast** | Toast Notifications |
| **Lucide React** | Modern Icon Set |
| **Recharts** | Dashboard Analytics & Charts |
| **Socket.IO Client** | Real-time Notifications & Updates |
| **Stripe React** | Secure Payment Interface |

### Backend
| Technology | Purpose |
| :--- | :--- |
| **Node.js** | JavaScript Runtime |
| **Express.js 5** | Backend Web Framework |
| **MongoDB & Mongoose** | NoSQL Database & ODM |
| **JWT & Bcrypt.js** | Authentication & Password Hashing |
| **Cloudinary & Multer** | Cloud Image Storage & File Uploads |
| **Stripe** | Payment & Webhook Processing |
| **Socket.IO** | Real-time Bi-directional Communication |
| **Helmet & Rate Limit** | HTTP Security Headers & API Throttling |
| **Cookie Parser** | Secure Cookie Handling |
| **Morgan & Compression** | Request Logging & Response Compression |
| **Zod** | Request Payload Validation |

---
