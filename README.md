# 🏥 HealthCare AI — Smart Healthcare Platform

> An AI-powered, full-stack healthcare web application built for a hackathon. Features symptom-based AI diagnosis, smart doctor recommendations, appointment booking, and an admin dashboard — all with a premium glassmorphism UI.

---

## 🚀 Live Demo

| Role | Email | Password |
|------|-------|----------|
| 👤 Patient | user@gmail.com | user123 |
| 🛡️ Admin | admin@gmail.com | admin123 |

---

## ✨ Features

### 🤖 AI Health Assistant
- Describe symptoms → instant AI advice + doctor recommendation
- 10+ symptom categories: fever, headache, chest pain, skin rash, mental health, diabetes, eye, ENT, bone, child health
- Typing animation, quick suggestion chips, real-time doctor card shown on the side
- Click **Book Appointment** → doctor auto-fills in the booking form

### 📅 Appointment System
- Custom styled dark-theme doctor picker (10 specialists)
- Book with patient name, age, doctor, date & time
- View, and cancel appointments
- Auto-fill doctor name when coming from AI chat

### 🛡️ Admin Dashboard
- View all patient appointments in a table
- Live stats: total, unique patients, departments
- Search/filter by name, doctor, or department
- Delete appointments

### 🔐 Authentication
- JWT-based login with role-based routing
- Admin → Admin Dashboard | Patient → Home Dashboard
- Protected routes, session stored in localStorage

---

## 🛠️ Tech Stack

| Layer | Tech |
|-------|------|
| Frontend | React 19, React Router v7, Axios |
| Styling | Vanilla CSS (glassmorphism, animations) |
| Font | Plus Jakarta Sans, Inter (Google Fonts) |
| Backend | Node.js, Express.js |
| Database | MongoDB (Mongoose) |
| Auth | JWT (jsonwebtoken) |

---

## 🎨 Design System

- **Palette:** Deep space black `#05070f` + Indigo `#6366f1` + Violet `#8b5cf6` + Cyan `#06b6d4`
- **Style:** Glassmorphism cards, animated mesh gradient background
- **Buttons:** Animated gradient (color-shifts continuously)
- **Typography:** Plus Jakarta Sans — bold, modern, 900 weight headings

---

## 📁 Project Structure

```
healthcare_ai/
├── backend/
│   ├── routes/
│   │   ├── auth.js          # JWT login
│   │   ├── ai.js            # AI symptom matching + doctor list
│   │   └── appointments.js  # CRUD appointments
│   ├── models/
│   │   ├── user.js
│   │   └── appointment.js
│   ├── ai/
│   │   ├── knowledgeBase.js # RAG health topics
│   │   └── rag.js
│   ├── middleware/
│   │   └── authMiddleware.js
│   └── server.js
│
└── frontend/
    └── src/
        ├── pages/
        │   ├── Login.jsx
        │   ├── Dashboard.jsx
        │   ├── AiPage.jsx
        │   ├── AppointmentPage.jsx
        │   └── AdminDashboard.jsx
        ├── components/
        │   ├── Navbar.jsx
        │   ├── DoctorCard.jsx
        │   └── AppointmentCard.jsx
        ├── App.js
        └── index.css
```

---

## ⚙️ Installation & Setup

### 1. Clone Repository
```bash
git clone https://github.com/makhesh46/healthcare_ai.git
cd healthcare_ai
```

### 2. Backend Setup
```bash
cd backend
npm install
node server.js
# ✅ Runs on http://localhost:5000
```

### 3. Frontend Setup
```bash
cd frontend
npm install
npm start
# ✅ Runs on http://localhost:3000
```

> Make sure **MongoDB** is running locally (`mongodb://127.0.0.1:27017/healthcare_ai`)

---

## 🩺 Doctors Available

| Doctor | Specialty | Hours |
|--------|-----------|-------|
| Dr. Kumar | General Physician | 10 AM – 2 PM |
| Dr. Anitha | Pediatrics | 9 AM – 1 PM |
| Dr. Rajesh | Cardiology | 11 AM – 4 PM |
| Dr. Priya | Dermatology | 10 AM – 3 PM |
| Dr. Suresh | Neurology | 9 AM – 12 PM |
| Dr. Meena | Orthopedics | 1 PM – 5 PM |
| Dr. Arjun | Psychiatry | 10 AM – 4 PM |
| Dr. Lakshmi | Ophthalmology | 11 AM – 3 PM |
| Dr. Venkat | ENT | 9 AM – 1 PM |
| Dr. Divya | Endocrinology | 2 PM – 6 PM |

---

## 🚨 Emergency

Click the emergency banner or the **📞 108** button on any page to open the phone dialer directly.

---

## 👨‍💻 Author

**Mahesh** — GitHub: [@makhesh46](https://github.com/makhesh46)

---

*Built with ❤️ for Hackathon 2026*
