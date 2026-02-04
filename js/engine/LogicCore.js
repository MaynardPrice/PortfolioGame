class LogicCore {
    constructor(engine) {
        this.engine = engine;
    }

    resolveChoice(choice) {
        if (!choice.outcomes) return choice;

        const roll = Math.random() * 100;
        let cumulative = 0;
        for (const outcome of choice.outcomes) {
            cumulative += outcome.chance;
            if (roll < cumulative) {
                console.log(`RNG: Rolled ${roll.toFixed(2)} vs ${cumulative}.`, outcome);
                return outcome;
            }
        }
        return choice.outcomes[choice.outcomes.length - 1];
    }

    checkConditions(choice, inventory, flags, runScore, combatPower) {
        if (!choice.conditions) return true;

        const { hasItem, missingItem, hasFlag, missingFlag, minRunScore, maxRunScore, hasBlessing, hasAny } = choice.conditions;

        if (hasItem && !inventory.has(hasItem)) return false;
        if (missingItem && inventory.has(missingItem)) return false;
        if (hasFlag && !flags.has(hasFlag)) return false;
        if (missingFlag && flags.has(missingFlag)) return false;
        if (hasBlessing && !inventory.has(hasBlessing)) return false;

        if (hasAny && Array.isArray(hasAny)) {
            if (!hasAny.some(id => inventory.has(id))) return false;
        }

        if (minRunScore !== undefined && runScore < minRunScore) return false;
        if (maxRunScore !== undefined && runScore > maxRunScore) return false;

        return true;
    }

    processEffects(choice, inventory, flags, renderInvCallback) {
        if (!choice.effects) return;
        const { gainItem, loseItem, setFlag } = choice.effects;

        if (gainItem) {
            inventory.add(gainItem);
            renderInvCallback();
        }
        if (loseItem) {
            inventory.delete(loseItem);
            renderInvCallback();
        }
        if (setFlag) {
            flags.add(setFlag);
        }
    }

    calculateCombatTarget(choice, combatPower) {
        if (choice.dangerLevel === undefined) return choice.target;

        if (combatPower > choice.dangerLevel) return choice.targetWin;
        if (combatPower < choice.dangerLevel) return choice.targetLose;
        return choice.targetDraw || choice.targetLose;
    }
}

window.LogicCore = LogicCore;
