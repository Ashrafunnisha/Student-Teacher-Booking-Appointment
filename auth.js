import { auth, db } from './firebase-config.js';
import { createUserWithEmailAndPassword, signInWithEmailAndPassword, onAuthStateChanged, signOut } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";
import { doc, setDoc, getDoc } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";
import Logger from './logger.js';

// DOM Elements
const loginForm = document.getElementById('login-form');
const registerForm = document.getElementById('register-form');
const loginTab = document.getElementById('login-tab');
const registerTab = document.getElementById('register-tab');

// Tab Switching
if (loginTab && registerTab) {
    loginTab.addEventListener('click', () => {
        loginTab.classList.add('active');
        registerTab.classList.remove('active');
        loginForm.classList.remove('hidden');
        registerForm.classList.add('hidden');
    });

    registerTab.addEventListener('click', () => {
        registerTab.classList.add('active');
        loginTab.classList.remove('active');
        registerForm.classList.remove('hidden');
        loginForm.classList.add('hidden');
    });
}

// Register
if (registerForm) {
    registerForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const name = document.getElementById('reg-name').value;
        const email = document.getElementById('reg-email').value;
        const password = document.getElementById('reg-password').value;
        const role = document.getElementById('reg-role').value;

        try {
            const userCredential = await createUserWithEmailAndPassword(auth, email, password);
            const user = userCredential.user;

            await setDoc(doc(db, "users", user.uid), {
                uid: user.uid,
                name: name,
                email: email,
                role: role,
                isApproved: role === 'student' ? false : true // Students need approval
            });

            Logger.info('User registered successfully', { uid: user.uid, role });
            alert('Registration successful! Please login.');
            // Switch to login tab
            loginTab.click();
        } catch (error) {
            Logger.error('Registration failed', error);
            if (error.code === 'auth/email-already-in-use') {
                alert("⚠️ Email Already Taken\n\nThis email is already registered. Please use a different email or try to login.");
            } else {
                alert("Registration Error: " + error.message);
            }
        }
    });
}

// Login
if (loginForm) {
    loginForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const email = document.getElementById('login-email').value;
        const password = document.getElementById('login-password').value;

        try {
            const userCredential = await signInWithEmailAndPassword(auth, email, password);
            const user = userCredential.user;

            // Fetch user role
            const userDoc = await getDoc(doc(db, "users", user.uid));
            if (userDoc.exists()) {
                const userData = userDoc.data();
                Logger.info('Login successful', { uid: user.uid, role: userData.role });

                if (userData.role === 'student' && !userData.isApproved) {
                    await signOut(auth);
                    alert('Your account is pending approval by Admin.');
                    return;
                }

                // Redirect based on role
                if (userData.role === 'admin') {
                    window.location.href = 'admin.html';
                } else if (userData.role === 'teacher') {
                    window.location.href = 'teacher.html';
                } else {
                    window.location.href = 'student.html';
                }
            } else {
                Logger.error('User document not found');
                alert('⚠️ Account Error\n\nYour login works, but your user profile is missing from the database.\n\nThis usually happens if registration was interrupted.\n\nPlease register a NEW account with a different email address.');
            }
        } catch (error) {
            Logger.error('Login failed', error);
            if (error.code === 'auth/invalid-credential' || error.code === 'auth/user-not-found' || error.code === 'auth/wrong-password') {
                alert("❌ Login Failed: Incorrect email or password.\n\nIf you don't have an account yet, please click the 'Register' tab to create one first.");
            } else {
                alert("Login Error: " + error.message);
            }
        }
    });
}

// Logout function (to be used in other pages)
export const logoutUser = async () => {
    try {
        await signOut(auth);
        window.location.href = 'index.html';
    } catch (error) {
        Logger.error('Logout failed', error);
    }
};
