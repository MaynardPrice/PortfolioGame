window.stories.push({
    id: "noir_city",
    title: "Contract: Midnight Rain",
    description: "Target: Noir. Objective: Locate missing heir. \n(URGENT: Turn 2 Only)",
    startTurn: 2,
    endTurn: 2,
    coverImage: "https://images.unsplash.com/photo-1478760329108-5c3ed9d495a0?q=80&w=1920&auto=format&fit=crop",
    scenes: {
        "start": {
            "text": ["Shadows are long here.", "She was last seen at the docks."],
            "image": "https://images.unsplash.com/photo-1478760329108-5c3ed9d495a0?q=80&w=1920&auto=format&fit=crop",
            "choices": [{ "label": "Complete Mission", "target": null, "type": "ending", "endingId": "noir_win", "message": "Heir Found.", "score": 50, "isDeath": false }]
        }
    },
    endings: { "noir_win": { "title": "Detective", "image": "https://images.unsplash.com/photo-1478760329108-5c3ed9d495a0?q=80&w=1920&auto=format&fit=crop" } }
});
