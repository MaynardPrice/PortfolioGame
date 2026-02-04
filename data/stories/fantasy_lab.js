window.stories.push({
    id: "fantasy_lab",
    title: "Contract: The Crystal Labyrinth",
    description: "Target: High Fantasy. Objective: Retrieve the Minotaur's Gem.",
    startTurn: 2,
    endTurn: 4,
    coverImage: "assets/images/backgrounds/lab/1.png",
    scenes: {
        "start": {
            "text": [
                "You stand at the gates of the Crystal Labyrinth.",
                "The walls shift and groan like living stone.",
                "Somewhere deep inside lies the Minotaur's Gem. Navigating this maze will require wit and blade."
            ],
            "image": "assets/images/backgrounds/lab/1.png",
            "choices": [
                { "label": "Explore Alchemist's Nook", "target": "alchemy_nook" },
                { "label": "Climb Watchtower", "target": "watchtower" },
                { "label": "Inspect Rune Chamber", "target": "rune_chamber" }
            ]
        },
        "alchemy_nook": {
            "text": [
                "A forgotten alcove filled with dusty bottles.",
                "One vial glows with a soft blue light. It implies speed."
            ],
            "image": "assets/images/backgrounds/lab/2.png",
            "choices": [
                { "label": "Drink Swiftness Potion", "target": "beast_lair", "score": 10, "effects": { "gainItem": "swift_potion" } },
                { "label": "Leave it alone", "target": "beast_lair" }
            ]
        },
        "rune_chamber": {
            "text": [
                "Ancient glyphs cover these walls. A warning from previous travelers.",
                "You find a translation key etched into the floor."
            ],
            "image": "assets/images/backgrounds/lab/3.png",
            "choices": [
                { "label": "Memorize Glyphs", "target": "beast_lair", "score": 5, "effects": { "setFlag": "knows_glyphs" } },
                { "label": "Push forward", "target": "beast_lair" }
            ]
        },
        "watchtower": {
            "text": [
                "You climb the spiraling stairs to see the maze from above.",
                "The path shifts even as you watch, threatening to dizzy your mind."
            ],
            "image": "assets/images/backgrounds/lab/4.png",
            "choices": [
                { "label": "Map the Path", "target": "beast_lair", "score": 10, "effects": { "setFlag": "mapped_tower" } },
                {
                    "label": "Stare into the shifting geometry (Risk)", "target": null, "outcomes": [
                        { "chance": 30, "target": "ending_madness", "message": "The maze entered your mind. You are lost." },
                        { "chance": 70, "target": "beast_lair", "score": 20, "message": "You saw the pattern within the chaos." }
                    ]
                }
            ]
        },
        "beast_lair": {
            "text": [
                "The center path leads through a massive cavern.",
                "A Crystal Elemental sleeps here, blocking the way to the Inner Sanctum.",
                "It stirs."
            ],
            "image": "assets/images/backgrounds/lab/5.png",
            "choices": [
                { "label": "Draw Weapon", "target": "beast_awake", "score": 10 },
                { "label": "Dash Past", "target": "trap_room", "conditions": { "hasItem": "swift_potion" }, "score": 20 },
                { "label": "Sneak", "target": "beast_awake" }
            ]
        },
        "beast_awake": {
            "text": [
                "The Elemental rises! It blocks the path with jagged crystal spikes.",
                "You have seconds before it crushes you."
            ],
            "image": "assets/images/backgrounds/lab/6.png",
            "choices": [
                { "label": "Run for the Sanctum", "target": "heart_of_maze" },
                {
                    "label": "Shatter its legs [Combat]",
                    "dangerLevel": 2,
                    "targetWin": "beast_defeated",
                    "targetLose": "beast_crushed",
                    "targetDraw": "beast_crushed"
                }
            ]
        },
        "beast_defeated": {
            "text": [
                "With a surge of power, you strike the creature's core!",
                "It shatters into a thousand harmless shards.",
                "The path to the heart is clear."
            ],
            "image": "assets/images/backgrounds/lab/6.png",
            "choices": [
                { "label": "Enter Sanctum", "target": "heart_of_maze", "score": 50 }
            ]
        },
        "beast_crushed": {
            "text": [
                "Your strike bounces off the crystal hide.",
                "The creature retaliates with a massive blow.",
                "You are broken."
            ],
            "image": "assets/images/backgrounds/lab/6.png",
            "choices": [
                { "label": "End", "type": "ending", "endingId": "lab_boom", "message": "KIA - Crushed by Elemental.", "isDeath": true }
            ]
        },
        "trap_room": {
            "text": [
                "You bypassed the beast, but triggered a magical ward!",
                "Energy bolts fire from the walls."
            ],
            "image": "assets/images/backgrounds/lab/7.png",
            "choices": [
                { "label": "Disarm with Glyphs", "target": "heart_of_maze", "conditions": { "hasFlag": "knows_glyphs" }, "score": 20 },
                { "label": "Dodge!", "target": "heart_of_maze" }
            ]
        },
        "heart_of_maze": {
            "text": [
                "The Heart of the Labyrinth. The Gem floats above a pedestal.",
                "The room is collapsing around you. The maze demands a sacrifice or speed."
            ],
            "image": "assets/images/backgrounds/lab/8.png",
            "choices": [
                { "label": "Grab Gem and Flee", "target": "escape", "score": 50 },
                {
                    "label": "Channel the Gem's Power", "target": null, "outcomes": [
                        { "chance": 50, "target": "escape", "score": 100, "message": "You mastered the maze! Incredible power obtained.", "effects": { "setFlag": "stabilized_core" } },
                        { "chance": 50, "target": "ending_boom", "message": "Overwhelming energy. You were consumed." }
                    ]
                }
            ]
        },
        "escape": {
            "text": [
                "You sprint towards the exit as the walls slam shut behind you.",
                "You tumble out of the entrance, the Gem in hand.",
                "Contract fulfilled."
            ],
            "image": "assets/images/backgrounds/lab/9.png",
            "choices": [
                { "label": "Mission Complete", "target": null, "type": "ending", "endingId": "lab_success", "message": "Labyrinth Conquered.", "score": 50, "isDeath": false }
            ]
        },
        "ending_madness": {
            "text": ["You wander the twisting paths forever. You have become part of the Labyrinth."],
            "image": "assets/images/backgrounds/lab/4.png",
            "choices": [
                { "label": "End", "target": null, "type": "ending", "endingId": "lab_madness", "message": "MIA - Lost in Maze.", "isDeath": true }
            ]
        },
        "ending_boom": {
            "text": ["The crystal energy turned you into a statue. A decoration for the next traveler."],
            "image": "assets/images/backgrounds/lab/8.png",
            "choices": [
                { "label": "End", "target": null, "type": "ending", "endingId": "lab_boom", "message": "KIA - Crystallized.", "isDeath": true }
            ]
        }
    },
    endings: {
        "lab_success": { "title": "Maze Walker", "image": "assets/images/backgrounds/lab/9.png" },
        "lab_madness": { "title": "Lost Soul", "image": "assets/images/backgrounds/lab/4.png" },
        "lab_boom": { "title": "Crystal Statue", "image": "assets/images/backgrounds/lab/8.png" }
    },
    bounties: [
        { "label": "Decipher Glyphs", "flag": "knows_glyphs", "reward": 1 },
        { "label": "Map the Tower", "flag": "mapped_tower", "reward": 1 },
        { "label": "Stabilize Core", "flag": "stabilized_core", "reward": 2 }
    ],
    blessings: [
        { "itemId": "hero_sigil", "cost": 3 },
        { "itemId": "swift_potion", "cost": 10 } // High cost to show it's mostly unobtainable as a permanent item 
    ]
});
