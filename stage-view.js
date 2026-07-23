import { topics } from './stages-data.js';

// A central place to manage the current state of the stage view
const state = {
    currentStage: null,
    currentProblemIndex: 0,
    isAnswered: false,
};

/**
 * Updates the user's game state by adding points and EXP. It also handles leveling up.
 * This function is now local to stage-view.js to prevent console manipulation.
 *
 * @param {object} statsToAdd - An object containing the stats to add.
 * @param {number} statsToAdd.points - The number of points to add.
 * @param {number} statsToAdd.exp - The amount of experience to add.
 */
function updateStatsOnCorrectAnswer(statsToAdd) {
    const defaultGameState = {
        points: 0,
        level: 1,
        exp: 0,
        nextLevelExp: 100,
    };

    let gameState = window.loadJsonStorage('geometryLeoGameState', defaultGameState);

    gameState.points = (gameState.points || 0) + (statsToAdd.points || 0);
    gameState.exp = (gameState.exp || 0) + (statsToAdd.exp || 0);

    // --- Level Up Logic ---
    while (gameState.exp >= gameState.nextLevelExp) {
        gameState.level++;
        gameState.exp -= gameState.nextLevelExp;
        gameState.nextLevelExp = Math.floor(gameState.nextLevelExp * 1.5);
    }

    window.saveJsonStorage('geometryLeoGameState', gameState);
    console.log('User stats updated:', gameState);
}

/**
 * Proceeds to the next problem or finishes the stage.
 */
function nextProblem() {
    state.currentProblemIndex++;
    renderCurrentProblem();
}

/**
 * Renders a table for problem types that include tabular data.
 * @param {object} data - The data object from the problem definition.
 * @returns {HTMLTableElement} The generated table element.
 */
function createProblemTable(data) {
    const table = document.createElement('table');
    table.className = 'problem-data-table';

    // Create header row
    const thead = table.createTHead();
    const headerRow = thead.insertRow();
    data.headers.forEach(headerText => {
        const th = document.createElement('th');
        th.textContent = headerText;
        headerRow.appendChild(th);
    });

    // Create body rows
    const tbody = table.createTBody();
    data.rows.forEach(rowData => {
        const row = tbody.insertRow();
        data.headers.forEach(header => {
            const cell = row.insertCell();
            cell.textContent = rowData[header];
        });
    });

    return table;
}

/**
 * Handles the logic when a user clicks an option.
 * @param {string} selectedOptionId - The ID of the option that was clicked.
 * @param {object} problem - The current problem object.
 */
function showResultPopup(isCorrect, problem) {
    const overlay = document.createElement('div');
    overlay.className = 'result-overlay';

    // Prepare dynamic content for the template
    const isLastProblem = state.currentProblemIndex >= state.currentStage.problems.length - 1;
    const nextButtonText = isLastProblem ? 'จบด่าน' : 'โจทย์ข้อถัดไป';
    const resultStatusClass = isCorrect ? 'correct' : 'incorrect';
    const resultIcon = isCorrect ? '✓' : '✗';
    const resultStatusText = isCorrect ? 'ตอบถูก!' : 'ตอบผิด';
    const resultExpText = isCorrect ? 'คุณได้รับ +100 คะแนน และ +50 EXP' : 'น่าเสียดาย! ลองใหม่อีกครั้งในข้อถัดไป';

    // Use a template literal for cleaner HTML structure
    overlay.innerHTML = `
        <div class="result-card">
            <div class="result-icon ${resultStatusClass}">${resultIcon}</div>
            <h2 class="result-status-text ${resultStatusClass}">${resultStatusText}</h2>
            <p>${resultExpText}</p>
            <div class="result-explanation">
                <h3>คำอธิบาย</h3>
                <p>${problem.explanation}</p>
            </div>
            <div class="result-actions">
                <button class="primary-button" id="popup-next-button">${nextButtonText}</button>
            </div>
        </div>
    `;

    document.body.appendChild(overlay);

    // Render math in the explanation using KaTeX
    if (window.renderMathInElement) {
        const explanationEl = overlay.querySelector('.result-explanation');
        if (explanationEl) {
            window.renderMathInElement(explanationEl, {
                delimiters: [
                    {left: "$$", right: "$$", display: true},
                    {left: "$", right: "$", display: false}
                ],
                throwOnError: false,
                output: 'mathml'
            });
        }
    }

    const nextButton = document.getElementById('popup-next-button');
    if (isLastProblem) {
        nextButton.addEventListener('click', () => {
            // เมื่อจบด่าน บันทึกสถานะว่าผ่านแล้ว
            const completedStages = window.loadJsonStorage('completedStages', []);
            if (!completedStages.includes(state.currentStage.id)) {
                completedStages.push(state.currentStage.id);
            }
            window.saveJsonStorage('completedStages', completedStages);
            console.log(`Stage ${state.currentStage.id} marked as complete. All completed:`, completedStages);

            window.location.href = 'stages.html';
        });
    } else {
        nextButton.addEventListener('click', () => {
            overlay.remove(); // Clean up the overlay from the DOM
            nextProblem();
        });
    }

    // Animate the popup into view
    requestAnimationFrame(() => {
        overlay.classList.add('show');
    });

    // Add confetti effect if correct
    if (isCorrect) {
        // Dynamically import confetti to avoid blocking script load on network issues.
        import('https://cdn.jsdelivr.net/npm/canvas-confetti@1.9.2/dist/confetti.browser.mjs')
            .then(module => {
                const confetti = module.default;
                // หน่วงเวลาเล็กน้อยเพื่อให้เข้ากับแอนิเมชันของ Popup
                setTimeout(() => {
                    const count = 200;
                    const defaults = {
                        origin: { y: 0.7 },
                        zIndex: 101 // แสดงผลเหนือ Popup
                    };

                    function fire(particleRatio, opts) {
                        confetti(Object.assign({}, defaults, opts, {
                            particleCount: Math.floor(count * particleRatio)
                        }));
                    }

                    fire(0.25, { spread: 26, startVelocity: 55 });
                    fire(0.2, { spread: 60 });
                    fire(0.35, {
                        spread: 100,
                        decay: 0.91,
                        scalar: 0.8
                    });
                    fire(0.1, {
                        spread: 120,
                        startVelocity: 25,
                        decay: 0.92,
                        scalar: 1.2
                    });
                    fire(0.1, { spread: 120, startVelocity: 45 });
                }, 400); // เริ่มยิง confetti หลังจาก popup แสดงผลเต็มที่
            }).catch(err => {
                console.error("Could not load confetti effect:", err);
            });
    }
}

/**
 * Handles the logic when a user clicks an option.
 * @param {string} selectedOptionId - The ID of the option that was clicked.
 * @param {object} problem - The current problem object.
 */
function handleAnswer(selectedOptionId, problem) {
    if (state.isAnswered) return; // Prevent answering multiple times
    state.isAnswered = true;

    const optionsContainer = document.getElementById('options-grid');
    const isCorrect = selectedOptionId === problem.correctOptionId;

    // Provide visual feedback on all options
    Array.from(optionsContainer.children).forEach(button => {
        const optionId = button.dataset.optionId;
        button.disabled = true; // Disable all buttons

        if (optionId === problem.correctOptionId) {
            button.classList.add('correct');
        } else if (optionId === selectedOptionId) {
            button.classList.add('incorrect');
        }
    });

    // Show result popup after a short delay
    setTimeout(() => {
        showResultPopup(isCorrect, problem);
    }, 500);

    // Update user score, EXP, etc.
    if (isCorrect) {
        console.log("Correct answer! Award points.");
        updateStatsOnCorrectAnswer({ points: 100, exp: 50 });
    } else {
        console.log("Incorrect answer.");
    }
}

/**
 * Renders the current problem based on its type.
 */
function renderCurrentProblem() {
    const problemContainer = document.getElementById('problem-container');
    if (!problemContainer) return;

    const problem = state.currentStage.problems[state.currentProblemIndex];
    if (!problem) {
        problemContainer.innerHTML = '<h2>ยินดีด้วย! คุณผ่านด่านนี้แล้ว</h2><a href="stages.html" class="primary-button">กลับไปเลือกด่าน</a>';
        return;
    }

    // Reset state for the new problem
    state.isAnswered = false;
    problemContainer.innerHTML = ''; // Clear previous content

    // Create problem header
    const header = document.createElement('div');
    header.className = 'problem-header';
    const stageTitle = document.createElement('h1');
    stageTitle.textContent = state.currentStage.title;
    const problemCounter = document.createElement('p');
    problemCounter.textContent = `โจทย์ข้อที่ ${state.currentProblemIndex + 1} / ${state.currentStage.problems.length}`;
    header.appendChild(stageTitle);
    header.appendChild(problemCounter);
    problemContainer.appendChild(header);

    // Create question text
    const question = document.createElement('p');
    question.className = 'problem-question';
    // Use innerHTML to allow KaTeX to parse math formulas within the question.
    question.innerHTML = problem.questionText;
    problemContainer.appendChild(question);

    // Render based on problem type
    if (problem.type === 'multiple-choice-table' && problem.data) {
        const table = createProblemTable(problem.data);
        problemContainer.appendChild(table);
    }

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
        // Use innerHTML here as well to allow math formulas in options.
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
 * Initializes the stage view page.
 */
function initializePage() {
    const params = new URLSearchParams(window.location.search);
    const stageId = params.get('id');
    const problemContainer = document.getElementById('problem-container');

    // Enhanced check for a valid stage ID from the URL
    if (!stageId || stageId === 'undefined') {
        console.error('Invalid or missing stage ID in URL:', stageId);
        if (problemContainer) {
            problemContainer.innerHTML = '<h2>ID ของด่านไม่ถูกต้อง</h2><p>ไม่สามารถโหลดข้อมูลด่านได้เนื่องจาก ID ที่ระบุใน URL ไม่ถูกต้องหรือไม่สมบูรณ์</p><a href="stages.html" class="primary-button">กลับไปเลือกด่าน</a>';
        }
        document.body.classList.remove('is-loading');
        return;
    }

    try {
        // --- Security Check: Verify if the stage is unlocked before fetching data ---
        const completedStages = window.loadJsonStorage('completedStages', []);
        // Use optional chaining (?.) and nullish coalescing (||) to prevent errors if a topic has no 'stages' array.
        const allStageIdsInOrder = topics.flatMap(topic => topic.stages?.map(s => s.id) || []);

        const stageIndex = allStageIdsInOrder.indexOf(stageId);
        const isFirstStage = stageIndex === 0;
        const prevStageId = isFirstStage ? null : allStageIdsInOrder[stageIndex - 1];
        const isUnlocked = isFirstStage || completedStages.includes(prevStageId);

        if (!isUnlocked) {
            console.warn(`Access denied to locked stage: ${stageId}`);
            if (problemContainer) {
                problemContainer.innerHTML = '<h2>ด่านนี้ยังไม่ปลดล็อก</h2><p>กรุณาผ่านด่านก่อนหน้าเพื่อปลดล็อกด่านนี้</p><a href="stages.html" class="primary-button">กลับไปเลือกด่าน</a>';
            }
            document.body.classList.remove('is-loading');
            return;
        }

        // Fetch the specific stage data
        let stage = null;
        for (const topic of topics) {
            // Use optional chaining here as well for safety
            const foundStage = topic.stages?.find(s => s.id === stageId);
            if (foundStage) {
                stage = foundStage;
                break;
            }
        }

        // More robust validation: Check if the stage was found, is a valid object,
        // and contains a non-empty array of problems.
        if (!stage || !Array.isArray(stage.problems) || stage.problems.length === 0) {
            // Log the problematic stage data for easier debugging.
            console.error("Stage data is invalid or has no problems. Stage ID:", stageId, "Found Stage Object:", stage);
            // Throw a specific error to be handled by the catch block.
            throw new Error("Stage data is invalid or missing problems.");
        }

        state.currentStage = stage;
        state.currentProblemIndex = 0;
        renderCurrentProblem();

    } catch (error) {
        console.error("Error initializing stage view:", error.message);
        if (problemContainer) {
            // Provide a more specific error message based on the error type.
            if (error.message.includes("invalid")) {
                problemContainer.innerHTML = '<h2>ข้อมูลด่านไม่สมบูรณ์</h2><p>ด่านที่เลือกไม่มีโจทย์ปัญหาอยู่ หรือข้อมูลไม่ถูกต้อง กรุณาตรวจสอบข้อมูลในฐานข้อมูล</p><a href="stages.html" class="primary-button">กลับไปเลือกด่าน</a>';
            } else {
                problemContainer.innerHTML = '<h2>ไม่พบด่านที่ระบุ</h2><p>ไม่พบข้อมูลของด่านนี้ในระบบ กรุณากลับไปเลือกด่านใหม่อีกครั้ง</p><a href="stages.html" class="primary-button">กลับไปเลือกด่าน</a>';
            }
        }
    } finally {
        document.body.classList.remove('is-loading');
    }
}

// Run initialization logic when the DOM is fully loaded.
window.addEventListener('auth-ready', initializePage);