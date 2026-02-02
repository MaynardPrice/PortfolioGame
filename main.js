document.addEventListener('DOMContentLoaded', () => {
    // const startBtn = document.getElementById('start-btn'); // Removed in favor of Story Select
    const engine = new Engine(stories, items);

    if (document.getElementById('story-select-btn')) {
        document.getElementById('story-select-btn').addEventListener('click', () => {
            engine.startNewRun();
        });
    }

    const continueBtn = document.getElementById('continue-btn');
    if (continueBtn) {
        if (engine.hasSave()) {
            continueBtn.classList.remove('hidden');
        }
        continueBtn.addEventListener('click', () => {
            engine.loadGame();
        });
    }
});
