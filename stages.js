import { topics } from './stages-data.js';

window.addEventListener('auth-ready', () => {
    const stageListContainer = document.getElementById('stage-list-container');

    if (!stageListContainer) {
        console.error('Stage list container not found!');
        return;
    }

    // Clear any existing content
    stageListContainer.innerHTML = '';

    if (!topics || topics.length === 0) {
        stageListContainer.innerHTML = '<p>ยังไม่มีด่านให้เล่นในขณะนี้</p>';
        return;
    }

    // โหลดข้อมูลด่านที่ผ่านแล้ว และสร้างรายการ ID ของทุกด่านตามลำดับ
    const completedStages = window.loadJsonStorage('completedStages', []);
    const allStageIdsInOrder = topics.flatMap(topic => topic.stages.map(stage => stage.id));

    topics.forEach(topic => {
        // Create a container for the topic
        const topicGroup = document.createElement('div');
        topicGroup.className = 'topic-group';

        // Create the topic title
        const topicTitleEl = document.createElement('h2');
        topicTitleEl.className = 'topic-title';
        topicTitleEl.textContent = topic.title;
        topicGroup.appendChild(topicTitleEl);

        // Create a grid for the stages within this topic
        const stageGrid = document.createElement('div');
        stageGrid.className = 'stage-grid';

        // Iterate over stages in the current topic
        topic.stages.forEach(stage => {
            // ตรวจสอบสถานะของด่าน: ผ่านแล้ว, เล่นได้, หรือล็อก
            const isCompleted = completedStages.includes(stage.id);
            let isLocked = true;
            const stageIndex = allStageIdsInOrder.indexOf(stage.id);

            if (stageIndex === 0 || completedStages.includes(allStageIdsInOrder[stageIndex - 1])) {
                isLocked = false; // ปลดล็อกด่านแรก หรือด่านที่ด่านก่อนหน้าผ่านแล้ว
            }

            const stageCard = document.createElement('a');
            stageCard.className = 'stage-card';

            const stageContent = document.createElement('div');
            stageContent.className = 'stage-content';

            const stageTitle = document.createElement('h2');
            stageTitle.textContent = stage.title;

            const stageDescription = document.createElement('p');
            stageDescription.className = 'stage-meta';
            stageDescription.textContent = stage.description;

            stageContent.appendChild(stageTitle);
            stageContent.appendChild(stageDescription);

            const iconContainer = document.createElement('div');
            iconContainer.className = 'stage-play-icon';

            if (isCompleted) {
                stageCard.href = `stage-view.html?id=${stage.id}`; // ยังคงเล่นซ้ำได้
                iconContainer.innerHTML = `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>`;
                iconContainer.style.color = '#22c55e';
                iconContainer.style.background = 'rgba(34, 197, 94, 0.15)';
            } else if (isLocked) {
                stageCard.classList.add('stage-disabled');
                iconContainer.innerHTML = `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg>`;
                iconContainer.style.color = '#94a3b8';
                iconContainer.style.background = 'rgba(148, 163, 184, 0.15)';
            } else { // Unlocked but not completed
                stageCard.href = `stage-view.html?id=${stage.id}`;
                iconContainer.innerHTML = `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polygon points="5 3 19 12 5 21 5 3"></polygon></svg>`;
            }

            stageCard.appendChild(stageContent);
            stageCard.appendChild(iconContainer);
            stageGrid.appendChild(stageCard);
        });

        topicGroup.appendChild(stageGrid);
        stageListContainer.appendChild(topicGroup);
    });
});