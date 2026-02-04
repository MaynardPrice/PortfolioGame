window.voidHazeStory = {
    id: "void_haze",
    title: "The Consciousness Haze",
    isHidden: true,
    scenes: {
        "start": {
            "text": [
                "Darkness. Cold. Silent.",
                "The narrative you were inhabiting has collapsed. You feel your consciousness fragmenting.",
                "This isn't true death—not for one of your kind. But the rejection of your soul from the story-cycle is violent.",
                "You drift in a grey, semi-aware haze. You see the world start over below you, a tiny marble spinning in the void.",
                "Time loses all meaning as your essence slowly reforms."
            ],
            "image": "https://images.unsplash.com/photo-1534796636912-3b95b3ab5986?q=80&w=400&auto=format&fit=crop",
            "choices": [
                { "label": "Wait for Reconstitution...", "target": "reconstitution" }
            ]
        },
        "reconstitution": {
            "text": [
                "Gasping, you wake up. The cold of true space bites at your skin.",
                "You are back in the Void Between, floating near your ship's beacon.",
                "Your wrist-comp flickers. 'Warning: Synchronic displacement detected.'",
                "You've been out for a long time. The mission clock has advanced significantly while you were adrift."
            ],
            "image": "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?q=80&w=400&auto=format&fit=crop",
            "choices": [
                { "label": "Return to Mission Control", "target": "story_select" }
            ]
        }
    }
};
