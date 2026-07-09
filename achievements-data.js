export const achievements = [
    {
        id: 'explorer',
        title: 'นักสำรวจเบื้องต้น',
        description: 'ผ่านด่านแรกสำเร็จ',
        condition: (gameState, completedStages) => completedStages.length >= 1,
    },
    {
        id: 'apprentice',
        title: 'นักเรขาคณิตฝึกหัด',
        description: 'ผ่านครบ 5 ด่าน',
        condition: (gameState, completedStages) => completedStages.length >= 5,
    },
    {
        id: 'point_hoarder',
        title: 'ผู้พิชิตคะแนน',
        description: 'เก็บแต้มครบ 5,000 คะแนน',
        condition: (gameState, completedStages) => gameState.points >= 5000,
    },
    {
        id: 'level_5',
        title: 'เลเวล 5',
        description: 'ไปถึงเลเวล 5',
        condition: (gameState, completedStages) => gameState.level >= 5,
    },
    {
        id: 'streak_3',
        title: 'ต่อเนื่อง 3 วัน',
        description: 'เข้าเล่นต่อเนื่อง 3 วัน',
        condition: (gameState, completedStages) => gameState.streakDays >= 3,
    }
];