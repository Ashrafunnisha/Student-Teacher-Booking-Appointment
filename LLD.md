# Low-Level Design (LLD) Document

## 1. Database Schema (Firestore)

### 1.1 Users Collection (`users`)
| Field | Type | Description |
|---|---|---|
| `uid` | String | Unique User ID (from Auth) |
| `name` | String | Full Name |
| `email` | String | Email Address |
| `role` | String | 'admin', 'teacher', 'student' |
| `department` | String | (Teacher only) Department Name |
| `subject` | String | (Teacher only) Subject Name |
| `isApproved` | Boolean | (Student only) Approval status |

### 1.2 Appointments Collection (`appointments`)
| Field | Type | Description |
|---|---|---|
| `id` | String | Auto-generated ID |
| `studentId` | String | UID of the student |
| `teacherId` | String | UID of the teacher |
| `studentName` | String | Cached name of student |
| `teacherName` | String | Cached name of teacher |
| `date` | String | Appointment Date (YYYY-MM-DD) |
| `time` | String | Appointment Time (HH:MM) |
| `purpose` | String | Purpose of meeting |
| `status` | String | 'pending', 'approved', 'cancelled' |
| `createdAt` | Timestamp | Creation time |

### 1.3 Messages Collection (`messages`)
| Field | Type | Description |
|---|---|---|
| `id` | String | Auto-generated ID |
| `senderId` | String | UID of sender |
| `receiverId` | String | UID of receiver |
| `content` | String | Message text |
| `timestamp` | Timestamp | Time sent |

## 2. Module Specifications

### 2.1 Authentication Module (`auth.js`)
- `register(email, password, userData)`: Creates user in Firebase Auth and Firestore.
- `login(email, password)`: Authenticates user.
- `logout()`: Signs out user.
- `checkAuth()`: Monitors auth state and redirects.

### 2.2 Logger Module (`logger.js`)
- `log(level, message, data)`: Logs events to console (and potentially remote logging service).
- Levels: `INFO`, `WARN`, `ERROR`.

### 2.3 Admin Module (`admin.js`)
- `addTeacher(teacherData)`: Adds a new teacher document.
- `updateTeacher(teacherId, data)`: Updates teacher details.
- `deleteTeacher(teacherId)`: Removes teacher.
- `getPendingStudents()`: Fetches unapproved students.
- `approveStudent(studentId)`: Sets `isApproved` to true.

### 2.4 Teacher Module (`teacher.js`)
- `getAppointments(teacherId)`: Fetches appointments for the teacher.
- `updateAppointmentStatus(appointmentId, status)`: Approves or cancels appointment.
- `getMessages(teacherId)`: Fetches messages.

### 2.5 Student Module (`student.js`)
- `searchTeachers(query)`: Queries teachers collection.
- `bookAppointment(teacherId, dateTime, purpose)`: Creates appointment document.
- `sendMessage(teacherId, content)`: Creates message document.
