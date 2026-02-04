class UIManager {
    constructor(engine) {
        this.engine = engine;

        // Background
        this.backgroundLayer = document.getElementById('background-layer');

        // Dialogue
        this.storyText = document.getElementById('story-text');
        this.dialogueBox = document.getElementById('dialogue-box');
        this.continueIndicator = document.getElementById('continue-indicator');

        // Choices
        this.choicesContainer = document.getElementById('choices-container');

        // UI Containers
        this.gameplayUI = document.getElementById('gameplay-ui');
        this.mainMenu = document.getElementById('main-menu');

        // Status Panels (Pinned above narration)
        this.inventoryDisplay = document.getElementById('inventory-display');
        this.inventoryItems = document.getElementById('inventory-items');
        this.blessingsDisplay = document.getElementById('blessings-display');
        this.blessingsItems = document.getElementById('blessings-items');
        this.objectivesDisplay = document.getElementById('objectives-display');
        this.objectivesItems = document.getElementById('objectives-items');

        // Score
        this.highScoreDisplay = document.getElementById('high-score-display');
        this.currentScoreDisplay = document.getElementById('current-score-display');
        this.finalScoreDisplay = document.getElementById('final-score-display');
        this.bestTimeDisplay = document.getElementById('best-time-display');

        // Blessings/Shop Screen
        this.blessingScreen = document.getElementById('blessing-screen');
        this.bountyList = document.getElementById('bounty-list');
        this.spDisplay = document.getElementById('sp-display');
        this.cpDisplay = document.getElementById('cp-display');
        this.blessingsGrid = document.getElementById('blessings-grid');

        // Endings Gallery
        this.endingsScreen = document.getElementById('endings-screen');
        this.endingsGrid = document.getElementById('endings-grid');

        // Story Selection
        this.storySelectionScreen = document.getElementById('story-selection-screen');
        this.storiesGrid = document.getElementById('stories-grid');
    }

    renderCurrentLine(line, hasMore) {
        this.storyText.innerText = line;
        if (hasMore) {
            this.continueIndicator.classList.remove('hidden');
        } else {
            this.continueIndicator.classList.add('hidden');
        }
    }

    renderInventory(inventory, itemsData, isRunActive) {
        // Hide panels if run is inactive
        if (!isRunActive) {
            if (this.inventoryDisplay) this.inventoryDisplay.classList.add('hidden');
            if (this.blessingsDisplay) this.blessingsDisplay.classList.add('hidden');
            return;
        }

        const items = [];
        const blessings = [];

        inventory.forEach(itemId => {
            const def = itemsData[itemId] || (window.items ? window.items[itemId] : null) || { label: itemId, icon: '📦', type: 'item' };
            if (def.type === 'powerup') {
                blessings.push({ id: itemId, ...def });
            } else {
                items.push({ id: itemId, ...def });
            }
        });

        // Render Normal Items
        if (items.length > 0) {
            this.inventoryDisplay.classList.remove('hidden');
            this.inventoryItems.innerHTML = '';
            items.forEach(item => {
                const el = document.createElement('div');
                el.classList.add('inv-item');
                el.innerHTML = `<span class="inv-icon">${item.icon}</span> ${item.label}`;
                this.inventoryItems.appendChild(el);
            });
        } else {
            this.inventoryDisplay.classList.add('hidden');
        }

        // Render Blessings
        if (blessings.length > 0) {
            this.blessingsDisplay.classList.remove('hidden');
            this.blessingsItems.innerHTML = '';
            blessings.forEach(item => {
                const el = document.createElement('div');
                el.classList.add('inv-item');
                el.innerHTML = `<span class="inv-icon">${item.icon}</span> ${item.label}`;
                this.blessingsItems.appendChild(el);
            });
        } else {
            this.blessingsDisplay.classList.add('hidden');
        }
    }

    updateScoreUI(score) {
        if (this.currentScoreDisplay) {
            this.currentScoreDisplay.innerText = score;
        }
    }

    updateHighScoreUI(score, bestTime) {
        if (this.highScoreDisplay) {
            let text = `High Score: ${score}`;
            if (bestTime && bestTime !== Infinity) {
                text += ` | Best Time: ${this.formatTime(bestTime)}`;
            }
            this.highScoreDisplay.innerText = text;
        }
    }

    formatTime(ms) {
        if (!ms || ms === Infinity) return "00:00";
        const totalSeconds = Math.floor(ms / 1000);
        const mins = Math.floor(totalSeconds / 60);
        const secs = totalSeconds % 60;
        return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    }

    showChoices(choices, combatPower, checkConditionsCallback, handleChoiceCallback) {
        this.choicesContainer.innerHTML = '';

        choices.forEach(choice => {
            if (!checkConditionsCallback(choice)) return;

            const btn = document.createElement('button');
            btn.classList.add('choice-btn', 'btn');

            let labelText = choice.label;

            // Combat Threat Assessment
            if (choice.dangerLevel !== undefined) {
                const diff = combatPower - choice.dangerLevel;
                let threatLabel = "";
                let threatColor = "";

                if (diff >= 0) {
                    threatLabel = `[SAFE - CP:${combatPower} vs ${choice.dangerLevel}]`;
                    threatColor = "#4caf50";
                } else if (diff === -1 || diff === -2) {
                    threatLabel = `[RISKY - CP:${combatPower} vs ${choice.dangerLevel}]`;
                    threatColor = "#ff9800";
                } else {
                    threatLabel = `[DEADLY - CP:${combatPower} vs ${choice.dangerLevel}]`;
                    threatColor = "#f44336";
                }
                labelText += ` <span style="color:${threatColor}; font-size:0.8em; margin-left:5px;">${threatLabel}</span>`;
            }

            btn.innerHTML = labelText;
            btn.onclick = (e) => {
                e.stopPropagation();
                handleChoiceCallback(choice);
            };
            this.choicesContainer.appendChild(btn);
        });

        this.choicesContainer.classList.remove('hidden');
    }

    renderStoriesGrid(storiesData, completedStories, failedStories, currentTurn, runScore, combatPower, onStartStory, onStartSailing) {
        this.storiesGrid.innerHTML = '';
        const statusHeader = document.createElement('div');
        statusHeader.style.gridColumn = '1 / -1';
        statusHeader.style.color = '#fff';
        statusHeader.style.marginBottom = '1.5rem';
        statusHeader.style.display = 'flex';
        statusHeader.style.justifyContent = 'space-between';
        statusHeader.style.alignItems = 'center';
        statusHeader.style.background = 'rgba(255,255,255,0.05)';
        statusHeader.style.padding = '1rem';
        statusHeader.style.borderRadius = '8px';

        statusHeader.innerHTML = `
            <div>
                <strong>Year ${currentTurn} / 10</strong><br>
                <small style="color: #aaa;">Missions: ${completedStories.length} | Score: ${runScore}</small>
            </div>
            <div id="live-timer" style="font-family: monospace; font-size: 1.2rem; color: #00ff00; text-shadow: 0 0 10px rgba(0,255,0,0.5);">
                00:00
            </div>
        `;

        const sailBtn = document.createElement('button');
        sailBtn.classList.add('btn');
        sailBtn.style.width = '200px';
        sailBtn.style.padding = '0.5rem 1rem';
        sailBtn.style.fontSize = '0.9rem';
        sailBtn.innerText = "⛵ Sail the Sea (Spend 1 Turn)";
        sailBtn.onclick = onStartSailing;

        statusHeader.appendChild(sailBtn);
        this.storiesGrid.appendChild(statusHeader);

        let availableCount = 0;
        storiesData.forEach(story => {
            availableCount++;

            // Calculate Danger Estimate
            let maxDanger = 0;
            Object.values(story.scenes).forEach(scene => {
                if (scene.choices) {
                    scene.choices.forEach(choice => {
                        if (choice.dangerLevel !== undefined) {
                            maxDanger = Math.max(maxDanger, choice.dangerLevel);
                        }
                    });
                }
            });

            let threatLabel = "SAFE";
            let threatColor = "#4caf50";
            if (maxDanger > combatPower + 2) {
                threatLabel = "DEADLY";
                threatColor = "#f44336";
            } else if (maxDanger > combatPower) {
                threatLabel = "RISKY";
                threatColor = "#ff9800";
            }

            const card = document.createElement('div');
            card.classList.add('story-card');

            card.innerHTML = `
                <div style="position: absolute; top: 10px; right: 10px; background: ${threatColor}; color: #fff; padding: 2px 8px; border-radius: 4px; font-size: 0.7rem; font-weight: bold; z-index: 10; border: 1px solid rgba(255,255,255,0.2);">
                    ${threatLabel} (Lv.${maxDanger})
                </div>
                <img src="${story.coverImage}" class="story-cover">
                <div class="story-content">
                    <div class="story-title">${story.title}</div>
                    <div class="story-desc">${story.description}</div>
                    <div class="story-footer" style="padding-top:10px; font-size: 0.8rem; color: #aaa;">
                        New anomaly detected.
                    </div>
                </div>
            `;

            card.addEventListener('click', () => onStartStory(story));
            this.storiesGrid.appendChild(card);
        });

        return availableCount;
    }

    renderObjectives(bounties, flags) {
        if (!this.objectivesDisplay || !this.objectivesItems) return;

        if (!bounties || bounties.length === 0) {
            this.objectivesDisplay.classList.add('hidden');
            return;
        }

        this.objectivesDisplay.classList.remove('hidden');
        this.objectivesItems.innerHTML = '';

        bounties.forEach(b => {
            const isDone = flags.has(b.flag);
            const el = document.createElement('div');
            el.classList.add('inv-item');
            if (!isDone) el.classList.add('pending');

            el.innerHTML = `<span class="inv-icon">${isDone ? '✅' : '🎯'}</span> ${b.label}`;
            this.objectivesItems.appendChild(el);
        });
    }

    showBlessingScreen(story, flags, currentSP, combatPower, maxBlessings, inventory, onBuy) {
        this.gameplayUI.classList.add('hidden');
        this.blessingScreen.classList.remove('hidden');

        // Bounties
        this.bountyList.innerHTML = '';
        let totalSP = 1; // Base point
        this.bountyList.innerHTML += `<li class="bounty-item completed"><span>Contract Completed</span><span>+1 SP</span></li>`;

        (story.bounties || []).forEach(obj => {
            const isDone = flags.has(obj.flag);
            if (isDone) totalSP += obj.reward;
            const li = document.createElement('li');
            li.classList.add('bounty-item');
            if (isDone) li.classList.add('completed');
            li.innerHTML = `<span>${obj.label}</span><span>${isDone ? '+' + obj.reward + ' SP' : 'Pending'}</span>`;
            this.bountyList.appendChild(li);
        });

        this.updateSPDisplay(totalSP);
        this.updateCPDisplay(combatPower, maxBlessings);

        // Blessings Grid
        this.blessingsGrid.innerHTML = '';
        const blessings = story.blessings || [];
        if (blessings.length === 0) {
            this.blessingsGrid.innerHTML = "<p>No blessings available in this realm.</p>";
        }

        blessings.forEach(b => {
            const itemDef = window.items[b.itemId];
            if (!itemDef) return;

            const card = document.createElement('div');
            card.classList.add('blessing-card');
            if (inventory.has(b.itemId)) {
                card.style.opacity = "0.5";
                card.style.border = "1px solid #555";
                card.innerHTML = `<div class="blessing-icon">${itemDef.icon}</div><strong>${itemDef.label}</strong><span style="color:#aaa;">Owned</span>`;
            } else {
                card.innerHTML = `<div class="blessing-icon">${itemDef.icon}</div><strong>${itemDef.label}</strong><div class="blessing-desc" style="font-size:0.8rem; color:#ccc;">${itemDef.desc || ""}</div><div class="blessing-cost">${b.cost} SP</div>`;
                card.onclick = () => onBuy(b.itemId, b.cost, card);
            }
            this.blessingsGrid.appendChild(card);
        });

        return totalSP;
    }

    updateSPDisplay(sp) {
        if (this.spDisplay) this.spDisplay.innerText = `Story Points: ${sp}`;
    }

    updateCPDisplay(cp, max) {
        if (this.cpDisplay) this.cpDisplay.innerText = `Power Tier: ${cp} (Max: ${max})`;
    }

    showGameOver(message, isVictory, score, highScore) {
        this.gameplayUI.classList.add('hidden');
        const endingTitle = document.getElementById('ending-title');
        const endingMessage = document.getElementById('ending-message');
        const restartBtn = document.getElementById('restart-btn');

        endingTitle.innerText = isVictory ? "Victory!" : "Game Over";
        endingMessage.innerText = message;

        if (score > highScore) {
            this.finalScoreDisplay.innerText = `New High Score: ${score}!`;
        } else {
            this.finalScoreDisplay.innerText = `Final Score: ${score}`;
        }

        this.endingsScreen.classList.add('hidden'); // Ensure gallery is closed
        document.getElementById('ending-screen').classList.remove('hidden');

        restartBtn.onclick = () => location.reload();
    }

    renderEndingsGallery(storiesData, discoveredEndings) {
        this.endingsGrid.innerHTML = '';
        storiesData.forEach(story => {
            if (!story.endings) return;

            const section = document.createElement('div');
            section.classList.add('ending-section');

            const header = document.createElement('h3');
            header.innerText = story.title;
            header.classList.add('ending-section-title');
            section.appendChild(header);

            const grid = document.createElement('div');
            grid.classList.add('ending-row-grid');

            Object.keys(story.endings).forEach(id => {
                const data = story.endings[id];
                const isUnlocked = discoveredEndings.includes(id);
                const card = document.createElement('div');
                card.classList.add('ending-card');
                if (!isUnlocked) card.classList.add('locked');

                const imgHTML = isUnlocked
                    ? `<img src="${data.image}" class="ending-thumb">`
                    : `<div class="ending-thumb placeholder">🔒</div>`;

                card.innerHTML = `${imgHTML}<div class="ending-title">${isUnlocked ? data.title : '???'}</div>`;
                grid.appendChild(card);
            });

            section.appendChild(grid);
            this.endingsGrid.appendChild(section);
        });
    }

    hideAllScreens() {
        [this.mainMenu, this.gameplayUI, this.storySelectionScreen, this.blessingScreen, this.endingsScreen, document.getElementById('ending-screen')].forEach(s => {
            if (s) s.classList.add('hidden');
        });
    }
}

window.UIManager = UIManager;
