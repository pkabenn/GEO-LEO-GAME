// import { getDatabase, ref, get, set, update } from "https://www.gstatic.com/firebasejs/9.22.0/firebase-database.js";

/**
 * Fetches all user data from Firebase and populates localStorage.
 * This function is now disabled as cloud functionality has been removed.
 * @param {string} userId - The UID of the currently logged-in user.
 */
export async function syncFirebaseToLocal(userId) {
    // Cloud sync functionality has been removed. This function does nothing.
    return;
}

/**
 * Saves a specific piece of local data back to Firebase using an efficient update.
 * This function is exposed on the window object to be called from non-module scripts.
 * @param {string} userId - The UID of the user.
 * @param {string} key - The base key from localStorage (e.g., 'geometryLeoGameState').
 * @param {any} data - The data to be saved.
 */
/* --- การบันทึกข้อมูลขึ้น Cloud ถูกปิดใช้งานชั่วคราว ---
 * function _syncLocalToFirebase(userId, key, data) {
 *     if (!userId || userId === 'guest') return;
 * 
 *     const db = getDatabase();
 *     const updates = {};
 * 
 *     switch (key) {
 *         case 'geometryLeoUsername':
 *             updates[`/users/${userId}/profile/username`] = data;
 *             break;
 *         case 'geometryLeoAvatarImage':
 *             updates[`/users/${userId}/profile/avatarImage`] = data;
 *             break;
 *         case 'geometryLeoGameState':
 *             const { points, level, exp, nextLevelExp, lastLogin, streakDays } = data;
 *             updates[`/users/${userId}/gameState`] = { points, level, exp, nextLevelExp };
 *             updates[`/users/${userId}/progress/lastLogin`] = lastLogin;
 *             updates[`/users/${userId}/progress/streakDays`] = streakDays;
 *             break;
 *         case 'completedStages':
 *             const stagesObject = data.reduce((obj, stageId) => ({ ...obj, [stageId]: true }), {});
 *             updates[`/users/${userId}/progress/completedStages`] = stagesObject;
 *             break;
 *         default:
 *             return; // Do not save unknown keys
 *     }
 * 
 *     if (Object.keys(updates).length > 0) {
 *         update(ref(db), updates)
 *             .catch(error => console.error(`Failed to save ${key} to Firebase:`, error));
 *     }
 * }
*/

// Expose the sync function to the global scope for script.js
// window._syncLocalToFirebase = _syncLocalToFirebase; // ปิดใช้งานการ export ฟังก์ชัน