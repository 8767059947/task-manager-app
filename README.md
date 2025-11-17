# 📝 Task Manager Application  
A full-stack task management application built with **React (Vite)**, **Node.js + Express**, **TypeScript**, **MongoDB**, and **JWT Authentication**.

Users can register, log in, create tasks, update tasks, mark tasks as completed, and delete them — all securely with JWT-protected APIs.

---

## 🚀 Features

### 🔐 Authentication
- User Registration  
- Secure Login with JWT  
- Token-based protected routes  
- Logout functionality  

### 🗂 Task Management
- Create a new task  
- Edit task title  
- Mark as completed / pending  
- Delete task  
- Each user sees **only their tasks**  
- Full CRUD functionality  

### 🎨 Frontend
- React + Vite  
- TailwindCSS Dark UI  
- React Hook Form  
- Global Context for Auth & Tasks  
- Protected Routes  
- Modern UI Components  

### 🛠 Backend
- Node.js + Express  
- MongoDB + Mongoose  
- JWT Authentication  
- Secure password hashing (bcrypt)  
- Validation + Error handling  

---

## 📁 Folder Structure

project/
│
├── client/ # React frontend
│ ├── src/
│ ├── public/
│ └── vite.config.ts
│
├── server/ # Backend (Express + TS)
│ ├── controllers/
│ ├── models/
│ ├── routes/
│ ├── middlewares/
│ ├── index.ts
│ └── tsconfig.json
│
└── README.md

yaml
Copy code

---

## 🛠️ Tech Stack

### Frontend:
- React (Vite)
- TailwindCSS
- React Hook Form
- Axios
- TypeScript

### Backend:
- Node.js + Express
- TypeScript
- MongoDB + Mongoose
- JWT Authentication
- bcryptjs

---

## ⚙️ Installation & Setup

### Clone Repository
```bash
git clone https://github.com/your-username/task-manager.git
cd task-manager
📦 Backend Setup
Go to server folder
bash
Copy code
cd server
Install dependencies
bash
Copy code
npm install
Environment Variables
Create a .env file inside server/:

ini
Copy code
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
PORT=5000
Run backend
bash
Copy code
npm run dev
💻 Frontend Setup
Go to client folder
bash
Copy code
cd ../client
Install dependencies
bash
Copy code
npm install
Environment Variables
Create .env inside client/:

bash
Copy code
VITE_API_URL=http://localhost:5000/api
Run frontend
bash
Copy code
npm run dev
🔐 API Endpoints
Auth Routes
Method	Endpoint	Description
POST	/api/auth/register	Register new user
POST	/api/auth/login	Login user & return JWT

Task Routes
Method	Endpoint	Description
GET	/api/tasks	Get logged-in user's tasks
POST	/api/tasks	Create a task
PUT	/api/tasks/:id	Update a task
DELETE	/api/tasks/:id	Delete a task

🧪 Testing (Optional)
Jest + Supertest (backend)

React Testing Library (frontend)

🚀 Deployment (Optional)
Backend:
Deploy on:

Render

Railway

Fly.io

Frontend:
Deploy on:

Vercel

Netlify

📸 Screenshots (Optional)
Add screenshots of UI pages here.

🤝 Contributing
Pull requests are welcome. For major changes, please open an issue first.

📜 License
This project is licensed under the MIT License.
