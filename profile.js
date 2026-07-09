import { topics } from './stages-data.js';

/**
 * Initializes and renders all data on the profile page.
 */
function initializeProfilePage() {
    // --- Render User Info (Name & Avatar) ---
    const username = window.loadUserValue('geometryLeoUsername', 'นักเรียนGeometry');
    const avatarImage = window.loadUserValue('geometryLeoAvatarImage', '');
    const avatarTheme = window.loadUserValue('geometryLeoAvatarTheme', 'sunset');

    const profileNameEl = document.getElementById('profile-name');
    if (profileNameEl) {
        profileNameEl.textContent = username;
    }

    const avatarImageEl = document.getElementById('avatar-image');
    if (avatarImageEl) {
        if (avatarImage) {
            avatarImageEl.style.backgroundImage = `url(${avatarImage})`;
        } else {
            avatarImageEl.setAttribute('data-theme', avatarTheme);
        }
    }

    // --- Render Game Stats (Points, Level, EXP) ---
    const defaultGameState = { points: 0, level: 1, exp: 0, nextLevelExp: 100 };
    const gameState = window.loadJsonStorage('geometryLeoGameState', defaultGameState);

    const profilePointsEl = document.getElementById('profile-points');
    if (profilePointsEl) {
        profilePointsEl.textContent = (gameState.points || 0).toLocaleString();
    }

    const profileLevelEl = document.getElementById('profile-level');
    if (profileLevelEl) {
        profileLevelEl.textContent = gameState.level || 1;
    }

    const profileExpInfoEl = document.getElementById('profile-exp-info');
    if (profileExpInfoEl) {
        profileExpInfoEl.textContent = `${(gameState.exp || 0).toLocaleString()} / ${(gameState.nextLevelExp || 100).toLocaleString()} EXP`;
    }

    const profileExpFillEl = document.getElementById('profile-exp-fill');
    if (profileExpFillEl) {
        const expPercentage = ((gameState.exp || 0) / (gameState.nextLevelExp || 100)) * 100;
        profileExpFillEl.style.width = `${Math.min(expPercentage, 100)}%`;
    }

    // --- Render Completed Stages ---
    const completedStages = window.loadJsonStorage('completedStages', []);
    const completedCount = completedStages.length;
    const totalStages = topics.reduce((count, topic) => count + topic.stages.length, 0);

    const completedStagesEl = document.getElementById('completed-stages-value');
    if (completedStagesEl) {
        completedStagesEl.textContent = `${completedCount} / ${totalStages}`;
    }

    // --- Logout Button Functionality ---
    const logoutButton = document.getElementById('logout-button');
    if (logoutButton) {
        logoutButton.addEventListener('click', () => {
            const confirmation = confirm('คุณต้องการออกจากระบบใช่หรือไม่?');
            if (confirmation) {
                if (window.signOutUser) {
                    window.signOutUser();
                } else {
                    console.error('signOutUser function not found.');
                }
            }
        });
    }
}

// Wait for the auth system to be ready before loading user-specific data.
window.addEventListener('auth-ready', initializeProfilePage);