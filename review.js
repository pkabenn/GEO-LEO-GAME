import { topics } from './stages-data.js';

/**
 * Renders a list of all available topics for review.
 * @param {HTMLElement} container - The container element to render into.
 * @param {Array<object>} topics - The array of all topic objects.
 */
function renderAllTopicsList(container, topics) {
    const titleEl = document.getElementById('review-title');
    if (titleEl) titleEl.textContent = 'เลือกหัวข้อเพื่อทบทวน';

    container.innerHTML = ''; // Clear loading message
    const topicList = document.createElement('div');
    topicList.className = 'stage-grid'; // Reuse existing style

    topics.forEach(topic => {
        const card = document.createElement('a');
        card.className = 'stage-card'; // Reuse existing style
        card.href = `review.html?topic=${topic.id}`;
        card.innerHTML = `
            <div class="stage-content">
                <h2>${topic.title}</h2>
                <p class="stage-meta">ทบทวนสูตรและทฤษฎีสำคัญ</p>
            </div>
            <div class="stage-play-icon" style="background-color: rgba(59, 130, 246, 0.15); color: #3b82f6;">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"></path><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"></path></svg>
            </div>
        `;
        topicList.appendChild(card);
    });

    container.appendChild(topicList);
}

/**
 * Renders the review content for a specific topic.
 * @param {HTMLElement} container - The container element to render into.
 * @param {object} topic - The specific topic object to render.
 */
function renderTopicReview(container, topic) {
    const titleEl = document.getElementById('review-title');
    if (titleEl) titleEl.textContent = topic.title;

    container.innerHTML = ''; // Clear loading message

    if (!topic.review || topic.review.length === 0) {
        container.innerHTML = '<p>ยังไม่มีเนื้อหาทบทวนสำหรับหัวข้อนี้</p>';
        return;
    }

    const reviewGrid = document.createElement('div');
    reviewGrid.className = 'review-grid';

    topic.review.forEach(item => {
        const card = document.createElement('div');
        card.className = 'formula-card';
        card.innerHTML = `
            <h3>${item.title}</h3>
            <p>${item.content}</p>
        `;
        reviewGrid.appendChild(card);
    });

    container.appendChild(reviewGrid);

    // Render mathematical expressions using KaTeX
    if (window.renderMathInElement) {
        window.renderMathInElement(container, {
            delimiters: [
                {left: "$$", right: "$$", display: true},
                {left: "$", right: "$", display: false}
            ],
            throwOnError: false
        });
    }
}

function initializeReviewPage() {
    const container = document.getElementById('review-content-container');
    if (!container) return;

    container.innerHTML = '<p style="text-align: center; color: #94a3b8;">กำลังโหลดเนื้อหา...</p>';

    try {
        const params = new URLSearchParams(window.location.search);
        const topicId = params.get('topic');

        if (topicId) {
            const selectedTopic = topics.find(t => t.id === topicId);
            renderTopicReview(container, selectedTopic || { title: 'ไม่พบหัวข้อ', review: [] });
        } else {
            renderAllTopicsList(container, topics);
        }
    } catch (error) {
        console.error("Error loading review content:", error);
        container.innerHTML = '<p style="text-align: center; color: #ef4444;">เกิดข้อผิดพลาดในการโหลดข้อมูล</p>';
    } finally {
        document.body.classList.remove('is-loading');
    }
}

window.addEventListener('auth-ready', initializeReviewPage);