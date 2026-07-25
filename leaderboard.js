import { getFirestore, collection, query, orderBy, limit, getDocs } from "https://www.gstatic.com/firebasejs/9.22.0/firebase-firestore.js";

/**
 * Renders a player's avatar.
 * @param {object} profile - The user's profile object from Firestore.
 * @returns {string} - The HTML for the avatar.
 */
function renderAvatar(profile) {
    const avatarImage = profile?.avatarImage;
    const username = profile?.username || 'G';

    if (avatarImage) {
        return `<div class="player-avatar" style="background-image: url(${avatarImage}); background-size: cover; background-position: center;"></div>`;
    } else {
        // Fallback to letter avatar if no image
        const avatarLetter = username.charAt(0).toUpperCase();
        return `<div class="player-avatar" data-letter="${avatarLetter}">${avatarLetter}</div>`;
    }
}

/**
 * Fetches and renders the leaderboard data from Firestore.
 */
async function renderLeaderboard() {
    const leaderboardListEl = document.getElementById('leaderboardList');
    const currentUserRankDisplayEl = document.getElementById('currentUserRankDisplay');
    if (!leaderboardListEl || !currentUserRankDisplayEl) return;

    leaderboardListEl.innerHTML = '<p style="text-align: center; color: #94a3b8;">กำลังโหลดอันดับ...</p>';

    try {
        const db = getFirestore();
        const usersRef = collection(db, 'users');
        // Query users, order them by points descending, and limit to top 100
        const leaderboardQuery = query(usersRef, orderBy('gameState.points', 'desc'), limit(100));

        const querySnapshot = await getDocs(leaderboardQuery);

        if (querySnapshot.empty) {
            leaderboardListEl.innerHTML = '<p style="text-align: center; color: #94a3b8;">ยังไม่มีข้อมูลผู้เล่น</p>';
            return;
        }

        const allPlayers = [];
        querySnapshot.forEach(doc => {
            allPlayers.push({
                uid: doc.id,
                ...doc.data()
            });
        });

        const currentUserId = window.getCurrentUserId();
        let currentUserData = null;

        // --- Render the full list ---
        leaderboardListEl.innerHTML = ''; // Clear loading text

        allPlayers.forEach((player, index) => {
            const rank = index + 1;
            const isCurrentUser = player.uid === currentUserId;

            if (isCurrentUser) {
                currentUserData = { ...player, rank };
            }

            const item = document.createElement('div');
            item.className = 'leaderboard-item';
            if (isCurrentUser) {
                item.classList.add('current-user');
            }

            const rankEl = document.createElement('div');
            rankEl.className = 'leaderboard-rank';
            rankEl.innerHTML = `<span>${rank}</span>`;

            const playerEl = document.createElement('div');
            playerEl.className = 'leaderboard-player';
            const playerName = document.createElement('span');
            playerName.className = 'player-name';
            playerName.textContent = player.profile?.username || 'Unknown'; // Use textContent for safety
            playerEl.innerHTML = renderAvatar(player.profile); // renderAvatar is safe as it creates its own elements/styles
            playerEl.appendChild(playerName);

            const pointsEl = document.createElement('div');
            pointsEl.className = 'leaderboard-points';
            pointsEl.textContent = `${(player.gameState?.points || 0).toLocaleString()} pts`;

            item.append(rankEl, playerEl, pointsEl);
            leaderboardListEl.appendChild(item);
        });

        // --- Display the current user's rank at the bottom if they are in the top list ---
        if (currentUserData) {
            currentUserRankDisplayEl.innerHTML = ''; // Clear previous content

            const item = document.createElement('div');
            item.className = 'leaderboard-item current-user';
            item.style.marginTop = '0';

            const rankEl = document.createElement('div');
            rankEl.className = 'leaderboard-rank';
            rankEl.innerHTML = `<span>${currentUserData.rank}</span>`;

            const playerEl = document.createElement('div');
            playerEl.className = 'leaderboard-player';
            const playerName = document.createElement('span');
            playerName.className = 'player-name';
            playerName.textContent = `${currentUserData.profile?.username || 'Unknown'} (คุณ)`; // Use textContent for safety
            playerEl.innerHTML = renderAvatar(currentUserData.profile);
            playerEl.appendChild(playerName);

            const pointsEl = document.createElement('div');
            pointsEl.className = 'leaderboard-points';
            pointsEl.textContent = `${(currentUserData.gameState?.points || 0).toLocaleString()} pts`;

            item.append(rankEl, playerEl, pointsEl);
            currentUserRankDisplayEl.appendChild(item);

            currentUserRankDisplayEl.style.display = 'block';
        } else {
            currentUserRankDisplayEl.style.display = 'none';
        }

    } catch (error) {
        console.error("Error fetching leaderboard data:", error);
        leaderboardListEl.innerHTML = '<p style="text-align: center; color: #ef4444;">เกิดข้อผิดพลาดในการโหลดข้อมูล</p>';
        if (error.code === 'failed-precondition') {
             leaderboardListEl.innerHTML += '<p style="text-align: center; font-size: 0.9rem; color: #94a3b8;">(อาจต้องสร้าง Index ใน Firestore, ดูที่ Console สำหรับลิงก์)</p>';
        }
    } finally {
        // Remove loading state once done
        document.body.classList.remove('is-loading');
    }
}

window.addEventListener('auth-ready', renderLeaderboard);