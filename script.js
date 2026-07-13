﻿let currentUserId = 'guest'; // Start as guest, auth.js will update this.

function getCurrentUserId() {
    return currentUserId;
}

function setCurrentUserId(userId) {
    currentUserId = userId || 'guest';
    localStorage.setItem('geometryLeoCurrentUser', currentUserId);
}

function loginUser(userId) {
    setCurrentUserId(userId);
}

function userStorageKey(key) {
    return `${key}_${getCurrentUserId()}`;
}

function loadUserValue(key, fallback = '') {
    return localStorage.getItem(userStorageKey(key)) ?? fallback;
}

function saveUserValue(key, value) {
    // Do not save any data for guest users.
    if (getCurrentUserId() === 'guest') {
        return;
    }
    localStorage.setItem(userStorageKey(key), value);
    // Trigger cloud sync after local save.
    // A debounce mechanism could optimize this in the future.
    if (window.syncDataToFirestore) {
        window.syncDataToFirestore();
    }
}

function loadJsonStorage(key, fallback = null) {
    // If the current user is a guest, always return the fallback value.
    // This ensures guests always start with default/zero data.
    if (getCurrentUserId() === 'guest') {
        return fallback;
    }
    // Only load from the user-specific key to prevent data conflicts.
    const raw = localStorage.getItem(userStorageKey(key));
    if (!raw) return fallback;

    try {
        return JSON.parse(raw);
    } catch (error) {
        console.error(`Error parsing JSON for key "${key}":`, error, raw);
        return fallback;
    }
}

function saveJsonStorage(key, value) {
    // Do not save any data for guest users.
    if (getCurrentUserId() === 'guest') {
        return;
    }
    localStorage.setItem(userStorageKey(key), JSON.stringify(value));
    // Trigger cloud sync after local save.
    // A debounce mechanism could optimize this in the future.
    if (window.syncDataToFirestore) {
        window.syncDataToFirestore();
    }
}

/**
 * Gathers all of the current user's data from localStorage and assembles it
 * into a single object, ready for cloud synchronization.
 * This acts as a "variable" holding all player data.
 * @returns {object | null} An object containing all user data, or null if the user is a guest.
 */
function getPlayerCloudDataObject() {
    const userId = getCurrentUserId();
    if (userId === 'guest') {
        return null; // No data to sync for guests
    }

    // Load all individual pieces of data from localStorage
    const username = loadUserValue('geometryLeoUsername', 'นักเรียนGeometry');
    const avatarImage = loadUserValue('geometryLeoAvatarImage', '');
    const email = loadUserValue('geometryLeoUserEmail', '');
    const provider = loadUserValue('geometryLeoUserProvider', '');
    const gameState = loadJsonStorage('geometryLeoGameState', {});
    const completedStages = loadJsonStorage('completedStages', []);

    // Structure the data into the format expected by the cloud database
    const cloudData = {
        uid: userId, // Add the user's UID to the data object
        profile: {
            username: username,
            avatarImage: avatarImage,
            email: email,
            provider: provider,
        },
        gameState: {
            points: gameState.points || 0,
            level: gameState.level || 1,
            exp: gameState.exp || 0,
            nextLevelExp: gameState.nextLevelExp || 100,
        },
        progress: {
            lastLogin: gameState.lastLogin || null,
            streakDays: gameState.streakDays || 0,
            completedStages: completedStages.reduce((obj, stageId) => ({ ...obj, [stageId]: true }), {}),
        }
    };

    return cloudData;
}

// Expose utility functions globally for modules to access
window.getCurrentUserId = getCurrentUserId;
window.setCurrentUserId = setCurrentUserId;
window.loginUser = loginUser;
window.userStorageKey = userStorageKey;
window.loadUserValue = loadUserValue;
window.saveUserValue = saveUserValue;
window.loadJsonStorage = loadJsonStorage;
window.saveJsonStorage = saveJsonStorage;
window.getPlayerCloudDataObject = getPlayerCloudDataObject;
