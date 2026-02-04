window.stories.push({
    id: "haunted_manor",
    title: "Contract: Haunted Manor",
    description: "Target: Gothic Horror. Objective: Anomaly Investigation.",
    startTurn: 1,
    endTurn: 1,
    coverImage: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=400&auto=format&fit=crop",
    scenes: {
        "start": {
            "text": [
                "Transport complete. You stand before the target location: An ancient manor.",
                "The natives believe this place is cursed. Sensors detect high energy readings inside.",
                "Your mission starts now."
            ],
            "image": "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=400&auto=format&fit=crop",
            "choices": [
                { "label": "Breach Front Doors", "target": "hallway", "score": 10 },
                { "label": "Abort Mission", "target": "ending_coward", "score": 0 }
            ]
        },
        "hallway": {
            "text": [
                "You're in. The hallway is dusty, standard gothic set dressing.",
                "Energy signature is coming from the Library to your left.",
                "To your right, a Dining Hall. There's also a container in the corner."
            ],
            "image": "https://images.unsplash.com/photo-1541662934-8c835263673c?q=80&w=400&auto=format&fit=crop",
            "choices": [
                { "label": "Access Library", "target": "library", "score": 5, "conditions": { "hasItem": "rusty_key" } },
                {
                    "label": "Pick Lock (Risk: 50%)", "target": null, "conditions": { "missingItem": "rusty_key" },
                    "outcomes": [
                        { "chance": 50, "target": "library", "score": 5, "message": "Success! You picked the lock." },
                        { "chance": 50, "target": "hallway", "score": 0, "message": "Failed! The lock is jammed." } // Target null/self to stay or reload
                    ]
                },
                { "label": "Scout Dining Hall", "target": "dining_hall", "score": 5 },
                { "label": "Search Container", "target": "cabinet", "conditions": { "missingItem": "rusty_key" } }
            ]
        },
        "library_locked": {
            "text": [
                "Locked. Physical tumbler mechanism.",
                "You need a key."
            ],
            "image": "https://images.unsplash.com/photo-1541662934-8c835263673c?q=80&w=400&auto=format&fit=crop",
            "choices": [
                { "label": "Back to Sector", "target": "hallway" }
            ]
        },
        "cabinet": {
            "text": [
                "Searching container...",
                "Item acquired: Rusty Key."
            ],
            "image": "https://images.unsplash.com/photo-1541662934-8c835263673c?q=80&w=400&auto=format&fit=crop",
            "choices": [
                { "label": "Take Item", "target": "hallway", "effects": { "gainItem": "rusty_key", "setFlag": "found_key" } },
                {
                    "label": "Reveal Hidden Compartment [Spectral Vision]",
                    "target": "secret_stash",
                    "conditions": { "hasBlessing": "spectral_vision" }
                }
            ]
        },
        "secret_stash": {
            "text": [
                "Your spectral sight reveals a false bottom in the cabinet.",
                "Inside lies a stash of ancient coins."
            ],
            "image": "https://images.unsplash.com/photo-1541662934-8c835263673c?q=80&w=400&auto=format&fit=crop",
            "choices": [
                { "label": "Take Coins", "target": "hallway", "score": 50, "effects": { "setFlag": "found_secret" } }
            ]
        },
        "ending_coward": {
            "text": [
                "Mission aborted. You retreat to the extraction point.",
                "No pay for this one."
            ],
            "image": "https://images.unsplash.com/photo-1496360812267-31721b0d2d34?q=80&w=400&auto=format&fit=crop",
            "choices": [
                { "label": "Return to Void", "target": null, "type": "ending", "endingId": "coward", "message": "Mission Failed. Contract Voided.", "isDeath": false }
            ]
        },
        "library": {
            "text": [
                "Target located. The book is glowing with non-narrative energy.",
                "This is the anomaly."
            ],
            "image": "https://images.unsplash.com/photo-1507842217121-ca41d44958d5?q=80&w=400&auto=format&fit=crop",
            "choices": [
                { "label": "Neutralize Anomaly", "target": null, "type": "ending", "endingId": "dimension", "message": "Anomaly contained. You are transported back to the Void with the data.", "score": 50, "isDeath": false }
            ]
        },
        "dining_hall": {
            "text": [
                "Local entity detected. Hostile.",
                "It's moving fast."
            ],
            "image": "https://images.unsplash.com/photo-1550993540-1e58129e96f6?q=80&w=400&auto=format&fit=crop",
            "choices": [
                { "label": "Retreat!", "target": "ending_coward", "score": -5 }
            ]
        }
    },
    bounties: [
        { "label": "Find Key", "flag": "found_key", "reward": 1 },
        { "label": "Enter Library", "flag": "entered_library", "reward": 1 }
    ],
    blessings: [
        { "itemId": "spectral_vision", "cost": 2 }
    ],
    endings: {
        "coward": {
            "title": "Contract Voided",
            "image": "https://images.unsplash.com/photo-1496360812267-31721b0d2d34?q=80&w=1920&auto=format&fit=crop"
        },
        "dimension": {
            "title": "Anomaly Contained",
            "image": "https://images.unsplash.com/photo-1507842217121-ca41d44958d5?q=80&w=1920&auto=format&fit=crop"
        }
    }
});
