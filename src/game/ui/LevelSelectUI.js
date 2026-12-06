
export class LevelSelectUI {

    static showSelection(scene, onSelect) {
        const unlocked = localStorage.getItem(
            'signalIslandLevel2Unlocked'
        ) === 'true';

        const level3Unlocked = localStorage.getItem(
    'signalIslandLevel3Unlocked'
) === 'true';

        const elements = [];

        const overlay = scene.add.rectangle(
            512, 384, 1024, 768,
            0x07131d, 0.92
        );

        overlay.setScrollFactor(0).setDepth(4000);
        elements.push(overlay);

        const title = scene.add.text(
            512, 170,
            'SELECT YOUR ADVENTURE',
            {
                fontSize: '38px',
                color: '#00ffff',
                fontStyle: 'bold',
                stroke: '#000000',
                strokeThickness: 5
            }
        ).setOrigin(0.5).setScrollFactor(0).setDepth(4001);

        elements.push(title);

        const createLevelButton = (y, label, enabled, levelKey) => {
            const button = scene.add.text(
                512, y, label,
                {
                    fontSize: '26px',
                    color: enabled ? '#ffffff' : '#888888',
                    backgroundColor: enabled ? '#176b50' : '#333333',
                    padding: { x: 22, y: 14 },
                    fontStyle: 'bold'
                }
            );

            button
                .setOrigin(0.5)
                .setScrollFactor(0)
                .setDepth(4002);

            elements.push(button);

            if (enabled) {
                button.setInteractive({ useHandCursor: true });

                button.on('pointerdown', () => {
                    elements.forEach(element => element.destroy());
                    onSelect(levelKey);
                });
            }
        };

        createLevelButton(
            300,
            'LEVEL 1 — SIGNAL ISLAND',
            true,
            'level1'
        );

        createLevelButton(
            390,
            unlocked
                ? 'LEVEL 2 — WHISPERING COVE'
                : 'LEVEL 2 — LOCKED',
            unlocked,
            'level2'
        );
        createLevelButton(
    480,
    level3Unlocked
        ? 'LEVEL 3 — FORGOTTEN SHORES'
        : 'LEVEL 3 — LOCKED',
    level3Unlocked,
    'level3'
);

        const hint = scene.add.text(
            512, 570,
           'Complete previous levels to unlock the next adventure',
            {
                fontSize: '18px',
                color: '#cccccc'
            }
        ).setOrigin(0.5).setScrollFactor(0).setDepth(4001);

        elements.push(hint);
    }
}
