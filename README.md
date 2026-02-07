# Task Management System – Software Engineering Assessment

## 📌 Overview
This is a full-stack Task Management System built as part of a Software Engineering Assessment.  
The application allows users to register, log in, and manage their personal tasks securely.

The project follows **Track A: Full-Stack Engineer**, including:
- Backend API using **Node.js + TypeScript + Prisma**
- Web Frontend using **React + TypeScript**

---

## 🛠 Tech Stack

### Backend
- Node.js
- TypeScript
- Express.js
- Prisma ORM
- SQLite Database
- JWT Authentication
- bcrypt for password hashing

### Frontend
- React
- TypeScript
- Vite
- Axios
- CSS

---

## 🔐 Authentication Features
- User Registration
- User Login
- JWT-based authentication
- Protected routes using access tokens
- Password hashing using bcrypt

---

## ✅ Task Management Features
- Create tasks
- View tasks
- Update tasks
- Delete tasks
- Tasks are linked to the logged-in user

---

## 📂 Project Structure

task-management-system/
│
├── backend/
│ ├── prisma/
│ │ ├── schema.prisma
│ │ └── dev.db
│ ├── src/
│ │ ├── controllers/
│ │ ├── routes/
│ │ ├── middlewares/
│ │ ├── utils/
│ │ ├── app.ts
│ │ └── server.ts
│ └── .env
│
├── frontend/
│ ├── src/
│ │ ├── pages/
│ │ ├── services/
│ │ ├── App.tsx
│ │ └── main.tsx
│ └── vite.config.ts
│
└── README.md

---

## ⚙️ Environment Variables

Create a `.env` file inside the `backend` folder:


---

## ▶️ How to Run the Project

### Backend Setup
```bash
cd backend
npm install
npx prisma generate
npx prisma migrate dev
npm run dev
http://localhost:5000


Frontend Setup
cd frontend
npm install
npm run dev


Frontend will run on:

http://localhost:5173

API Endpoints
Authentication

POST /auth/register

POST /auth/login

Tasks

GET /tasks

POST /tasks

PATCH /tasks/:id

DELETE /tasks/:id

⚠️ Notes & Limitations

Due to time constraints:

Refresh token functionality is partially implemented

Pagination, filtering, and search features are basic

UI design is kept minimal with focus on functionality

However, core authentication, authorization, and task CRUD operations are fully functional end-to-end.

👩‍💻 Author

Kashish Kamra
