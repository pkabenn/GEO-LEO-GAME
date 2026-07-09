// import { getDatabase, ref, query, orderByChild, get } from "https://www.gstatic.com/firebasejs/9.22.0/firebase-database.js";

/**
 * Fetches and renders the leaderboard data.
 * This functionality is disabled as cloud services have been removed.
 */
async function renderLeaderboard() {
    const leaderboardListEl = document.getElementById('leaderboardList');
    const currentUserRankDisplayEl = document.getElementById('currentUserRankDisplay');
    if (!leaderboardListEl || !currentUserRankDisplayEl) return;

    // Display a message indicating the feature is disabled.
    const disabledMessage = '<p style="text-align: center; color: #94a3b8; padding-top: 20px;">ฟังก์ชันกระดานผู้นำถูกปิดใช้งานเนื่องจากไม่ได้เชื่อมต่อกับระบบคลาวด์</p>';
    leaderboardListEl.innerHTML = disabledMessage;
    currentUserRankDisplayEl.innerHTML = ''; // Clear the current user display
    currentUserRankDisplayEl.style.display = 'none';
}

window.addEventListener('auth-ready', renderLeaderboard);