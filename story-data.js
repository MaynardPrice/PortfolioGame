const items = {
    "rusty_key": { "label": "Rusty Key", "icon": "🔑" }
};

const stories = [
    {
        id: "haunted_manor",
        title: "The Haunted Manor",
        description: "A classic gothic horror adventure. Do you dare enter the manor?",
        coverImage: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=1920&auto=format&fit=crop",
        scenes: {
            "start": {
                "text": [
                    "The wind howls outside the ancient manor.",
                    "You stand before the heavy oak doors, clutching a mysterious letter.",
                    "Do you dare enter?"
                ],
                "image": "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=1920&auto=format&fit=crop",
                "choices": [
                    { "label": "Push open the doors", "target": "hallway", "score": 10 },
                    { "label": "Turn back and leave", "target": "ending_coward", "score": 0 }
                ]
            },
            "hallway": {
                "text": [
                    "The door creaks open, revealing a grand but dusty hallway.",
                    "Cobwebs drape from the chandelier like ghostly veils.",
                    "To your left, a locked library door. To your right, a dining hall.",
                    "An old cabinet stands in the corner."
                ],
                "image": "https://images.unsplash.com/photo-1541662934-8c835263673c?q=80&w=1920&auto=format&fit=crop",
                "choices": [
                    { "label": "Try the Library Door", "target": "library", "score": 5, "conditions": { "hasItem": "rusty_key" } },
                    { "label": "Try the Library Door (Locked)", "target": "library_locked", "conditions": { "missingItem": "rusty_key" } },
                    { "label": "Check the Dining Hall", "target": "dining_hall", "score": 5 },
                    { "label": "Search the Old Cabinet", "target": "cabinet", "conditions": { "missingItem": "rusty_key" } }
                ]
            },
            "library_locked": {
                "text": [
                    "The door is locked tight.",
                    "The keyhole looks old and rusted."
                ],
                "image": "https://images.unsplash.com/photo-1541662934-8c835263673c?q=80&w=1920&auto=format&fit=crop",
                "choices": [
                    { "label": "Back to Hallway", "target": "hallway" }
                ]
            },
            "cabinet": {
                "text": [
                    "You rummage through the dusty drawers...",
                    "You find a heavy, Rusty Key!"
                ],
                "image": "https://images.unsplash.com/photo-1541662934-8c835263673c?q=80&w=1920&auto=format&fit=crop",
                "choices": [
                    { "label": "Take Key", "target": "hallway", "effects": { "gainItem": "rusty_key" } }
                ]
            },
            "ending_coward": {
                "text": [
                    "You decide this isn't worth the risk.",
                    "You run back to your car and drive away, never to return."
                ],
                "image": "https://images.unsplash.com/photo-1496360812267-31721b0d2d34?q=80&w=1920&auto=format&fit=crop",
                "choices": [
                    { "label": "End Game", "target": null, "type": "ending", "endingId": "coward", "message": "You survived... but will never know the truth.", "isDeath": false }
                ]
            },
            "library": {
                "text": [
                    "Thousands of books line the walls.",
                    "One book on the desk glows with a faint blue light."
                ],
                "image": "https://images.unsplash.com/photo-1507842217121-ca41d44958d5?q=80&w=1920&auto=format&fit=crop",
                "choices": [
                    { "label": "Touch the book", "target": null, "type": "ending", "endingId": "dimension", "message": "The book transports you to another dimension! To be continued...", "score": 50, "isDeath": false }
                ]
            },
            "dining_hall": {
                "text": [
                    "A feast is laid out, but the food is rotten.",
                    "A shadow moves in the corner!"
                ],
                "image": "https://images.unsplash.com/photo-1550993540-1e58129e96f6?q=80&w=1920&auto=format&fit=crop",
                "choices": [
                    { "label": "Run!", "target": "ending_coward", "score": -5 }
                ]
            }
        },
        endings: {
            "coward": {
                "title": "The Coward",
                "image": "https://images.unsplash.com/photo-1496360812267-31721b0d2d34?q=80&w=1920&auto=format&fit=crop"
            },
            "dimension": {
                "title": "Dimension Hopper",
                "image": "https://images.unsplash.com/photo-1507842217121-ca41d44958d5?q=80&w=1920&auto=format&fit=crop"
            }
        }
    },
    {
        id: "neon_nights",
        title: "Neon Nights",
        description: "A cyberpunk thriller in a rain-soaked city.",
        coverImage: "https://images.unsplash.com/photo-1555680202-c86f0e12f086?q=80&w=1920&auto=format&fit=crop",
        scenes: {
            "start": {
                "text": [
                    "Rain hammers against the neon-lit pavement.",
                    "You have the data drive. They are coming for you."
                ],
                "image": "https://images.unsplash.com/photo-1555680202-c86f0e12f086?q=80&w=1920&auto=format&fit=crop",
                "choices": [
                    { "label": "Duck into the alley", "target": "alley", "score": 10 },
                    { "label": "Blend into the crowd", "target": "crowd", "score": 5 }
                ]
            },
            "alley": {
                "text": [
                    "Dead end. A cyber-enhanced thug blocks your path.",
                    "His eyes glow red."
                ],
                "image": "https://images.unsplash.com/photo-1605218427306-0296d215b2e6?q=80&w=1920&auto=format&fit=crop",
                "choices": [
                    { "label": "Fight", "target": null, "type": "ending", "endingId": "brawler", "message": "You try to fight, but are overwhelmed. Darkness takes you.", "score": 0, "isDeath": true }
                ]
            },
            "crowd": {
                "text": [
                    "You slip into the sea of people.",
                    "Safe... for now."
                ],
                "image": "https://images.unsplash.com/photo-1496449903678-68ddcb189a24?q=80&w=1920&auto=format&fit=crop",
                "choices": [
                    { "label": "Find a safehouse", "target": null, "type": "ending", "endingId": "ghost", "message": "You vanish into the night system. Unbeatable.", "score": 50, "isDeath": false }
                ]
            }
        },
        endings: {
            "brawler": {
                "title": "Street Brawler (DEATH)",
                "image": "https://images.unsplash.com/photo-1605218427306-0296d215b2e6?q=80&w=1920&auto=format&fit=crop"
            },
            "ghost": {
                "title": "The Ghost",
                "image": "https://images.unsplash.com/photo-1496449903678-68ddcb189a24?q=80&w=1920&auto=format&fit=crop"
            }
        }
    }
];
