# 🌸 BloomInvites

BloomInvites is a full-stack web application for creating **eco-friendly, plantable wedding invitations**.  
Users can browse designs, customize invites, and manage their accounts securely.

---

## 🚀 Tech Stack

### Frontend
- React (Vite)
- Tailwind CSS
- Shadcn/UI
- Framer Motion
- React Router
- Lucide Icons

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- bcrypt

---

## ✨ Features

- 🌿 Beautiful eco-friendly UI
- 🔐 User authentication (Sign Up / Sign In)
- 📱 Fully responsive design (Mobile, Tablet & Desktop)
- 🧠 JWT-based authentication
- 📦 MongoDB database
- ⚡ Fast frontend with Vite
- 🎨 Smooth animations with Framer Motion

---

## 🛠️ Setup Instructions

### 1️⃣ Clone the Repository
```bash
git clone https://github.com/your-username/BloomInvites.git
cd BloomInvites
````

---

### 2️⃣ Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

Frontend runs on:

```
http://localhost:5173
```

---

### 3️⃣ Backend Setup

```bash
cd new_backend
npm install
```

Create a `.env` file inside `new_backend`:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

Run backend:

```bash
npm run dev
```

Backend runs on:

```
http://localhost:5000
```

---

## 🔑 Authentication Flow

* User signs up / logs in
* JWT token is returned
* Token & user info stored in `localStorage`
* Navbar shows **single-letter user initial**
* Protected routes handled via auth state

---

## 🚧 Future Enhancements

* 🛒 Order management
* 💳 Payment gateway
* 🎨 Invite editor
* 🌍 Deployment

---

