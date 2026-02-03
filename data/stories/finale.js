window.stories.push({
    id: "finale",
    title: "Performance Review",
    description: "The End.",
    isHidden: true, // Hidden from selection grid
    startTurn: 1,
    endTurn: 999,
    coverImage: "",
    scenes: {
        "start": {
            "text": [
                "There are no more contracts available in this sector.",
                "Transport protocol initiated...",
                "You stand before the Overseer's desk. The construct does not look up from its screens.",
                "'Mercenary. Report submitted. Processing your performance...'"
            ],
            "image": null,
            "choices": [
                { "label": "Await Judgment", "target": "evaluation" }
            ]
        },
        "evaluation": {
            "text": [
                "The Overseer's eye lenses shift color as it calculates your value to the company.",
                "..."
            ],
            "choices": [
                {
                    "label": "View Result",
                    "target": "good_ending",
                    "conditions": { "minRunScore": 90 }
                },
                {
                    "label": "View Result",
                    "target": "bad_ending",
                    "conditions": { "maxRunScore": 89 } // Fallback for < 90
                }
            ]
        },
        "good_ending": {
            "text": [
                "'Target quota exceeded. Narrative stability achieved.'",
                "The construct slides a data pad across the desk.",
                "'Your debt is cleared. You are free to go, Mercenary. The ship is yours.'"
            ],
            "choices": [
                {
                    "label": "Leave the Sea of Stories",
                    "target": null,
                    "type": "ending",
                    "endingId": "freedom",
                    "message": "Freedom Obtained. The universe is wide open.",
                    "score": 50,
                    "isDeath": false
                }
            ]
        },
        "bad_ending": {
            "text": [
                "'Performance adequate, but insufficient for debt clearance.'",
                "'We have extended your contract. You will be reassigned to the Deep Sectors.'",
                "There is no point arguing. The collar around your neck tightens slightly as a reminder."
            ],
            "choices": [
                {
                    "label": "Accept Assignment",
                    "target": null,
                    "type": "ending",
                    "endingId": "servitude",
                    "message": "Contract Extended. The grind continues.",
                    "score": 10,
                    "isDeath": false
                }
            ]
        }
    },
    endings: {
        "freedom": {
            "title": "Free Agent",
            "image": "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1920&auto=format&fit=crop"
        },
        "servitude": {
            "title": "Company Property",
            "image": "https://images.unsplash.com/photo-1516110833967-0b5716ca1387?q=80&w=1920&auto=format&fit=crop"
        }
    }
});
