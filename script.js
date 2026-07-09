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
