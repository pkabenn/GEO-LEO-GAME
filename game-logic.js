/**
 * @fileoverview
 * This file contains the core game logic for tracking and updating player statistics,
 * such as points, experience (EXP), and level progression.
 * It is designed to be loaded on pages where game interactions occur.
 */

/**
 * Updates the user's game state by adding points and EXP. It also handles leveling up.
 * This function reads the current state from localStorage, updates it, and saves it back.
 *
 * @param {object} statsToAdd - An object containing the stats to add.
 * @param {number} statsToAdd.points - The number of points to add.
 * @param {number} statsToAdd.exp - The amount of experience to add.
 */
function updateUserStats(statsToAdd) {
    if (!window.loadJsonStorage || !window.saveJsonStorage) {
        console.error('Core storage functions (load/save) are not available.');
        return;
    }

    // Default state for a new player
    const defaultGameState = {
        points: 0,
        level: 1,
        exp: 0,
        nextLevelExp: 100, // EXP required for level 2
    };

    // Load the current game state, or use the default if none is found
    let gameState = window.loadJsonStorage('geometryLeoGameState', defaultGameState);

    // Add new points and experience
    gameState.points += statsToAdd.points || 0;
    gameState.exp += statsToAdd.exp || 0;

    // --- Level Up Logic ---
    // Check if the player has enough EXP to level up
    while (gameState.exp >= gameState.nextLevelExp) {
        gameState.level++;
        // Subtract the EXP needed for the level up, carrying over the remainder
        gameState.exp -= gameState.nextLevelExp;
        // Increase the EXP required for the next level (e.g., 1.5x modifier)
        gameState.nextLevelExp = Math.floor(gameState.nextLevelExp * 1.5);
    }

    // Save the updated state
    window.saveJsonStorage('geometryLeoGameState', gameState);

    console.log('User stats updated:', gameState);
}

// Expose the function globally so other scripts (like cone.js) can call it.
window.updateUserStats = updateUserStats;
