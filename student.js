import { auth, db } from './firebase-config.js';
import { signOut } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";
import { collection, addDoc, getDocs, query, where, Timestamp, getDoc, doc } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";
import Logger from './logger.js';

let currentUser = null;
let currentUserName = '';

auth.onAuthStateChanged(async user => {
    if (!user) {
        window.location.href = 'index.html';
    } else {
        currentUser = user;
        // Fetch user name
        const userDoc = await getDoc(doc(db, "users", user.uid));
        if (userDoc.exists()) {
            currentUserName = userDoc.data().name;
        }
        loadMyAppointments();
        searchTeachers(''); // Load all initially
    }
});

document.getElementById('logout-btn').addEventListener('click', async () => {
    await signOut(auth);
    window.location.href = 'index.html';
});

// Search Teachers
document.getElementById('search-input').addEventListener('input', (e) => {
    searchTeachers(e.target.value.toLowerCase());
});

async function searchTeachers(term) {
    const q = query(collection(db, "users"), where("role", "==", "teacher"));
    const querySnapshot = await getDocs(q);
    const container = document.getElementById('teachers-results');

    let html = '<table><thead><tr><th>Name</th><th>Department</th><th>Subject</th><th>Action</th></tr></thead><tbody>';
    let found = false;

    querySnapshot.forEach((doc) => {
        const data = doc.data();
        if (term === '' || data.name.toLowerCase().includes(term) || data.department.toLowerCase().includes(term)) {
            found = true;
            html += `<tr>
                <td>${data.name}</td>
                <td>${data.department}</td>
                <td>${data.subject}</td>
                <td>
                    <button class="btn-primary" onclick="openBookingModal('${doc.id}', '${data.name}')">Book</button>
                    <button class="btn-secondary" onclick="openMessageModal('${doc.id}')">Message</button>
                </td>
            </tr>`;
        }
    });

    if (!found) {
        container.innerHTML = '<p>No teachers found.</p>';
        return;
    }

    html += '</tbody></table>';
    container.innerHTML = html;
}

// Booking Modal
window.openBookingModal = (teacherId, teacherName) => {
    document.getElementById('book-teacher-id').value = teacherId;
    document.getElementById('book-teacher-name').value = teacherName;
    document.getElementById('booking-modal').style.display = 'flex';
};

window.closeModal = () => {
    document.getElementById('booking-modal').style.display = 'none';
};

document.getElementById('booking-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const teacherId = document.getElementById('book-teacher-id').value;
    const teacherName = document.getElementById('book-teacher-name').value;
    const date = document.getElementById('book-date').value;
    const time = document.getElementById('book-time').value;
    const purpose = document.getElementById('book-purpose').value;

    try {
        await addDoc(collection(db, "appointments"), {
            studentId: currentUser.uid,
            studentName: currentUserName,
            teacherId: teacherId,
            teacherName: teacherName,
            date,
            time,
            purpose,
            status: 'pending',
            createdAt: Timestamp.now()
        });
        Logger.info('Appointment booked', { teacherId, date, time });
        alert('Appointment request sent!');
        closeModal();
        loadMyAppointments();
    } catch (error) {
        Logger.error('Error booking appointment', error);
        alert('Error booking appointment: ' + error.message);
    }
});

// Message Modal
window.openMessageModal = (teacherId) => {
    document.getElementById('msg-teacher-id').value = teacherId;
    document.getElementById('message-modal').style.display = 'flex';
};

window.closeMsgModal = () => {
    document.getElementById('message-modal').style.display = 'none';
};

document.getElementById('message-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const teacherId = document.getElementById('msg-teacher-id').value;
    const content = document.getElementById('msg-content').value;

    try {
        await addDoc(collection(db, "messages"), {
            senderId: currentUser.uid,
            senderName: currentUserName,
            receiverId: teacherId,
            content: content,
            timestamp: Timestamp.now()
        });
        Logger.info('Message sent', { teacherId });
        alert('Message sent!');
        closeMsgModal();
    } catch (error) {
        Logger.error('Error sending message', error);
        alert('Error sending message: ' + error.message);
    }
});

// My Appointments
async function loadMyAppointments() {
    if (!currentUser) return;

    const q = query(collection(db, "appointments"), where("studentId", "==", currentUser.uid));
    const querySnapshot = await getDocs(q);
    const container = document.getElementById('my-appointments');

    if (querySnapshot.empty) {
        container.innerHTML = '<p>No appointments yet.</p>';
        return;
    }

    let html = '<table><thead><tr><th>Teacher</th><th>Date</th><th>Time</th><th>Status</th></tr></thead><tbody>';
    querySnapshot.forEach((doc) => {
        const data = doc.data();
        let statusClass = '';
        if (data.status === 'pending') statusClass = 'status-pending';
        else if (data.status === 'approved') statusClass = 'status-approved';
        else statusClass = 'status-cancelled';

        html += `<tr>
            <td>${data.teacherName}</td>
            <td>${data.date}</td>
            <td>${data.time}</td>
            <td><span class="status-badge ${statusClass}">${data.status.toUpperCase()}</span></td>
        </tr>`;
    });
    html += '</tbody></table>';
    container.innerHTML = html;
}
