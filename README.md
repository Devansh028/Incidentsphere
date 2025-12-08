![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=node.js&logoColor=white)
![Express.js](https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-47A248?style=for-the-badge&logo=mongodb&logoColor=white)
![Cloudinary](https://img.shields.io/badge/Cloudinary-4285F4?style=for-the-badge&logo=cloudinary&logoColor=white)
![JWT](https://img.shields.io/badge/JWT-000000?style=for-the-badge&logo=jsonwebtokens&logoColor=white)
![Swagger](https://img.shields.io/badge/Swagger-85EA2D?style=for-the-badge&logo=swagger&logoColor=black)
![Multer](https://img.shields.io/badge/Multer-430098?style=for-the-badge&logo=multer&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)

# 🚨 IncidentSphere – Incident Management Backend (Node.js + Express + MongoDB)

IncidentSphere is a **production-grade Incident Management System backend** designed for role-based workflows involving **Users, Engineers, and Admins**.  
The system handles incidents, assignment workflows, evidence uploads, comments, Cloudinary file storage, and provides fully documented APIs via Swagger.

---

## 🚀 Features

### 🔐 Authentication & Authorization

- JWT-based authentication
- Role-based access (`user`, `engineer`, `admin`)
- Secure route protection middleware

### 📝 Incident Management

- Create incidents
- Update incidents (creator/admin)
- Paginated incident listing for admin/engineers
- View single incidents
- Status workflow
  - `open`
  - `in-progress`
  - `resolved`
  - `closed`

### 👷 Engineer / Admin Workflows

- Assign incidents to engineers (admin only)
- Engineers can update incident status
- Automatic lifecycle control

### 📎 Evidence Upload System

- Upload images/videos/PDFs as incident evidence
- Cloudinary storage
- Auto-generated thumbnails
- Delete evidence (Cloudinary + database sync)

### 💬 Comment System

- Add comments to incidents
- Retrieve full comment thread

### 📘 API Documentation

- Live Swagger docs at:  
  **http://localhost:5000/api-docs**

### 📄 Pagination Support

- `/api/incidents?page=1&limit=10`

---

## 🛠 Tech Stack

| Layer     | Technology         |
| --------- | ------------------ |
| Runtime   | Node.js            |
| Framework | Express.js         |
| Database  | MongoDB + Mongoose |
| Auth      | JWT                |
| Storage   | Cloudinary         |
| API Docs  | Swagger + OpenAPI  |
| Uploads   | Multer             |
| Security  | RBAC Middleware    |

---

## 📁 Folder Structure

project/
│── server.js
│── .env
│── package.json
│
├── config/
│ ├── cloudinary.js
│ ├── swagger.js
│
├── controllers/
│ ├── authController.js
│ ├── incidentController.js
│ ├── commentController.js
│
├── middleware/
│ ├── authMiddleware.js
│ ├── roleMiddleware.js
│ ├── uploadMiddleware.js
│
├── models/
│ ├── User.js
│ ├── Incident.js
│ ├── Comment.js
│
└── routes/
├── authRoutes.js
├── incidentRoutes.js
├── commentRoutes.js

---

## ⚙️ Installation & Setup

### 1️⃣ Clone the repository

```bash
git clone https://github.com/Devansh028/incidentsphere.git
cd incidentsphere

2️⃣ Install dependencies

npm install

3️⃣ Create .env file

PORT=5000
MONGO_URI=your_mongo_uri
JWT_SECRET=your_jwt_secret

# Cloudinary credentials
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret

4️⃣ Start the server

npm start

Server will run on:

http://localhost:5000

Swagger docs:

http://localhost:5000/api-docs

---

## 📬 Postman Collection (For Testing APIs)

To easily test all APIs (Auth, Incidents, Evidence Upload, Comments), you can import the ready-made Postman files included with this project.

### 📁 Postman Folder Structure

postman/
│── IncidentSphere-Full.postman_collection.json
│── IncidentSphere.postman_environment.json


### 🚀 1. Import the API Collection
This collection contains:
- Authentication (Register, Login)
- Full Incident Workflow
- Pagination
- Comment System
- Evidence Upload (Cloudinary)
- Delete Evidence
- Status Updates
- Assign Engineer
- Auto Token Handling

📥 **Download Collection:**
👉 `postman/IncidentSphere-Full.postman_collection.json`

---

### 🚀 2. Import the Environment File
Environment contains variables:
- `token` (auto-saved after login)
- `incidentId`
- `engineerId`
- `publicId`

📥 **Download Environment:**
👉 `postman/IncidentSphere.postman_environment.json`

---

### 🔐 Auto-Token Setup
When you call **Auth → Login**, Postman automatically saves:

{{token}} = accessToken

This means every secured request will automatically send:

Authorization: Bearer {{token}}

No manual copy-paste needed.

---

### 📸 Evidence Upload Support
The Postman collection supports:
- File upload using multipart/form-data
- Works with Cloudinary
- Auto thumbnail generation

To upload evidence:
1. Open "Evidence → Upload Evidence"
2. Click "Select File"
3. Choose image/video/pdf
4. Send

---

Now your API testing workflow is **100% automated and professional**.



🔗 API Endpoints Summary
🔵 Auth Routes

| Method | Endpoint             | Description       |
| ------ | -------------------- | ----------------- |
| POST   | `/api/auth/register` | Register new user |
| POST   | `/api/auth/login`    | Login + get token |

🔵 Incident Routes

| Method | Endpoint                                        | Role           | Description                   |
| ------ | ----------------------------------------------- | -------------- | ----------------------------- |
| POST   | `/api/incidents`                                | user/admin     | Create incident               |
| GET    | `/api/incidents/my`                             | user           | User's incidents              |
| GET    | `/api/incidents`                                | engineer/admin | Get all incidents (paginated) |
| GET    | `/api/incidents/:id`                            | all roles      | Get incident                  |
| PUT    | `/api/incidents/:id`                            | creator/admin  | Update incident               |
| PATCH  | `/api/incidents/:id/status`                     | engineer/admin | Update status                 |
| PATCH  | `/api/incidents/:id/assign`                     | admin          | Assign engineer               |
| POST   | `/api/incidents/:id/evidence`                   | engineer/admin | Upload evidence               |
| DELETE | `/api/incidents/:incidentId/evidence/:publicId` | engineer/admin | Delete evidence               |

🔵 Comment Routes

| Method | Endpoint                    | Description  |
| ------ | --------------------------- | ------------ |
| POST   | `/api/comments/:incidentId` | Add comment  |
| GET    | `/api/comments/:incidentId` | Get comments |


📘 Swagger Documentation

Once the server is running, open:

👉 http://localhost:5000/api-docs

You will see:

All documented routes

API body examples

Interactive "Try It Out" feature

🧪 Testing

Use:

Postman

Swagger UI

Thunder Client

All protected routes require:

Authorization: Bearer <token>

📦 Deployment Guide (Optional)

Backend Hosting Options:

Render

Railway

Cyclic

AWS EC2 (advanced)

Storage:

Cloudinary (already integrated)

DB:

MongoDB Atlas

❤️ About This Project

IncidentSphere is designed as a real-world backend system that demonstrates:

Secure authentication

RBAC (Role Based Access Control)

File storage handling

Backend architecture

API documentation

Error handling

Clean express routing

Perfect for:

Resume

Industrial training

MERN stack interviews

Portfolio projects

📜 License

This project is open-source. Feel free to use and modify.
```
