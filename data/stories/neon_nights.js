window.stories.push({
    id: "neon_nights",
    title: "Contract: Neon Nights",
    description: "Target: Cyberpunk. Objective: Extract Data Drive. \n(Expires after Turn 1)",
    startTurn: 1,
    endTurn: 1,
    coverImage: "https://images.unsplash.com/photo-1555680202-c86f0e12f086?q=80&w=1920&auto=format&fit=crop",
    scenes: {
        "start": {
            "text": [
                "Drop complete. Heavy rain.",
                "You have the package. Local enforcement is closing in on your position."
            ],
            "image": "https://images.unsplash.com/photo-1555680202-c86f0e12f086?q=80&w=1920&auto=format&fit=crop",
            "choices": [
                { "label": "Evasion Pattern Alpha (Alley)", "target": "alley", "score": 10 },
                { "label": "Blend Protocols (Crowd)", "target": "crowd", "score": 5 }
            ]
        },
        "alley": {
            "text": [
                "Dead end. Cyber-enhanced hostile blocking path.",
                "Scanning... Threat Level: High."
            ],
            "image": "https://images.unsplash.com/photo-1605218427306-0296d215b2e6?q=80&w=1920&auto=format&fit=crop",
            "choices": [
                { "label": "Engage Hostile", "target": null, "type": "ending", "endingId": "brawler", "message": "Critical Failure. Signal Lost.", "score": 0, "isDeath": true }
            ]
        },
        "crowd": {
            "text": [
                "Blending successful. Pursuit evaded.",
                "Moving to extraction point."
            ],
            "image": "https://images.unsplash.com/photo-1496449903678-68ddcb189a24?q=80&w=1920&auto=format&fit=crop",
            "choices": [
                { "label": "Extract", "target": null, "type": "ending", "endingId": "ghost", "message": "Contract Complete. Ghost rating achieved.", "score": 50, "isDeath": false }
            ]
        }
    },
    endings: {
        "brawler": {
            "title": "KIA",
            "image": "https://images.unsplash.com/photo-1605218427306-0296d215b2e6?q=80&w=1920&auto=format&fit=crop"
        },
        "ghost": {
            "title": "Ghost",
            "image": "https://images.unsplash.com/photo-1496449903678-68ddcb189a24?q=80&w=1920&auto=format&fit=crop"
        }
    }
});
