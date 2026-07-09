// Firebase v9+ modular SDK imports
import { initializeApp, getApps } from "https://www.gstatic.com/firebasejs/9.22.0/firebase-app.js";
import { getAuth, GoogleAuthProvider, FacebookAuthProvider, onAuthStateChanged, signInWithPopup, signOut } from "https://www.gstatic.com/firebasejs/9.22.0/firebase-auth.js";
// import { getDatabase, ref, set, get } from "https://www.gstatic.com/firebasejs/9.22.0/firebase-database.js";
// import { getAnalytics } from "https://www.gstatic.com/firebasejs/9.22.0/firebase-analytics.js";
// import { syncFirebaseToLocal } from './firebase-db.js';

// Your web app's Firebase configuration (provided by user)
const firebaseConfig = {
    apiKey: "AIzaSyAQst1bcaAChvnw3uegIl_WNNXDvhyQGi8",
    authDomain: "geo-leo-math.firebaseapp.com",
    databaseURL: "https://geo-leo-math-default-rtdb.firebaseio.com",
    projectId: "geo-leo-math",
    storageBucket: "geo-leo-math.firebasestorage.app",
    messagingSenderId: "330423481080",
    appId: "1:330423481080:web:91146ac03d623a676a810d",
    measurementId: "G-RY8ZKENXNB"
};

// Initialize Firebase
// Ensure Firebase app is initialized only once
const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApps()[0];
const auth = getAuth(app);
// const db = getDatabase(app); // Database functionality removed
// const analytics = getAnalytics(app); // Analytics functionality removed

// A list of pages that require a user to be logged in.
const protectedPages = [
    'profile.html',
    'leaderboard.html',
    'settings.html',
    'achievements.html',
    'stages.html',
    'stage-view.html',
];

/**
 * Manages user authentication state changes, enforcing page access rules and
 * signaling to the application when it's safe to load user-specific data.
 */
onAuthStateChanged(auth, async (user) => {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';

    if (user) {
        // --- User is signed in ---
        console.log('User is signed in:', user.uid);
        setCurrentUserId(user.uid); // Update the user ID for data storage

        // Check if it's a new user by looking for local data.
        // If no username is stored for this user, it's their first time.
        const existingUsername = window.loadUserValue('geometryLeoUsername');
        const isNewUser = !existingUsername;

        if (isNewUser) {
            // This block will now only run once when the user's record is first created locally.
            console.log('New user detected. Saving initial profile info locally.');
            const username = user.displayName || 'นักเรียนGeometry';
            const avatarImage = user.photoURL || '';

            // Save to localStorage first so the app can use it immediately
            window.saveUserValue('geometryLeoUsername', username);
            window.saveUserValue('geometryLeoAvatarImage', avatarImage);
        }

        // If on the login page, redirect to the main dashboard
        if (currentPage === 'login.html') {
            window.location.href = 'index.html';
            return; // Return early to prevent dispatching events on a page we're leaving
        }

        // Signal to the rest of the application that authentication is complete
        console.log('Dispatching auth-ready event for signed-in user.');
        window.dispatchEvent(new CustomEvent('auth-ready', { detail: { user } }));

    } else {
        // --- User is signed out ---
        console.log('User is signed out.');

        // If the user is on a protected page, redirect them to the login page
        if (protectedPages.includes(currentPage)) {
            console.log(`Access denied for guest. Redirecting from ${currentPage} to login.html.`);
            // Do not set guest ID or dispatch auth-ready, just redirect.
            window.location.href = 'login.html';
            return; // Return early to prevent dispatching events on a page we're leaving
        }

        // Signal to the rest of the application that the user is a guest
        console.log('Dispatching auth-ready event for guest user.');
        window.setCurrentUserId('guest'); // Set user to guest only for non-protected pages
        window.dispatchEvent(new CustomEvent('auth-ready', { detail: { user: null } }));
    }
});

/**
 * ฟังก์ชันสำหรับเริ่มกระบวนการลงชื่อเข้าใช้ด้วย Google
 */
function signInWithGoogle() {
    const provider = new GoogleAuthProvider(); // Use modular provider
    signInWithPopup(auth, provider) // Use modular signInWithPopup
        .catch(error => {
            console.error("Google Sign-In Error:", error);
            alert(`เกิดข้อผิดพลาดในการลงชื่อเข้าใช้ด้วย Google: ${error.message}`);
        });
}

/**
 * ฟังก์ชันสำหรับเริ่มกระบวนการลงชื่อเข้าใช้ด้วย Facebook
 */
function signInWithFacebook() {
    const provider = new FacebookAuthProvider(); // Use modular provider
    signInWithPopup(auth, provider) // Use modular signInWithPopup
        .catch(error => {
            console.error("Facebook Sign-In Error:", error);
            alert(`เกิดข้อผิดพลาดในการลงชื่อเข้าใช้ด้วย Facebook: ${error.message}`);
        });
}

/**
 * ฟังก์ชันสำหรับลงชื่อออกจากระบบ
 */
function signOutUser() {
    signOut(auth) // Use modular signOut
        .then(() => {
            console.log('Sign-out successful.');
            // onAuthStateChanged จะจัดการเรื่องการ redirect ไปหน้า login เอง
        })
        .catch(error => {
            console.error("Sign-Out Error:", error);
        });
}

// Expose auth and sign-in/out functions globally for other scripts to access
window.auth = auth;
window.signInWithGoogle = signInWithGoogle;
window.signInWithFacebook = signInWithFacebook;
window.signOutUser = signOutUser;