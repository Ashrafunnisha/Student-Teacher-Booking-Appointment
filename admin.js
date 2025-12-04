import { auth, db } from './firebase-config.js';
import { createUserWithEmailAndPassword, signOut } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";
import { collection, addDoc, getDocs, query, where, updateDoc, doc, deleteDoc, setDoc } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";
import Logger from './logger.js';

// Check Auth
auth.onAuthStateChanged(user => {
    if (!user) {
        window.location.href = 'index.html';
    }
    // In a real app, verify admin role here
});

document.getElementById('logout-btn').addEventListener('click', async () => {
    await signOut(auth);
    window.location.href = 'index.html';
});

// Add Teacher
document.getElementById('add-teacher-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const name = document.getElementById('teacher-name').value;
    const email = document.getElementById('teacher-email').value;
    const password = document.getElementById('teacher-password').value;
    const dept = document.getElementById('teacher-dept').value;
    const subject = document.getElementById('teacher-subject').value;

    try {
        // Note: Creating a secondary user while logged in is tricky in client-side Firebase Auth.
        // Usually this is done via Admin SDK on a server. 
        // For this prototype, we'll just create the Firestore document and assume the user 
        // can be created separately or we'd need a secondary app instance.
        // To keep it simple for the prototype, we will just add to Firestore 'users' collection
        // and let the user know they can't actually login unless we use a secondary app instance to create auth.
        // BUT, to make it functional, let's use a workaround or just mock the auth creation part if needed.
        // Actually, let's try to do it right: we can't create another user without logging out the current one in client SDK.
        // So we will just add the data to Firestore and 'pretend' the auth account exists for the demo, 
        // OR we instruct the admin to create the account. 
        // Better approach for prototype: Just add to Firestore. The teacher would need to 'register' themselves 
        // matching this email, or we just accept this limitation.

        // Let's just add to Firestore for now to show the data management.
        // In a real app -> Cloud Function.

        await addDoc(collection(db, "users"), {
            name,
            email,
            role: 'teacher',
            department: dept,
            subject: subject,
            uid: 'placeholder_' + Date.now() // Since we can't get real UID without creating auth user
        });

        Logger.info('Teacher added to database', { email });
        alert('Teacher added! (Note: In this prototype, Auth user is not created automatically. Teacher must register with this email or use a Cloud Function).');
        loadTeachers();
        e.target.reset();
    } catch (error) {
        Logger.error('Error adding teacher', error);
        alert('Error adding teacher: ' + error.message);
    }
});

// Load Pending Students
async function loadPendingStudents() {
    const q = query(collection(db, "users"), where("role", "==", "student"), where("isApproved", "==", false));
    const querySnapshot = await getDocs(q);
    const container = document.getElementById('pending-students-list');

    if (querySnapshot.empty) {
        container.innerHTML = '<p>No pending approvals.</p>';
        return;
    }

    let html = '<table><thead><tr><th>Name</th><th>Email</th><th>Action</th></tr></thead><tbody>';
    querySnapshot.forEach((doc) => {
        const data = doc.data();
        html += `<tr>
            <td>${data.name}</td>
            <td>${data.email}</td>
            <td><button class="btn-primary" onclick="approveStudent('${doc.id}')">Approve</button></td>
        </tr>`;
    });
    html += '</tbody></table>';
    container.innerHTML = html;
}

// Load Teachers
async function loadTeachers() {
    const q = query(collection(db, "users"), where("role", "==", "teacher"));
    const querySnapshot = await getDocs(q);
    const container = document.getElementById('teachers-list');

    if (querySnapshot.empty) {
        container.innerHTML = '<p>No teachers found.</p>';
        return;
    }

    let html = '<table><thead><tr><th>Name</th><th>Department</th><th>Subject</th><th>Action</th></tr></thead><tbody>';
    querySnapshot.forEach((doc) => {
        const data = doc.data();
        html += `<tr>
            <td>${data.name}</td>
            <td>${data.department}</td>
            <td>${data.subject}</td>
            <td><button class="btn-danger" onclick="deleteTeacher('${doc.id}')">Delete</button></td>
        </tr>`;
    });
    html += '</tbody></table>';
    container.innerHTML = html;
}

// Expose functions to window for onclick
window.approveStudent = async (docId) => {
    try {
        await updateDoc(doc(db, "users", docId), {
            isApproved: true
        });
        Logger.info('Student approved', { docId });
        loadPendingStudents();
    } catch (error) {
        Logger.error('Error approving student', error);
    }
};

window.deleteTeacher = async (docId) => {
    if (!confirm('Are you sure?')) return;
    try {
        await deleteDoc(doc(db, "users", docId));
        Logger.info('Teacher deleted', { docId });
        loadTeachers();
    } catch (error) {
        Logger.error('Error deleting teacher', error);
    }
};

// Initial Load
loadPendingStudents();
loadTeachers();
