window.stories.push({
    id: "scifi_mars",
    title: "Contract: Red Dust",
    description: "Target: Mars Colony. Objective: Sabotage terraforming engine. \n(Available Turn 2-4)",
    startTurn: 2,
    endTurn: 4,
    coverImage: "https://images.unsplash.com/photo-1614728853975-69c960c7229f?q=80&w=1920&auto=format&fit=crop",
    scenes: {
        "start": {
            "text": ["The red dust coats everything.", "The engine is ahead."],
            "image": "https://images.unsplash.com/photo-1614728853975-69c960c7229f?q=80&w=1920&auto=format&fit=crop",
            "choices": [{ "label": "Complete Mission", "target": null, "type": "ending", "endingId": "mars_win", "message": "Engine Disabled.", "score": 50, "isDeath": false }]
        }
    },
    endings: { "mars_win": { "title": "Saboteur", "image": "https://images.unsplash.com/photo-1614728853975-69c960c7229f?q=80&w=1920&auto=format&fit=crop" } }
});
