# 🚀 CivicConnect
### 🏙️ Smart Citizen Engagement & Issue Reporting Platform

<p align="center">
  <img src="https://img.shields.io/badge/Node.js-18+-green?style=for-the-badge&logo=node.js" />
  <img src="https://img.shields.io/badge/Express.js-Backend-black?style=for-the-badge&logo=express" />
  <img src="https://img.shields.io/badge/MongoDB-Atlas-brightgreen?style=for-the-badge&logo=mongodb" />
  <img src="https://img.shields.io/badge/Firebase-Authentication-orange?style=for-the-badge&logo=firebase" />
  <img src="https://img.shields.io/badge/JWT-Secured-blue?style=for-the-badge&logo=jsonwebtokens" />
  <img src="https://img.shields.io/badge/Status-Production_Ready-success?style=for-the-badge" />
</p>

---

## 🌍 About CivicConnect

CivicConnect is a secure civic engagement backend system that allows:

- 📢 Citizens to report local issues
- 👍 Users to vote on issues
- 📣 Admins to post announcements
- 🏆 Users to earn participation points
- 👥 Role-based user management

This backend is built with:

- Node.js
- Express.js
- MongoDB Atlas
- Firebase Admin SDK

---

# ✨ Core Features

## 👤 User Management
- Create new users
- Default role: `citizen`
- Update user role
- Enable/Disable users
- District filtering
- Points system

## 📝 Reports System
- Add new issue reports
- View all reports
- View single report
- Update report status
- Vote on reports
- Delete reports
- Filter reports by district
- View personal reports

## 📢 Announcement System
- Post announcements
- Fetch all announcements

## 🔐 Security
- Firebase ID Token verification
- Protected routes using middleware
- Secure MongoDB Atlas connection

---

# 🏗️ Tech Stack

| Technology | Purpose |
|------------|----------|
| Node.js | Backend Runtime |
| Express.js | API Framework |
| MongoDB Atlas | Database |
| Firebase Admin | Authentication |
| CORS | Cross-Origin Support |
| Dotenv | Environment Variables |

---

# 📂 Project Structure

```
CivicConnect/
│
├── server.js
├── package.json
├── .env
└── README.md
```

---

# 🔐 Environment Variables

Create a `.env` file:

```env
PORT=3000
DB_USER=your_mongodb_username
DB_PASS=your_mongodb_password
FB_SERVICE_KEY=your_base64_encoded_firebase_service_key
```

---

# 🚀 Installation Guide

## 1️⃣ Clone Repository

```bash
git clone https://github.com/utsho0002/CivicConnect-Backend.git
cd civicconnect
```

## 2️⃣ Install Dependencies

```bash
npm install
```

## 3️⃣ Start Server

```bash
node server.js
```

Server runs on:

```
http://localhost:3000
```

---

# 📡 API Endpoints

---

## 👤 Users

### ➤ Create User
```
POST /users
```

### ➤ Get All Users
```
GET /users
```

### ➤ Get User By Email
```
GET /users/:email
```

### ➤ Get User Role
```
GET /users/role/:email
```

### ➤ Update User Status
```
PATCH /users/status/:id
```

### ➤ Update User Role
```
PATCH /update/user/role?email=example@email.com&role=admin
```

### ➤ Update User Points
```
PATCH /users/update-points/:email
```

---

## 📝 Reports

### ➤ Add Report
```
POST /reports
```

### ➤ Get All Reports
```
GET /all-report
```

### ➤ Get Single Report
```
GET /dashboard/report/:id
```

### ➤ Update Report
```
PATCH /dashboard/report/:id
```

### ➤ Update Vote
```
PATCH /dashboard/vote/:id
```

### ➤ Delete Report
```
DELETE /report/:id
```

### ➤ Get My Reports
```
GET /my-reports/:email
```

### ➤ Get Reports by District
```
GET /reports/district/:district
```

---

## 📢 Announcements

### ➤ Create Announcement
```
POST /announcements
```

### ➤ Get All Announcements
```
GET /announcements
```

---

# 🔐 Authentication Flow

```
User Login (Frontend)
        ↓
Firebase Authentication
        ↓
ID Token Generated
        ↓
Token Sent in Header:
Authorization: Bearer <token>
        ↓
verifyFBToken Middleware
        ↓
Access Granted
```

---

# 🗄️ Database Collections

- users
- reports
- announcements

---

# 🌟 Future Improvements

- Role-based middleware enforcement
- Admin dashboard analytics
- Leaderboard system
- Real-time notifications
- AI-based issue classification
- Map-based tracking system

---

# 👨‍💻 Developer

**Utsho Paul**  
CSE Student | Data Structures Enthusiast | ML Research Explorer  
Bangladesh 🇧🇩  

---

# 📜 License

This project is licensed under the MIT License.

---

# ⭐ Show Your Support

If you like this project:

- ⭐ Star the repository
- 🍴 Fork it
- 🚀 Contribute

---

<p align="center">
  Made with ❤️ by Utsho Paul
</p>
