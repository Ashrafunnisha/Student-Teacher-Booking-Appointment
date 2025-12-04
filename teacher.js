import { auth, db } from './firebase-config.js';
import { signOut } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";
import { collection, getDocs, query, where, updateDoc, doc, orderBy } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";
import Logger from './logger.js';

let currentUser = null;

auth.onAuthStateChanged(user => {
    if (!user) {
        window.location.href = 'index.html';
    } else {
        currentUser = user;
        loadAppointments();
        loadMessages();
    }
});

document.getElementById('logout-btn').addEventListener('click', async () => {
    await signOut(auth);
    window.location.href = 'index.html';
});

async function loadAppointments() {
    if (!currentUser) return;

    // Requests
    const qRequests = query(
        collection(db, "appointments"),
        where("teacherId", "==", currentUser.uid),
        where("status", "==", "pending")
    );
    const requestsSnap = await getDocs(qRequests);
    const requestsContainer = document.getElementById('appointment-requests');

    if (requestsSnap.empty) {
        requestsContainer.innerHTML = '<p>No pending requests.</p>';
    } else {
        let html = '<table><thead><tr><th>Student</th><th>Date</th><th>Time</th><th>Purpose</th><th>Action</th></tr></thead><tbody>';
        requestsSnap.forEach((doc) => {
            const data = doc.data();
            html += `<tr>
                <td>${data.studentName || 'Unknown'}</td>
                <td>${data.date}</td>
                <td>${data.time}</td>
                <td>${data.purpose}</td>
                <td>
                    <button class="btn-primary" onclick="updateStatus('${doc.id}', 'approved')">Approve</button>
                    <button class="btn-danger" onclick="updateStatus('${doc.id}', 'cancelled')">Cancel</button>
                </td>
            </tr>`;
        });
        html += '</tbody></table>';
        requestsContainer.innerHTML = html;
    }

    // Upcoming
    const qUpcoming = query(
        collection(db, "appointments"),
        where("teacherId", "==", currentUser.uid),
        where("status", "==", "approved")
    );
    const upcomingSnap = await getDocs(qUpcoming);
    const upcomingContainer = document.getElementById('upcoming-appointments');

    if (upcomingSnap.empty) {
        upcomingContainer.innerHTML = '<p>No upcoming appointments.</p>';
    } else {
        let html = '<table><thead><tr><th>Student</th><th>Date</th><th>Time</th><th>Purpose</th></tr></thead><tbody>';
        upcomingSnap.forEach((doc) => {
            const data = doc.data();
            html += `<tr>
                <td>${data.studentName || 'Unknown'}</td>
                <td>${data.date}</td>
                <td>${data.time}</td>
                <td>${data.purpose}</td>
            </tr>`;
        });
        html += '</tbody></table>';
        upcomingContainer.innerHTML = html;
    }
}

async function loadMessages() {
    if (!currentUser) return;

    const q = query(
        collection(db, "messages"),
        where("receiverId", "==", currentUser.uid),
        orderBy("timestamp", "desc")
    );
    const snap = await getDocs(q);
    const container = document.getElementById('messages-list');

    if (snap.empty) {
        container.innerHTML = '<p>No messages.</p>';
        return;
    }

    let html = '<div class="flex flex-col gap-2">';
    snap.forEach((doc) => {
        const data = doc.data();
        html += `<div class="card" style="margin-bottom: 0.5rem; padding: 1rem;">
            <p><strong>From:</strong> ${data.senderName || 'Student'}</p>
            <p>${data.content}</p>
            <small>${new Date(data.timestamp.toDate()).toLocaleString()}</small>
        </div>`;
    });
    html += '</div>';
    container.innerHTML = html;
}

window.updateStatus = async (docId, status) => {
    try {
        await updateDoc(doc(db, "appointments", docId), {
            status: status
        });
        Logger.info('Appointment status updated', { docId, status });
        loadAppointments();
    } catch (error) {
        Logger.error('Error updating appointment', error);
    }
};
