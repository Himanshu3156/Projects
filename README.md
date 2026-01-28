# Imagify - AI Text-to-Image Generator

Imagify is a modern web application that allows users to generate stunning images from text prompts using AI. Built with a powerful stack including React, Node.js, and MongoDB, it features a seamless user experience, credit-based image generation, and integrated payments.

## 🚀 Features

- **AI Image Generation**: Convert text prompts into high-quality images using the ClipDrop API.
- **Credit System**: Users have a credit balance that is deducted for each image generated.
- **Razorpay Integration**: Purchase additional credits through a secure payment gateway.
- **User Authentication**: Secure signup and login functionality with JWT.
- **Responsive Design**: Fully responsive UI/UX for a great experience on all devices.

## 🛠️ Tech Stack

- **Frontend**: React.js, Vite, Tailwind CSS, Framer Motion
- **Backend**: Node.js, Express.js
- **Database**: MongoDB (Mongoose)
- **Payment Gateway**: Razorpay
- **AI Engine**: ClipDrop API (Stability AI)
- **Authentication**: JWT, Bcrypt

## 📋 Prerequisites

Before you begin, ensure you have the following installed:
- [Node.js](https://nodejs.org/) (v16+)
- [MongoDB](https://www.mongodb.com/) (Local or Atlas)
- [Razorpay Account](https://razorpay.com/) (for payments)
- [ClipDrop API Key](https://clipdrop.co/apis) (for image generation)

## ⚙️ Setup & Installation

### 1. Clone the Repository
```bash
git clone https://github.com/YOUR_GITHUB_USERNAME/imagify.git
cd imagify
```

### 2. Backend Setup
1. Navigate to the server directory:
   ```bash
   cd server
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file in the `server` folder and add:
   ```env
   PORT=4000
   MONGODB_URI=your_mongodb_uri
   JWT_SECRET=your_jwt_secret
   CLIPDROP_API=your_clipdrop_api_key
   RAZORPAY_KEY_ID=your_razorpay_key_id
   RAZORPAY_KEY_SECRET=your_razorpay_key_secret
   CURRENCY=INR
   ```
4. Start the server:
   ```bash
   npm run server
   ```

### 3. Frontend Setup
1. Navigate to the client directory:
   ```bash
   cd ../client
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file in the `client` folder and add:
   ```env
   VITE_BACKEND_URL=http://localhost:4000
   ```
4. Start the frontend:
   ```bash
   npm run dev
   ```

## 📄 License

This project is licensed under the ISC License.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.
