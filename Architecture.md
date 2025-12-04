# System Architecture Document

## 1. System Architecture Diagram

The following diagram illustrates the high-level architecture of the Student-Teacher Booking Appointment System.

```mermaid
graph TD
    User[User (Student/Teacher/Admin)] -->|HTTPS| WebApp[Web Application (HTML/CSS/JS)]
    WebApp -->|Authentication| FirebaseAuth[Firebase Authentication]
    WebApp -->|Data Storage| Firestore[Cloud Firestore Database]
    WebApp -->|Hosting| Hosting[Hosting (Local/Cloud)]
    
    subgraph "Client Side"
        WebApp
        Logger[Logger Module]
        AuthModule[Auth Module]
        UI[UI Components]
        WebApp --> Logger
        WebApp --> AuthModule
        WebApp --> UI
    end

    subgraph "Backend / Cloud (Firebase)"
        FirebaseAuth
        Firestore
    end
```

## 2. Wireframes

### 2.1 Login / Register Page
- **Header**: App Logo and Title.
- **Body**: 
  - Tabs for "Login" and "Register".
  - **Login Form**: Email, Password, Login Button.
  - **Register Form**: Name, Email, Password, Role Selection (Student/Teacher), Department (for Teachers), Subject (for Teachers), Register Button.
- **Footer**: Copyright info.

### 2.2 Admin Dashboard
- **Header**: Navigation Bar (Home, Manage Teachers, Approve Students, Logout).
- **Body**:
  - **Add Teacher Section**: Form to input Teacher Name, Department, Subject.
  - **Teacher List**: Table showing existing teachers with Update/Delete options.
  - **Pending Approvals**: List of students waiting for registration approval.

### 2.3 Teacher Dashboard
- **Header**: Navigation Bar (Home, Appointments, Messages, Logout).
- **Body**:
  - **Appointment Requests**: List of pending appointments with Approve/Cancel buttons.
  - **Upcoming Appointments**: List of approved appointments.
  - **Messages**: Inbox for messages from students.

### 2.4 Student Dashboard
- **Header**: Navigation Bar (Home, Search Teachers, My Appointments, Logout).
- **Body**:
  - **Search Section**: Search bar to find teachers by name or department.
  - **Teacher List**: Results showing teacher details and "Book Appointment" button.
  - **Booking Modal**: Date and Time picker, Purpose input.
  - **My Appointments**: Status of booked appointments.
