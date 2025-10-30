# 📘 Learning Management System (LMS)

A full-featured **Learning Management System (LMS)** built using the **MERN stack (MongoDB, Express, React, Node.js)**.  
This platform allows instructors to create and manage courses, and students to enroll, learn, and track progress — all within a modern, responsive web application.  
No third-party APIs are used — all logic, data handling, and storage are implemented from scratch.

---

## 🚀 Features

### 👩‍🏫 Instructor
- Create, update, and delete courses  
- Upload course materials (videos, PDFs, etc.)  
- Add lessons, quizzes, and assignments  
- Track enrolled students  

### 🎓 Student
- Register, log in, and enroll in available courses  
- View course content and progress  
- Take quizzes and submit assignments  
- Receive completion certificates  

### 🧑‍💼 Admin
- Manage all users and courses  
- View platform statistics (total users, courses, enrollments)  
- Handle reports and course moderation  

### ⚙️ General
- Secure **JWT authentication**  
- **Mongoose models** for users, courses, lessons, and enrollments  
- **Protected routes** and role-based authorization  
- **Fully responsive UI** with modern design  
- **No external API** — all backend functionality is self-built  

---

## 🧩 Tech Stack

**Frontend:**  
- React.js  
- React Router  
- Tailwind CSS  

**Backend:**  
- Node.js  
- Express.js  
- MongoDB + Mongoose ORM  
- JWT for authentication  
- bcrypt for password hashing  

---

## 🛠️ Installation & Setup

### 1. Clone the repository
```bash
git clone https://github.com/yourusername/lms-mern.git
cd lms-mern
