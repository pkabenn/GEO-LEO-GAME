import { getFirestore, collection, query, orderBy, getDocs } from "https://www.gstatic.com/firebasejs/9.22.0/firebase-firestore.js";

// Base key for the game state. The helper functions in script.js will handle user-specific keys.
const STORAGE_KEY = 'geometryLeoGameState';
const defaultLearningState = {
    points: 0, // This default is fine, as it will be overwritten
    exp: 0,
    level: 1,
    nextLevelExp: 100, // EXP required for level 2
    stageName: null, // Will be overwritten by dynamic calculation
    progress: 0,
    nextLesson: null, // Will be overwritten by dynamic calculation
    streakDays: 0,
    lastLogin: null,
    skillHint: 'เริ่มต้นพื้นฐานเวกเตอร์และมุม',
    achievementHint: 'เริ่มต้นการเดินทาง สะสมดาวเพื่อปลดล็อก'
};

function todayKey() {
    return new Date().toISOString().split('T')[0];
}

function loadLearningState() {
    // Just load the state, don't merge with defaults here. Let the source of truth be the stored object.
    return window.loadJsonStorage(STORAGE_KEY, defaultLearningState);
}

function updateDailyStreak(state) {
    const today = todayKey();
    if (state.lastLogin === today) return state;

    const lastDate = state.lastLogin ? new Date(state.lastLogin) : null;
    const currentDate = new Date(today);
    const diffDays = lastDate ? Math.round((currentDate - lastDate) / 86400000) : Infinity;
    
    state.streakDays = (diffDays === 1) ? (state.streakDays || 0) + 1 : 1;
    state.lastLogin = today;
    return state;
}

function renderLearningState(state) {
    const pointsValue = document.getElementById('pointsValue');
    if (pointsValue) pointsValue.textContent = `${state.points.toLocaleString()} pts`;

    const stageName = document.getElementById('stageName');
    if (stageName) stageName.textContent = state.stageName;

    const progressValue = document.getElementById('progressValue');
    if (progressValue) progressValue.textContent = `${state.progress}%`;

    const progressFill = document.getElementById('progressFill');
    if (progressFill) progressFill.style.width = `${state.progress}%`;

    const nextLessonName = document.getElementById('nextLessonName');
    if (nextLessonName) nextLessonName.textContent = state.nextLesson;

    const streakDaysValue = document.getElementById('streakDaysValue');
    if (streakDaysValue) streakDaysValue.textContent = `${state.streakDays} วัน`;

    const skillHint = document.getElementById('skillHint');
    if (skillHint) skillHint.textContent = state.skillHint;

    const achievementHint = document.getElementById('achievementHint');
    if (achievementHint) achievementHint.textContent = state.achievementHint;
}

function continueLearning(event) {
    if (event) event.preventDefault();
    window.location.href = 'stages.html';
}

/**
 * This event listener waits for the 'auth-ready' signal from auth.js
 * before it attempts to load and render any user-specific data. This
 * resolves the race condition where data was loaded before the user was known.
 */
window.addEventListener('auth-ready', async (event) => {
    const { user } = event.detail; // Get user from event detail. It's null for guests.
    console.log('Auth is ready. Loading learning state for index.js.');

    try {
        let state = loadLearningState();
        // Only update daily streak for logged-in users. Guests will always show 0 days.
        if (user) {
            state = updateDailyStreak(state);
        }

        // --- Fetch topics data from Firestore ---
        const db = getFirestore();
        const topicsQuery = query(collection(db, 'topics'), orderBy('id'));
        const querySnapshot = await getDocs(topicsQuery);
        const topics = querySnapshot.docs.map(doc => doc.data());

        // --- Calculate and update overall progress ---
        const completedStages = window.loadJsonStorage('completedStages', []);
        const completedCount = completedStages.length;
        const allStages = topics.flatMap(topic => topic.stages);
        const totalStages = allStages.length;

        state.progress = totalStages > 0 ? Math.round((completedCount / totalStages) * 100) : 0;
        state.stageName = "ความคืบหน้าโดยรวม"; // Update label to reflect overall progress

        // --- Dynamically set the next lesson ---
        if (completedCount < totalStages) {
            state.nextLesson = allStages[completedCount].title;
        } else {
            state.nextLesson = "คุณผ่านทุกด่านแล้ว!";
        }

        window.saveJsonStorage(STORAGE_KEY, state); // Save back the updated info
        renderLearningState(state);

        // --- ปรับปรุงปุ่มทักษะให้เป็นปุ่มทบทวนสูตร ---
        const skillHintEl = document.getElementById('skillHint');
        if (skillHintEl) {
            const reviewButton = skillHintEl.closest('.status-item');
            if (reviewButton) {
                const reviewTitleEl = reviewButton.querySelector('strong');

                if (reviewTitleEl) {
                    reviewTitleEl.textContent = "ทบทวนสูตรและทฤษฎี";
                }

                // เปลี่ยนคำใบ้และลิงก์ให้ไปที่หน้าทบทวนรวมเสมอ เพื่อให้ผู้ใช้เลือกบทที่ต้องการทบทวนได้เอง
                skillHintEl.textContent = "เลือกหัวข้อเพื่อดูสูตรและทฤษฎีทั้งหมด";
                reviewButton.href = 'review.html';
            }
        }

        const startButton = document.querySelector('.start-button');
        if (startButton) {
            startButton.addEventListener('click', continueLearning);
        }
    } catch (error) {
        console.error("Error initializing index page:", error);
        // You might want to display an error message to the user here
    } finally {
        // Remove loading state to show content
        document.body.classList.remove('is-loading');
    }
});
