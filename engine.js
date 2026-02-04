class Engine {
    constructor(storiesData, itemsData, introStoryData) {
        this.storiesData = storiesData;
        this.itemsData = itemsData || {};
        this.introStoryData = introStoryData;

        // Components
        this.state = new GameState(this);
        this.ui = new UIManager(this);
        this.logic = new LogicCore(this);

        this.currentStory = null;
        this.currentSceneId = null;
        this.currentLineIndex = 0;
        this.currentSP = 0;

        this.initEventListeners();
        this.ui.updateHighScoreUI(this.state.highScore, this.state.bestTime);
    }

    initEventListeners() {
        this.ui.gameplayUI.addEventListener('click', () => this.handleInput());

        document.getElementById('leave-world-btn').addEventListener('click', () => this.cleanupRun());

        // Gallery
        const endingsBtn = document.getElementById('endings-btn');
        if (endingsBtn) endingsBtn.onclick = () => this.openEndingsGallery();

        const closeEndingsBtn = document.getElementById('close-endings-btn');
        if (closeEndingsBtn) closeEndingsBtn.onclick = () => {
            this.ui.endingsScreen.classList.add('hidden');
            this.ui.mainMenu.classList.remove('hidden');
        };

        // Selection
        const storySelectBtn = document.getElementById('story-select-btn');
        if (storySelectBtn) storySelectBtn.onclick = () => this.openStorySelection();

        const closeStorySelectBtn = document.getElementById('close-story-select-btn');
        if (closeStorySelectBtn) closeStorySelectBtn.onclick = () => {
            this.ui.storySelectionScreen.classList.add('hidden');
            this.ui.mainMenu.classList.remove('hidden');
        };
    }

    startNewRun() {
        localStorage.removeItem('cyoa_save_data');
        this.state.reset();
        this.state.isRunActive = true;
        this.state.startTime = Date.now(); // Start the clock

        if (this.introStoryData) {
            this.startStory(this.introStoryData);
        } else {
            this.openStorySelection(true);
        }
    }

    openStorySelection(skipSave = false) {
        this.currentStory = null;

        // 10 Turn Hard Limit - Forces Finale on Turn 11
        if (this.state.currentTurn > 10) {
            const finale = this.storiesData.find(s => s.id === 'finale');
            if (finale) {
                this.startStory(finale);
                return;
            }
        }

        if (!skipSave) this.state.saveGame();

        this.ui.hideAllScreens();
        this.ui.storySelectionScreen.classList.remove('hidden');

        // Filter out completed and failed stories
        const unattempted = this.storiesData.filter(s =>
            !s.isHidden &&
            !this.state.completedStories.includes(s.id) &&
            !this.state.failedStories.includes(s.id)
        );

        // Shuffle and pick 3
        const shuffled = [...unattempted].sort(() => 0.5 - Math.random());
        const selection = shuffled.slice(0, 3);

        this.ui.renderStoriesGrid(
            selection,
            this.state.completedStories,
            this.state.failedStories,
            this.state.currentTurn,
            this.state.runScore,
            this.state.combatPower, // Added CP
            (s) => this.startStory(s),
            () => this.startSailing()
        );

        // Live Timer Loop & Immediate Update
        if (this.timerInterval) clearInterval(this.timerInterval);

        const updateTimer = () => {
            const timerEl = document.getElementById('live-timer');
            if (timerEl && this.state.startTime) {
                const elapsed = Date.now() - this.state.startTime;
                timerEl.innerText = this.ui.formatTime(elapsed);
            } else if (!this.state.startTime) {
                clearInterval(this.timerInterval);
            }
        };

        updateTimer();
        this.timerInterval = setInterval(updateTimer, 1000);
    }

    startSailing() {
        this.state.currentTurn++;
        this.currentStory = window.sailingEncounters;
        this.ui.hideAllScreens();
        this.ui.gameplayUI.classList.remove('hidden');

        this.ui.updateScoreUI(this.state.runScore);
        this.ui.renderInventory(this.state.inventory, this.itemsData, this.state.isRunActive);
        this.loadScene('calm_waters');
    }

    startStory(story) {
        if (this.timerInterval) clearInterval(this.timerInterval);
        this.currentStory = story;
        this.ui.hideAllScreens();
        this.ui.gameplayUI.classList.remove('hidden');

        this.ui.updateScoreUI(this.state.runScore);
        this.ui.renderInventory(this.state.inventory, this.itemsData, this.state.isRunActive);
        this.ui.renderObjectives(story.bounties, this.state.flags);

        // Narrative reminder of objectives at the start
        if (story.bounties && story.bounties.length > 0 && story.scenes.start) {
            const reminder = "MISSION PARAMETERS:\n" + story.bounties.map(b => " - " + b.label).join("\n");
            // We use a temporary copy of the text to not mutate the original data permanently across runs
            this.currentSceneId = 'start';
            const originalText = story.scenes.start.text;
            this.loadScene('start');
            this.ui.storyText.innerText = reminder + "\n\n---\n\n" + this.ui.storyText.innerText;
        } else {
            this.loadScene('start');
        }
    }

    loadScene(sceneId) {
        if (!this.currentStory) return;
        const scene = this.currentStory.scenes[sceneId];
        if (!scene) return console.error(`Scene ${sceneId} missing`);

        this.currentSceneId = sceneId;
        this.state.saveGame();
        this.currentLineIndex = 0;

        if (scene.image) {
            this.ui.backgroundLayer.style.backgroundImage = `url('${scene.image}')`;
        }

        this.ui.choicesContainer.classList.add('hidden');
        this.ui.dialogueBox.classList.remove('hidden');
        this.renderCurrentLine();
    }

    renderCurrentLine() {
        const scene = this.currentStory.scenes[this.currentSceneId];
        const line = scene.text[this.currentLineIndex];
        const hasMore = this.currentLineIndex < scene.text.length - 1;
        this.ui.renderCurrentLine(line, hasMore);
    }

    handleInput() {
        if (!this.currentStory) return;
        if (!this.ui.choicesContainer.classList.contains('hidden')) return;

        const scene = this.currentStory.scenes[this.currentSceneId];
        if (this.currentLineIndex < scene.text.length - 1) {
            this.currentLineIndex++;
            this.renderCurrentLine();
        } else {
            this.showChoices();
        }
    }

    showChoices() {
        const scene = this.currentStory.scenes[this.currentSceneId];
        this.ui.showChoices(
            scene.choices,
            this.state.combatPower,
            (c) => this.logic.checkConditions(c, this.state.inventory, this.state.flags, this.state.runScore, this.state.combatPower),
            (c) => this.handleChoice(c)
        );
    }

    handleChoice(choice) {
        const outcome = this.logic.resolveChoice(choice);

        this.logic.processEffects(outcome, this.state.inventory, this.state.flags, () => {
            this.ui.renderInventory(this.state.inventory, this.itemsData, this.state.isRunActive);
            if (this.currentStory && this.currentStory.bounties) {
                this.ui.renderObjectives(this.currentStory.bounties, this.state.flags);
            }
        });

        if (outcome.score) {
            this.state.runScore += outcome.score;
            this.ui.updateScoreUI(this.state.runScore);
        }

        if (outcome.type === 'ending') {
            this.handleEnding(outcome);
        } else {
            let target = this.logic.calculateCombatTarget(outcome, this.state.combatPower);
            if (target === 'story_select') this.openStorySelection();
            else if (target) this.loadScene(target);
        }
    }

    handleEnding(outcome) {
        this.state.unlockEnding(outcome.endingId);

        if (outcome.isDeath) {
            // Track failure - story is lost for this run
            if (this.currentStory.id !== 'intro' && this.currentStory.id !== 'void_haze' && this.currentStory.id !== 'sailing_encounters') {
                this.state.failedStories.push(this.currentStory.id);
            }

            // Death Penalty: Go to Void Haze, Skip Shop, Penalize Turns
            this.state.currentTurn += 2; // Penalty for reconstituting
            this.currentStory = window.voidHazeStory;
            this.loadScene('start');
        } else {
            this.state.completedStories.push(this.currentStory.id);
            if (this.currentStory.id !== 'intro') this.state.currentTurn++;

            if (this.currentStory.id === 'finale') {
                // RUN COMPLETE: Stop clock and check best time
                if (this.state.startTime) {
                    const runTime = Date.now() - this.state.startTime;
                    const isNewBest = this.state.updateBestTime(runTime);
                    outcome.message += `\n\nRun Time: ${this.ui.formatTime(runTime)}` + (isNewBest ? " (NEW BEST!)" : "");
                }
                this.showGameOver(outcome.message, true);
            } else if (this.currentStory.id === 'intro') {
                this.openStorySelection();
            } else {
                this.currentSP = this.ui.showBlessingScreen(
                    this.currentStory,
                    this.state.flags,
                    0,
                    this.state.combatPower,
                    this.state.maxBlessings,
                    this.state.inventory,
                    (id, cost, el) => this.buyBlessing(id, cost, el)
                );
            }
        }
    }

    buyBlessing(itemId, cost, cardElement) {
        if (this.state.hasBoughtBlessingThisWorld) return alert("One blessing per world.");

        let powerupCount = 0;
        this.state.inventory.forEach(id => {
            if (window.items[id] && window.items[id].type === 'powerup') powerupCount++;
        });
        if (powerupCount >= this.state.maxBlessings) return alert("Max blessings reached.");

        if (this.currentSP >= cost) {
            this.currentSP -= cost;
            this.state.inventory.add(itemId);
            this.state.combatPower++;

            const def = window.items[itemId];
            if (def && def.bonusPower) this.state.combatPower += def.bonusPower;

            this.state.hasBoughtBlessingThisWorld = true;
            this.ui.updateSPDisplay(this.currentSP);
            this.ui.updateCPDisplay(this.state.combatPower, this.state.maxBlessings);

            cardElement.style.borderColor = "#4caf50";
            cardElement.innerHTML += `<div style="color:#4caf50; font-weight:bold;">ACQUIRED</div>`;
            cardElement.onclick = null;
        } else {
            cardElement.style.animation = "shake 0.5s";
            setTimeout(() => cardElement.style.animation = "", 500);
        }
    }

    cleanupRun() {
        const kept = new Set();
        this.state.inventory.forEach(id => {
            if (window.items[id] && window.items[id].type === 'powerup') kept.add(id);
        });
        this.state.inventory = kept;
        this.state.flags.clear();
        this.state.hasBoughtBlessingThisWorld = false;

        this.openStorySelection();
    }

    showGameOver(message, isVictory) {
        this.state.isRunActive = false;
        localStorage.removeItem('cyoa_save_data');

        const isNewHigh = this.state.updateHighScore(this.state.runScore);
        if (isNewHigh) this.ui.updateHighScoreUI(this.state.highScore);

        this.ui.showGameOver(message, isVictory, this.state.runScore, this.state.highScore);
    }

    openEndingsGallery() {
        this.ui.hideAllScreens();
        this.ui.endingsScreen.classList.remove('hidden');
        this.ui.renderEndingsGallery(this.storiesData, this.state.discoveredEndings);
    }

    // Proxy for Main.js
    hasSave() { return this.state.hasSave(); }
    loadGame() {
        const data = this.state.loadGame();
        if (!data) return;

        this.state.isRunActive = true;
        this.ui.updateScoreUI(this.state.runScore);
        this.ui.renderInventory(this.state.inventory, this.itemsData, this.state.isRunActive);

        if (data.currentStoryId) {
            const story = this.storiesData.find(s => s.id === data.currentStoryId);
            if (story) {
                this.currentStory = story;
                this.ui.hideAllScreens();
                this.ui.gameplayUI.classList.remove('hidden');
                this.loadScene(data.currentSceneId);
            } else {
                this.openStorySelection();
            }
        } else {
            this.openStorySelection();
        }
    }
}
