# 📚 Student-Teacher Booking System (EduBook)

A modern, web-based application to facilitate appointment scheduling between students and teachers. Built with **HTML, CSS, JavaScript** and **Firebase**.

![EduBook Screenshot](https://via.placeholder.com/800x400?text=EduBook+Screenshot)

## ✨ Features

*   **👨‍🎓 Student Portal**:
    *   Register for an account (requires Admin approval).
    *   View available teachers.
    *   Book appointments.
    *   Check appointment status (Pending/Approved).
*   **👩‍🏫 Teacher Portal**:
    *   Register as a Teacher.
    *   View upcoming appointment requests.
    *   Approve or Reject appointments.
*   **🛡️ Admin Dashboard**:
    *   Approve new student registrations.
    *   Manage users and system settings.
*   **🔐 Security**:
    *   Secure Login/Signup using **Firebase Authentication**.
    *   Role-based access control (Student, Teacher, Admin).

---

## 🚀 How to Run the Project

### Prerequisites
*   A computer with **Python** installed (for the local server).
*   An active internet connection (for Firebase).

### Step-by-Step Guide

1.  **Clone or Download** this repository.
2.  **Configure Firebase** (If not already done):
    *   Open `js/firebase-config.js`.
    *   Add your own Firebase API keys (if you are forking this project).
3.  **Start the Server**:
    *   **Windows**: Double-click the **`start_server.bat`** file.
    *   **Mac/Linux**: Run `python3 start_server.py` in the terminal.
4.  **Open in Browser**:
    *   The application should open automatically at **`http://localhost:8000`**.
    *   *Note: Do not open `index.html` directly, or it will not work.*

---

## 📖 User Guide

### 1. Registration
*   Open the app and go to the **Register** tab.
*   Select your role: **Student** or **Teacher**.
*   Fill in your details and click Register.

### 2. Student Workflow
*   **Login** with your student account.
*   *Note: If your account is "Pending Approval", ask an Admin to approve it.*
*   Browse teachers and click **Book** to request an appointment.
*   Wait for the Teacher to approve it.

### 3. Teacher Workflow
*   **Login** with your teacher account.
*   You will see a list of appointment requests.
*   Click **Approve** to confirm the booking.

### 4. Admin Workflow
*   **Login** as an Admin.
*   Go to the "Pending Approvals" section to activate new student accounts.

---

## 🛠️ Technologies Used
*   **Frontend**: HTML5, CSS3 (Modern Dark Theme), JavaScript (ES6 Modules).
*   **Backend**: Firebase (Authentication & Firestore Database).
*   **Server**: Python SimpleHTTPRequestHandler (for local development).

---

## 📄 License
This project is open-source and available for educational purposes.


<img width="929" height="421" alt="image" src="https://github.com/user-attachments/assets/b637f8d7-877a-4297-8cb9-b6e0cd4d34cb" />

<img width="940" height="448" alt="image" src="https://github.com/user-attachments/assets/32d73ae3-84e4-47d8-8915-c87b5886f061" />

