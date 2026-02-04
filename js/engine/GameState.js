class GameState {
    constructor(engine) {
        this.engine = engine;
        this.reset();
        this.highScore = parseInt(localStorage.getItem('cyoa_high_score')) || 0;
        this.bestTime = parseInt(localStorage.getItem('cyoa_best_time')) || Infinity;
        this.discoveredEndings = JSON.parse(localStorage.getItem('cyoa_discovered_endings')) || [];
    }

    reset() {
        this.runScore = 0;
        this.completedStories = [];
        this.failedStories = []; // Stories that ended in death
        this.inventory = new Set();
        this.flags = new Set();
        this.isRunActive = false;
        this.currentTurn = 1;
        this.combatPower = 0;
        this.hasBoughtBlessingThisWorld = false;
        this.startTime = null; // Set when a new run starts or is loaded
    }

    saveGame() {
        if (!this.isRunActive) return;

        const state = {
            runScore: this.runScore,
            completedStories: this.completedStories,
            failedStories: this.failedStories,
            inventory: Array.from(this.inventory),
            flags: Array.from(this.flags),
            isRunActive: this.isRunActive,
            currentTurn: this.currentTurn,
            combatPower: this.combatPower,
            hasBoughtBlessingThisWorld: this.hasBoughtBlessingThisWorld,
            startTime: this.startTime,
            currentStoryId: this.engine.currentStory ? this.engine.currentStory.id : null,
            currentSceneId: this.engine.currentSceneId
        };
        localStorage.setItem('cyoa_save_data', JSON.stringify(state));
    }

    loadGame() {
        const json = localStorage.getItem('cyoa_save_data');
        if (!json) return false;

        try {
            const state = JSON.parse(json);
            this.runScore = state.runScore || 0;
            this.completedStories = state.completedStories || [];
            this.failedStories = state.failedStories || [];
            this.inventory = new Set(state.inventory || []);
            this.flags = new Set(state.flags || []);
            this.isRunActive = state.isRunActive;
            this.currentTurn = state.currentTurn || 1;
            this.combatPower = state.combatPower || 0;
            this.hasBoughtBlessingThisWorld = state.hasBoughtBlessingThisWorld || false;
            this.startTime = state.startTime || Date.now();

            return state; // Return full data so Engine can loadStory
        } catch (e) {
            console.error("Failed to load save", e);
            localStorage.removeItem('cyoa_save_data');
            return false;
        }
    }

    hasSave() {
        return !!localStorage.getItem('cyoa_save_data');
    }

    unlockEnding(endingId) {
        if (endingId && !this.discoveredEndings.includes(endingId)) {
            this.discoveredEndings.push(endingId);
            localStorage.setItem('cyoa_discovered_endings', JSON.stringify(this.discoveredEndings));
        }
    }

    updateHighScore(score) {
        if (score > this.highScore) {
            this.highScore = score;
            localStorage.setItem('cyoa_high_score', this.highScore);
            return true;
        }
        return false;
    }

    updateBestTime(time) {
        if (time < this.bestTime) {
            this.bestTime = time;
            localStorage.setItem('cyoa_best_time', this.bestTime);
            return true;
        }
        return false;
    }
}

window.GameState = GameState;
