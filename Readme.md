
# Atmos – Real-Time Team Wellness Monitor 🟢

> **"A healthy team is a productive team."**

**Atmos** is a robust, full-stack MERN application designed to monitor team morale in real-time. Unlike traditional feedback forms, Atmos focuses on instantaneous, anonymous pulse checks and peer-to-peer appreciation to foster a positive work culture.

**Built entirely by [Your Name] for the [Course Name] Project.**

## 🚀 Key Features (My Implementation)

### 1.Real-Time Pulse Check System
- **Anonymous Submissions**: Employees can submit a "Light", "Good", or "Heavy" workload status.
- **Live Socket Updates**: The manager dashboard updates instantly without refreshing.
- **Aggregation**: Backend uses MongoDB Aggregation Pipelines to categorize pulse data dynamically.

### 2. The Kudos Board ❤️
- **Instant Gratification**: Team members can send anonymous "Kudos" to appreciate peers.
- **Broadcast Events**: Uses `socket.io` to broadcast appreciation to the entire organization in real-time.

### 3. Anonymous Q&A ❓
- **Safe Communication**: A dedicated channel for asking tough questions anonymously.
- **Manager Visibility**: Managers see questions immediately as they come in.

### 4. Interactive Manager Dashboard 📊
- **Visual Analytics**: Live Donut charts visualizing team workload distribution.
- **Real-Time Feeds**: Scrolling feeds for Kudos and Questions powered by specific socket events (`kudos_submitted`, `question_submitted`).

## 🛠️ Tech Stack & Architecture

- **Frontend**: React.js, Tailwind CSS, Vite, ApexCharts
- **Backend**: Node.js, Express.js
- **Database**: MongoDB (with Mongoose Schemas)
- **Real-Time Engine**: Socket.io (v4)
- **Security**: JWT Authentication, HttpOnly Cookies (concept), Environment-based Configuration.

## ⚙️ Configuration & Security

This project uses a **12-Factor App methodology**. All configuration is separated from code.

**Required Environment Variables (`server/.env`):**
```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/atmos_db
JWT_SECRET=YOUR_SECURE_SECRET
CLIENT_URL=http://localhost:5173
```

**Client Configuration (`client/.env`):**
```env
VITE_API_BASE_URL=http://localhost:5000
```

## 🚀 How to Run (Development)

1. **Install Dependencies** (Root & Client)
   ```bash
   npm install
   cd client && npm install
   ```

2. **Start the Application** (Concurrent Mode)
   ```bash
   # From the root directory
   npm run dev
   ```
   *This starts both the Backend (Port 5000) and Frontend (Port 5173).*

3. **Access the App**
   - Employee Portal: `http://localhost:5173/wellness`
   - Manager Dashboard: `http://localhost:5173/admin/dashboard`

## 👨‍💻 Author's Note / Viva Defense

This project demonstrates my understanding of:
- **Asynchronous Javascript**: Handling real-time streams with Promises and Observables (Socket.io).
- **State Management**: Using React Context API and Redux Toolkit.
- **Database Design**: Schema design for scalable feedback storage.
- **API Security**: Middleware protection (`Protect`) and CORS policies.

---
 Runkana Ramya
*© 2026 Atmos Project. All Rights Reserved.*
