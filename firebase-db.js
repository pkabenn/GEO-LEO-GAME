// Import Firestore functions instead of Realtime Database
import { getFirestore, doc, setDoc, getDoc } from "https://www.gstatic.com/firebasejs/9.22.0/firebase-firestore.js";

/**
 * Fetches user data from Firestore and populates localStorage.
 * @param {string} userId - The UID of the currently logged-in user.
 */
export async function syncFirestoreToLocal(userId) {
    if (!userId || userId === 'guest') return;

    const db = getFirestore();
    const userDocRef = doc(db, "users", userId);

    try {
        const docSnap = await getDoc(userDocRef);
        if (docSnap.exists()) {
            const data = docSnap.data();
            console.log("Syncing Firestore data to local storage:", data);

            // Sync profile data
            if (data.profile) {
                localStorage.setItem(`geometryLeoUsername_${userId}`, data.profile.username || '');
                localStorage.setItem(`geometryLeoAvatarImage_${userId}`, data.profile.avatarImage || '');
                localStorage.setItem(`geometryLeoUserEmail_${userId}`, data.profile.email || '');
                localStorage.setItem(`geometryLeoUserProvider_${userId}`, data.profile.provider || '');
            }

            // Sync game state and progress into a single local object
            const localGameState = {
                ...data.gameState,
                ...data.progress
            };
            if (data.gameState || data.progress) {
                localStorage.setItem(`geometryLeoGameState_${userId}`, JSON.stringify(localGameState));
            }

            // Sync completed stages
            if (data.progress && data.progress.completedStages) {
                const completedStagesArray = Object.keys(data.progress.completedStages);
                localStorage.setItem(`completedStages_${userId}`, JSON.stringify(completedStagesArray));
            }
        } else {
            console.log("No data for user in Firestore. A new record will be created on the first save.");
        }
    } catch (error) {
        console.error("Error syncing data from Firestore to local storage:", error);
    }
}

/**
 * Gathers all local data and saves it to the user's document in Firestore.
 * This function is designed to be called after any local data change.
 */
async function syncDataToFirestore() {
    const userId = window.getCurrentUserId();
    if (!userId || userId === 'guest') {
        return; // Don't save for guests
    }

    // Get the complete, structured data object from script.js
    const playerData = window.getPlayerCloudDataObject();
    if (!playerData) return;

    const db = getFirestore();
    const userDocRef = doc(db, "users", userId);

    try {
        // Use setDoc with merge: true to create or update the document
        await setDoc(userDocRef, playerData, { merge: true });
        console.log(`Successfully synced data for user ${userId} to Firestore.`);
    } catch (error) {
        console.error(`Failed to sync data to Firestore for user ${userId}:`, error);
    }
}

// Expose the sync-to-cloud function to the global scope for script.js
window.syncDataToFirestore = syncDataToFirestore;