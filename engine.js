class Engine {
    constructor(storiesData, itemsData, introStoryData) {
        this.storiesData = storiesData;
        this.itemsData = itemsData || {};
        this.introStoryData = introStoryData;
        this.currentStory = null;
        this.currentSceneId = null;
        this.currentLineIndex = 0;

        // Run State
        this.runScore = 0;
        this.completedStories = []; // Array of story IDs
        this.inventory = new Set();
        this.flags = new Set();
        this.flags = new Set();
        this.isRunActive = false;
        this.currentTurn = 1;

        this.highScore = parseInt(localStorage.getItem('cyoa_high_score')) || 0;

        // Load discovered endings (stored as array of IDs)
        this.discoveredEndings = JSON.parse(localStorage.getItem('cyoa_discovered_endings')) || [];

        // DOM Elements
        this.backgroundLayer = document.getElementById('background-layer');
        this.storyText = document.getElementById('story-text');
        this.dialogueBox = document.getElementById('dialogue-box');
        this.continueIndicator = document.getElementById('continue-indicator');
        this.choicesContainer = document.getElementById('choices-container');
        this.storyContainer = document.getElementById('story-container');
        this.gameplayUI = document.getElementById('gameplay-ui');

        // Inventory Elements
        this.inventoryDisplay = document.getElementById('inventory-display');
        this.inventoryItems = document.getElementById('inventory-items');

        // Score Elements
        this.highScoreDisplay = document.getElementById('high-score-display');
        this.currentScoreDisplay = document.getElementById('current-score-display');
        this.finalScoreDisplay = document.getElementById('final-score-display');

        // Endings Gallery Elements
        this.endingsScreen = document.getElementById('endings-screen');
        this.endingsGrid = document.getElementById('endings-grid');
        this.endingsBtn = document.getElementById('endings-btn');
        this.closeEndingsBtn = document.getElementById('close-endings-btn');

        // Story Selection Elements
        this.storySelectionScreen = document.getElementById('story-selection-screen');
        this.storiesGrid = document.getElementById('stories-grid');
        this.storySelectBtn = document.getElementById('story-select-btn');
        this.closeStorySelectBtn = document.getElementById('close-story-select-btn');

        // Bind input handler
        this.gameplayUI.addEventListener('click', () => this.handleInput());

        // Bind Gallery Handlers
        if (this.endingsBtn) {
            this.endingsBtn.addEventListener('click', () => this.openEndingsGallery());
        }
        if (this.closeEndingsBtn) {
            this.closeEndingsBtn.addEventListener('click', () => {
                this.endingsScreen.classList.add('hidden');
                document.getElementById('main-menu').classList.remove('hidden');
            });
        }

        // Bind Story Selection Handlers
        if (this.storySelectBtn) {
            this.storySelectBtn.addEventListener('click', () => this.openStorySelection());
        }
        if (this.closeStorySelectBtn) {
            this.closeStorySelectBtn.addEventListener('click', () => {
                this.storySelectionScreen.classList.add('hidden');
                document.getElementById('main-menu').classList.remove('hidden');
            });
        }

        // Init UI
        this.updateHighScoreUI();
    }

    startNewRun() {
        localStorage.removeItem('cyoa_save_data');
        this.runScore = 0;
        this.completedStories = [];
        this.inventory = new Set();
        this.flags = new Set();
        this.isRunActive = true;
        this.currentTurn = 1;

        // Start Intro Story
        if (this.introStoryData) {
            this.currentStory = this.introStoryData;
            document.getElementById('main-menu').classList.add('hidden');
            this.storySelectionScreen.classList.add('hidden');
            document.getElementById('gameplay-ui').classList.remove('hidden');
            this.start();
        } else {
            this.openStorySelection(true); // Don't save empty state immediately
            this.renderInventory();
        }
    }

    openStorySelection(skipSave = false) {
        this.currentStory = null;
        if (!skipSave) {
            this.saveGame(); // Auto-save at selection
        }
        document.getElementById('gameplay-ui').classList.add('hidden'); // Fix: Hide gameplay UI
        document.getElementById('main-menu').classList.add('hidden');
        this.storySelectionScreen.classList.remove('hidden');
        this.renderStoriesGrid();
    }

    renderStoriesGrid() {
        this.storiesGrid.innerHTML = '';

        // Add Run Status Header
        const statusHeader = document.createElement('div');
        statusHeader.style.gridColumn = '1 / -1';
        statusHeader.style.color = '#fff';
        statusHeader.style.marginBottom = '1rem';
        statusHeader.innerText = `Current Run Score: ${this.runScore} | Current Turn: ${this.currentTurn} | Missions Completed: ${this.completedStories.length}`;
        this.storiesGrid.appendChild(statusHeader);

        let availableCount = 0;

        this.storiesData.forEach(story => {
            // Hide stories marked as hidden (e.g., Finale)
            if (story.isHidden) return;

            const isCompleted = this.completedStories.includes(story.id);
            const startTurn = story.startTurn || 1;
            const endTurn = story.endTurn || 999;
            const isAvailable = this.currentTurn >= startTurn && this.currentTurn <= endTurn;

            // Logic:
            // - If Completed: Show it (Visual history), but it doesn't count as "Available" for the game loop.
            // - If Expired (Not Completed & Not Available): Hide it.

            if (isCompleted) {
                // Show but don't count as new
            } else if (!isAvailable) {
                return;
            } else {
                availableCount++;
            }

            const card = document.createElement('div');
            card.classList.add('story-card');
            if (isCompleted) {
                card.classList.add('completed');
                card.style.opacity = '0.5';
                card.style.pointerEvents = 'none';
            }

            card.innerHTML = `
                <img src="${story.coverImage}" class="story-cover">
                <div class="story-content">
                    <div class="story-title">${story.title} ${isCompleted ? '✅' : ''}</div>
                    <div class="story-desc">${story.description}</div>
                    <div class="story-footer" style="padding-top:10px; font-size: 0.8rem; color: #aaa;">
                        ${isCompleted ? 'Contract Complete' : `Available Turns: ${startTurn}-${endTurn}`}
                    </div>
                </div>
            `;

            if (!isCompleted) {
                card.addEventListener('click', () => {
                    this.startStory(story);
                });
            }

            this.storiesGrid.appendChild(card);
        });

        // Trigger Finale checks
        if (availableCount === 0) {
            const finale = this.storiesData.find(s => s.id === 'finale');
            if (finale) {
                console.log("No new contracts available. Triggering Finale.");
                this.startStory(finale);
            } else {
                this.showGameOver("No contracts remain. You drift in the Void until your supplies run out.\n\nRun Complete.", false);
            }
        }
    }

    startStory(story) {
        this.currentStory = story;
        this.storySelectionScreen.classList.add('hidden');
        document.getElementById('gameplay-ui').classList.remove('hidden');
        this.start();
    }

    start() {
        console.log("Engine started");
        // Don't reset runScore here, just UI
        this.updateScoreUI();
        this.renderInventory();
        this.loadScene('start');
    }

    loadScene(sceneId) {
        if (!this.currentStory) return;

        const scene = this.currentStory.scenes[sceneId];
        if (!scene) {
            console.error(`Scene ${sceneId} not found!`);
            return;
        }

        this.currentSceneId = sceneId;
        this.saveGame(); // Auto-save on scene load
        this.currentLineIndex = 0;

        // Update Background (if provided)
        if (scene.image) {
            this.backgroundLayer.style.backgroundImage = `url('${scene.image}')`;
        }

        // Reset UI
        this.choicesContainer.classList.add('hidden');
        this.choicesContainer.innerHTML = ''; // Clear old choices
        this.dialogueBox.classList.remove('hidden'); // Ensure box is visible

        this.renderCurrentLine();
    }

    renderCurrentLine() {
        const scene = this.currentStory.scenes[this.currentSceneId];
        const line = scene.text[this.currentLineIndex];

        this.storyText.innerText = line;

        // Show "Continue" indicator if there are more lines
        if (this.currentLineIndex < scene.text.length - 1) {
            this.continueIndicator.classList.remove('hidden');
        } else {
            this.continueIndicator.classList.add('hidden');
        }
    }

    handleInput() {
        if (!this.currentStory) return; // Fix: Prevent error if story is null
        const scene = this.currentStory.scenes[this.currentSceneId];

        // If choices are already showing, ignore clicks on the text box area so we don't accidentally skip or glitch
        if (!this.choicesContainer.classList.contains('hidden')) {
            return;
        }

        // Advance Text
        if (this.currentLineIndex < scene.text.length - 1) {
            this.currentLineIndex++;
            this.renderCurrentLine();
        } else {
            // End of text for this scene, show choices
            this.showChoices();
        }
    }

    showChoices() {
        const scene = this.currentStory.scenes[this.currentSceneId];

        this.choicesContainer.innerHTML = ''; // Clear previous

        scene.choices.forEach(choice => {
            // Check Conditions
            if (!this.checkConditions(choice)) {
                return; // Skip this choice if conditions aren't met
            }

            const btn = document.createElement('button');
            btn.classList.add('choice-btn', 'btn');
            btn.innerText = choice.label;

            btn.addEventListener('click', (e) => {
                e.stopPropagation(); // Prevent bubbling to storyContainer

                // Resolve Outcome (Deterministic or Probabilistic)
                const outcome = this.resolveChoice(choice);

                // Process Effects
                this.processEffects(outcome);

                // Add Score to RUN SCORE
                if (outcome.score) {
                    this.runScore += outcome.score; // Cumulative
                    this.updateScoreUI();
                }

                if (outcome.type === 'ending') {
                    this.handleEnding(outcome);
                } else if (outcome.target === 'story_select') {
                    this.openStorySelection();
                } else if (outcome.target) {
                    this.loadScene(outcome.target);
                }
            });

            this.choicesContainer.appendChild(btn);
        });

        this.choicesContainer.classList.remove('hidden');
    }

    resolveChoice(choice) {
        // If simple choice, return self
        if (!choice.outcomes) return choice;

        const roll = Math.random() * 100;
        let cumulative = 0;

        for (const outcome of choice.outcomes) {
            cumulative += outcome.chance;
            if (roll < cumulative) {
                console.log(`RNG: Rolled ${roll.toFixed(2)} against ${cumulative}. Result:`, outcome);
                return outcome;
            }
        }

        // Fallback to last outcome if rounding errors
        return choice.outcomes[choice.outcomes.length - 1];
    }

    checkConditions(choice) {
        if (!choice.conditions) return true;

        const { hasItem, missingItem, hasFlag, missingFlag, minRunScore, maxRunScore } = choice.conditions;

        if (hasItem && !this.inventory.has(hasItem)) return false;
        if (missingItem && this.inventory.has(missingItem)) return false;
        if (hasFlag && !this.flags.has(hasFlag)) return false;
        if (missingFlag && this.flags.has(missingFlag)) return false;

        if (minRunScore !== undefined && this.runScore < minRunScore) return false;
        if (maxRunScore !== undefined && this.runScore > maxRunScore) return false;

        return true;
    }

    processEffects(choice) {
        if (!choice.effects) return;

        const { gainItem, loseItem, setFlag } = choice.effects;

        if (gainItem) {
            this.inventory.add(gainItem);
            this.renderInventory();
        }
        if (loseItem) {
            this.inventory.delete(loseItem);
            this.renderInventory();
        }
        if (setFlag) {
            this.flags.add(setFlag);
        }
    }

    renderInventory() {
        if (!this.inventoryDisplay || !this.inventoryItems) return;

        // Only show if we are in game
        if (this.inventory.size > 0 && this.isRunActive) {
            this.inventoryDisplay.classList.remove('hidden');
        } else {
            this.inventoryDisplay.classList.add('hidden');
            return;
        }

        this.inventoryItems.innerHTML = '';

        this.inventory.forEach(itemId => {
            const itemMeta = this.itemsData[itemId];
            const label = itemMeta ? itemMeta.label : itemId;
            const icon = itemMeta ? itemMeta.icon : '📦';

            const el = document.createElement('div');
            el.classList.add('inv-item');
            el.innerHTML = `<span class="inv-icon">${icon}</span> ${label}`;
            this.inventoryItems.appendChild(el);
        });
    }

    updateScoreUI() {
        if (this.currentScoreDisplay) {
            this.currentScoreDisplay.innerText = this.runScore;
        }
    }

    handleEnding(choice) {
        const isDeath = choice.isDeath;
        const endingId = choice.endingId;
        const message = choice.message;

        // Unlock ending
        if (endingId && !this.discoveredEndings.includes(endingId)) {
            this.discoveredEndings.push(endingId);
            localStorage.setItem('cyoa_discovered_endings', JSON.stringify(this.discoveredEndings));
        }

        if (isDeath) {
            // Run Failed
            this.showGameOver(message, false);
        } else {
            // Story Completed (Survival)
            this.completedStories.push(this.currentStory.id);

            // Increment Turn (if not intro)
            if (this.currentStory.id !== 'intro') {
                this.currentTurn++;
            }

            // Check if ALL stories completed (unlikely now with turn limits, but good safe guard)
            // Or maybe check if NO stories are available next turn? 
            // For now, infinite runs until death or no options.

            // Victory Condition: Finale Completed
            if (this.currentStory.id === 'finale') {
                this.showGameOver(message, true);
            } else {
                // Continue Run
                this.showStoryComplete(message);
            }
        }
    }

    showStoryComplete(message) {
        // Re-use Ending Screen but change button to "Next Story"
        document.getElementById('gameplay-ui').classList.add('hidden');
        const endingScreen = document.getElementById('ending-screen');
        const endingTitle = document.getElementById('ending-title');
        const endingMessage = document.getElementById('ending-message');
        const restartBtn = document.getElementById('restart-btn');

        endingTitle.innerText = "Chapter Complete";
        endingMessage.innerText = message + "\n\nYour journey continues...";
        this.finalScoreDisplay.innerText = `Current Run Score: ${this.runScore}`;

        restartBtn.innerText = "Next Chapter";

        endingScreen.classList.remove('hidden');

        restartBtn.onclick = () => {
            endingScreen.classList.add('hidden');
            this.openStorySelection();
        };
    }

    showGameOver(message, isVictory) {
        this.isRunActive = false; // Ensure run is marked inactive
        localStorage.removeItem('cyoa_save_data'); // Clear save on end logic
        document.getElementById('gameplay-ui').classList.add('hidden');
        const endingScreen = document.getElementById('ending-screen');
        const endingTitle = document.getElementById('ending-title');
        const endingMessage = document.getElementById('ending-message');
        const restartBtn = document.getElementById('restart-btn');

        endingTitle.innerText = isVictory ? "Victory!" : "Game Over";
        endingMessage.innerText = message;

        // Handle High Score
        if (this.runScore > this.highScore) {
            this.highScore = this.runScore;
            localStorage.setItem('cyoa_high_score', this.highScore);
            this.updateHighScoreUI();
            this.finalScoreDisplay.innerText = `New High Score: ${this.runScore}!`;
        } else {
            this.finalScoreDisplay.innerText = `Final Score: ${this.runScore}`;
        }

        restartBtn.innerText = "Return to Menu";
        endingScreen.classList.remove('hidden');

        // Clean up old listeners to avoid duplicates if possible, or just overwrite onclick
        restartBtn.onclick = () => {
            location.reload(); // Reload to reset state cleanly
        };
    }

    // Save System
    hasSave() {
        return !!localStorage.getItem('cyoa_save_data');
    }

    saveGame() {
        if (!this.isRunActive) return; // Don't save if run ended

        const state = {
            runScore: this.runScore,
            completedStories: this.completedStories,
            inventory: Array.from(this.inventory),
            flags: Array.from(this.flags),
            isRunActive: this.isRunActive,
            currentTurn: this.currentTurn,
            currentStoryId: this.currentStory ? this.currentStory.id : null,
            currentSceneId: this.currentSceneId
        };
        localStorage.setItem('cyoa_save_data', JSON.stringify(state));
    }

    loadGame() {
        const json = localStorage.getItem('cyoa_save_data');
        if (!json) return;

        try {
            const state = JSON.parse(json);
            this.runScore = state.runScore || 0;
            this.completedStories = state.completedStories || [];
            this.inventory = new Set(state.inventory || []);
            this.flags = new Set(state.flags || []);
            this.isRunActive = state.isRunActive;
            this.currentTurn = state.currentTurn || 1;

            this.renderInventory();
            this.updateScoreUI();

            if (state.currentStoryId) {
                // Resume in Story
                const story = this.storiesData.find(s => s.id === state.currentStoryId);
                if (story) {
                    this.currentStory = story;
                    document.getElementById('main-menu').classList.add('hidden');
                    this.storySelectionScreen.classList.add('hidden');
                    document.getElementById('gameplay-ui').classList.remove('hidden');
                    this.loadScene(state.currentSceneId);
                } else {
                    console.error("Saved story not found");
                    this.openStorySelection();
                }
            } else {
                // Resume at Selection
                this.openStorySelection();
            }
        } catch (e) {
            console.error("Failed to load save", e);
            localStorage.removeItem('cyoa_save_data');
        }
    }

    openEndingsGallery() {
        document.getElementById('main-menu').classList.add('hidden');
        this.endingsScreen.classList.remove('hidden');
        this.renderEndingsGallery();
    }

    renderEndingsGallery() {
        this.endingsGrid.innerHTML = '';

        this.storiesData.forEach(story => {
            // Create Header
            const header = document.createElement('h3');
            header.innerText = story.title;
            header.style.gridColumn = "1 / -1";
            header.style.marginTop = "1rem";
            header.style.borderBottom = "1px solid rgba(255,255,255,0.2)";
            this.endingsGrid.appendChild(header);

            if (story.endings) {
                Object.keys(story.endings).forEach(id => {
                    const data = story.endings[id];
                    const isUnlocked = this.discoveredEndings.includes(id);

                    const card = document.createElement('div');
                    card.classList.add('ending-card');
                    if (!isUnlocked) card.classList.add('locked');

                    const imgHTML = isUnlocked
                        ? `<img src="${data.image}" class="ending-thumb">`
                        : `<div class="ending-thumb" style="display:flex;align-items:center;justify-content:center;font-size:2rem;background:#222;">🔒</div>`;

                    const title = isUnlocked ? data.title : '???';

                    card.innerHTML = `
                        ${imgHTML}
                        <div class="ending-title">${title}</div>
                    `;
                    this.endingsGrid.appendChild(card);
                });
            }
        });
    }

    updateHighScoreUI() {
        if (this.highScoreDisplay) {
            this.highScoreDisplay.innerText = `Total High Score: ${this.highScore}`;
        }
    }
}
