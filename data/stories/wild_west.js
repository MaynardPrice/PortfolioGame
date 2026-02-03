window.stories.push({
    id: "wild_west",
    title: "Contract: High Noon",
    description: "Target: Western. Objective: Eliminate outlaw leader. \n(URGENT: Turn 2 Only)",
    startTurn: 2,
    endTurn: 2,
    coverImage: "https://images.unsplash.com/photo-1533167649158-6d508895b680?q=80&w=1920&auto=format&fit=crop",
    scenes: {
        "start": {
            "text": ["The town is quiet.", "The clock strikes twelve."],
            "image": "https://images.unsplash.com/photo-1533167649158-6d508895b680?q=80&w=1920&auto=format&fit=crop",
            "choices": [{ "label": "Complete Mission", "target": null, "type": "ending", "endingId": "west_win", "message": "Target Eliminated.", "score": 50, "isDeath": false }]
        }
    },
    endings: { "west_win": { "title": "Gunslinger", "image": "https://images.unsplash.com/photo-1533167649158-6d508895b680?q=80&w=1920&auto=format&fit=crop" } }
});
