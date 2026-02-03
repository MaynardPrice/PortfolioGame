document.addEventListener('DOMContentLoaded', () => {
    // Data is now loaded globally via index.html scripts
    // window.stories, window.items, window.introStory
    const engine = new Engine(window.stories, window.items, window.introStory);

    if (document.getElementById('new-run-btn')) {
        document.getElementById('new-run-btn').addEventListener('click', () => {
            if (engine.hasSave()) {
                // Show Modal
                const modal = document.getElementById('confirmation-modal');
                modal.classList.remove('hidden');

                document.getElementById('confirm-yes-btn').onclick = () => {
                    modal.classList.add('hidden');
                    engine.startNewRun();
                };

                document.getElementById('confirm-no-btn').onclick = () => {
                    modal.classList.add('hidden');
                };

            } else {
                engine.startNewRun();
            }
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
