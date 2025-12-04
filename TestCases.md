# Test Cases

## 1. Authentication
| ID | Test Case | Expected Result |
|---|---|---|
| AUTH-01 | Register as Student | User created, redirected to login/wait for approval. |
| AUTH-02 | Register as Teacher | (Admin only feature conceptually, but if public reg allowed: User created). |
| AUTH-03 | Login with invalid creds | Error message displayed. |
| AUTH-04 | Login as Admin | Redirected to Admin Dashboard. |
| AUTH-05 | Login as Teacher | Redirected to Teacher Dashboard. |
| AUTH-06 | Login as Student | Redirected to Student Dashboard. |

## 2. Admin Module
| ID | Test Case | Expected Result |
|---|---|---|
| ADM-01 | Add Teacher | Teacher appears in list. |
| ADM-02 | Update Teacher | Teacher details updated. |
| ADM-03 | Delete Teacher | Teacher removed from list. |
| ADM-04 | Approve Student | Student can now login. |

## 3. Teacher Module
| ID | Test Case | Expected Result |
|---|---|---|
| TCH-01 | View Appointments | List of pending/approved appointments shown. |
| TCH-02 | Approve Appointment | Status changes to 'Approved'. |
| TCH-03 | Cancel Appointment | Status changes to 'Cancelled'. |

## 4. Student Module
| ID | Test Case | Expected Result |
|---|---|---|
| STU-01 | Search Teacher | Correct teacher results displayed. |
| STU-02 | Book Appointment | Appointment request sent to teacher. |
| STU-03 | Send Message | Message appears in teacher's inbox. |
