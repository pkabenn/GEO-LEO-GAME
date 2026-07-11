import { getFirestore, collection, query, orderBy, getDocs } from "https://www.gstatic.com/firebasejs/9.22.0/firebase-firestore.js";
import { achievements } from './achievements-data.js';

/**
 * Initializes and renders all data on the profile page.
 */
async function initializeProfilePage() {
    try {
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

        // --- Fetch topics from Firestore to get total stages ---
        const db = getFirestore();
        const topicsQuery = query(collection(db, 'topics'), orderBy('id'));
        const querySnapshot = await getDocs(topicsQuery);
        const topics = querySnapshot.docs.map(doc => doc.data());

        // --- Render Completed Stages ---
        const completedStages = window.loadJsonStorage('completedStages', []);
        const completedCount = completedStages.length;
        const totalStages = topics.reduce((count, topic) => count + topic.stages.length, 0);

        const completedStagesEl = document.getElementById('completed-stages-value');
        if (completedStagesEl) {
            completedStagesEl.textContent = `${completedCount} / ${totalStages}`;
        }

        // --- Render Achievements Stat Card ---
        const profileStatsContainer = document.querySelector('.profile-stats');
        if (profileStatsContainer) {
            const unlockedCount = achievements.filter(ach => ach.condition(gameState, completedStages)).length;
            const totalAchievements = achievements.length;

            const achievementCard = document.createElement('a');
            achievementCard.href = 'achievements.html';
            achievementCard.className = 'stat-card stat-card-link';
            achievementCard.innerHTML = `
                <span>ความสำเร็จ</span>
                <strong>${unlockedCount} / ${totalAchievements}</strong>
            `;
            profileStatsContainer.appendChild(achievementCard);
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
    } catch (error) {
        console.error("Error initializing profile page:", error);
    } finally {
        // Remove loading state to show content
        document.body.classList.remove('is-loading');
    }
}

// Wait for the auth system to be ready before loading user-specific data.
window.addEventListener('auth-ready', initializeProfilePage);