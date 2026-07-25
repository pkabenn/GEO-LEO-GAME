import { getFirestore, collection, query, orderBy, getDocs } from "https://www.gstatic.com/firebasejs/9.22.0/firebase-firestore.js";

// State for the infinite mode
const state = {
    allProblems: [],
    currentScore: 0,
    currentStreak: 0,
    isAnswered: false,
    lastProblemIndex: null, // To avoid repeating the same problem
};

// --- UI Elements ---
const problemContainer = document.getElementById('problem-container');
const scoreDisplay = document.getElementById('infinite-score-display');

/**
 * Updates the score display on the page.
 */
function updateScoreDisplay() {
    if (scoreDisplay) {
        scoreDisplay.textContent = `คะแนน: ${state.currentScore.toLocaleString()}`;
    }
}

/**
 * Shows the Game Over screen with the final score.
 */
function showGameOver() {
    const overlay = document.createElement('div');
    overlay.className = 'result-overlay show'; // Show immediately

    overlay.innerHTML = `
        <div class="result-card">
            <div class="result-icon incorrect" style="font-size: 32px;">🏁</div>
            <h2 class="result-status-text incorrect">จบเกม</h2>
            <p>คุณทำคะแนนในโหมดท้าทายได้</p>
            <strong style="font-size: 2.5rem; color: #f59e0b; display: block; margin-bottom: 24px;">${state.currentScore.toLocaleString()} คะแนน</strong>
            <div class="result-actions">
                <button class="primary-button" id="restart-button">เล่นอีกครั้ง</button>
                <a href="index.html" class="secondary-button" style="text-decoration: none;">กลับหน้าหลัก</a>
            </div>
        </div>
    `;

    document.body.appendChild(overlay);

    document.getElementById('restart-button').addEventListener('click', () => {
        overlay.remove();
        // Reset state and start over
        state.currentScore = 0;
        state.currentStreak = 0;
        updateScoreDisplay();
        renderNextProblem();
    });
}

/**
 * Handles the logic when a user clicks an option.
 * @param {string} selectedOptionId - The ID of the option that was clicked.
 * @param {object} problem - The current problem object.
 */
function handleAnswer(selectedOptionId, problem) {
    if (state.isAnswered) return;
    state.isAnswered = true;

    const optionsContainer = document.getElementById('options-grid');
    const isCorrect = selectedOptionId === problem.correctOptionId;

    // Provide visual feedback on all options
    Array.from(optionsContainer.children).forEach(button => {
        const optionId = button.dataset.optionId;
        button.disabled = true;

        if (optionId === problem.correctOptionId) {
            button.classList.add('correct');
        } else if (optionId === selectedOptionId) {
            button.classList.add('incorrect');
        }
    });

    // Update score and decide next step
    setTimeout(() => {
        if (isCorrect) {
            // Increase score (bonus for streak) and continue
            state.currentStreak++;
            const pointsGained = 100 + (state.currentStreak * 10); // Example: bonus points for streak
            state.currentScore += pointsGained;
            updateScoreDisplay();
            renderNextProblem(); // Render next problem immediately
        } else {
            // Game over
            showGameOver();
        }
    }, 1000); // Wait 1 second to show feedback before moving on or ending
}

/**
 * Renders a new, randomly selected problem.
 */
function renderNextProblem() {
    if (!problemContainer || state.allProblems.length === 0) return;

    // Pick a random problem, ensuring it's not the same as the last one
    let randomIndex;
    do {
        randomIndex = Math.floor(Math.random() * state.allProblems.length);
    } while (state.allProblems.length > 1 && randomIndex === state.lastProblemIndex);

    state.lastProblemIndex = randomIndex; // Remember the current index
    const problem = state.allProblems[randomIndex];

    // Reset state for the new problem
    state.isAnswered = false;
    problemContainer.innerHTML = ''; // Clear previous content

    // Create question text
    const question = document.createElement('p');
    question.className = 'problem-question';
    question.innerHTML = problem.questionText;
    problemContainer.appendChild(question);

    // Create options
    const optionsContainer = document.createElement('div');
    optionsContainer.className = 'options-grid';
    optionsContainer.id = 'options-grid';
    const optionPrefixes = ['ก', 'ข', 'ค', 'ง'];

    problem.options.forEach((option, index) => {
        const button = document.createElement('button');
        button.className = 'option-button';
        button.dataset.optionId = option.id;

        const prefix = document.createElement('span');
        prefix.className = 'option-prefix';
        prefix.textContent = optionPrefixes[index] || '';

        const text = document.createElement('span');
        text.className = 'option-text';
        text.innerHTML = option.text;

        button.appendChild(prefix);
        button.appendChild(text);
        button.addEventListener('click', () => handleAnswer(option.id, problem));

        optionsContainer.appendChild(button);
    });
    problemContainer.appendChild(optionsContainer);

    // Render mathematical expressions using KaTeX
    if (window.renderMathInElement) {
        window.renderMathInElement(problemContainer, {
            delimiters: [
                {left: "$$", right: "$$", display: true},
                {left: "$", right: "$", display: false}
            ],
            throwOnError: false,
            output: 'mathml'
        });
    }
}

/**
 * Initializes the infinite mode page.
 */
async function initializeInfiniteMode() {
    if (!problemContainer) return;
    problemContainer.innerHTML = '<p style="text-align: center; color: #94a3b8;">กำลังเตรียมโจทย์ท้าทาย...</p>';

    try {
        const db = getFirestore();
        // เปลี่ยนไปดึงข้อมูลจาก Collection 'infiniteProblems' โดยตรง
        const problemsQuery = query(collection(db, 'infiniteProblems'));
        const querySnapshot = await getDocs(problemsQuery);

        // ข้อมูลที่ได้มาเป็น Array ของโจทย์อยู่แล้ว ไม่ต้องทำ flatMap
        state.allProblems = querySnapshot.docs.map(doc => doc.data());

        if (state.allProblems.length === 0) {
            problemContainer.innerHTML = '<p style="text-align: center; color: #ef4444;">ไม่พบชุดข้อมูลโจทย์</p>';
            return;
        }

        // Start the game
        renderNextProblem();

    } catch (error) {
        console.error("Error initializing infinite mode:", error);
        problemContainer.innerHTML = '<p style="text-align: center; color: #ef4444;">เกิดข้อผิดพลาดในการโหลดข้อมูลโจทย์</p>';
    } finally {
        document.body.classList.remove('is-loading');
    }
}

window.addEventListener('auth-ready', initializeInfiniteMode);