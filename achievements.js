import { achievements } from './achievements-data.js';

function renderAchievements() {
    const listEl = document.getElementById('achievement-list');
    if (!listEl) return;

    // Load user's current state
    const gameState = window.loadJsonStorage('geometryLeoGameState', { points: 0, level: 1, streakDays: 0 });
    const completedStages = window.loadJsonStorage('completedStages', []);

    listEl.innerHTML = ''; // Clear static content

    achievements.forEach(ach => {
        const isUnlocked = ach.condition(gameState, completedStages);

        const card = document.createElement('article');
        card.className = 'achievement-card';
        if (isUnlocked) {
            card.classList.add('unlocked');
        }

        card.innerHTML = `
            <div class="achievement-icon">
                <span>${isUnlocked ? '🏆' : '🔒'}</span>
            </div>
            <div class="achievement-details">
                <strong>${ach.title}</strong>
                <p class="achievement-meta">${ach.description}</p>
            </div>
            <span class="achievement-status">${isUnlocked ? 'ปลดล็อกแล้ว' : 'ยังไม่ปลดล็อก'}</span>
        `;
        listEl.appendChild(card);
    });

    // Remove loading state to show content
    document.body.classList.remove('is-loading');
}

window.addEventListener('auth-ready', renderAchievements);