
export class IslandBuilder {
    static build(scene, level) {
        const tileSize = level.world.tileSize;
        const shape = level.shape;

        const islandRows = Array(24).fill(null);
        const obstacles = [];

        // Draw sandy island
        shape.forEach(([left, right], index) => {
            const y = index + 3;

            islandRows[y] = [left, right];

            for (let x = left; x <= right; x++) {
                scene.add.image(
                    x * tileSize,
                    y * tileSize,
                    'sand'
                )
                    .setOrigin(0)
                    .setDisplaySize(tileSize, tileSize);
            }
        });

        // Beach decorations
        shape.forEach(([left, right], index) => {
            const y = index + 3;
            const beachTiles = [...new Set([left, right])];

            beachTiles.forEach((x) => {
                if ((x * 11 + y * 5) % 3 === 0) {
                    const isShell = (x + y) % 2 === 0;

                    const decoration = isShell
                        ? scene.add.ellipse(
                            x * tileSize + 16,
                            y * tileSize + 16,
                            7, 4,
                            0xffd6a0
                        )
                        : scene.add.circle(
                            x * tileSize + 16,
                            y * tileSize + 16,
                            2,
                            0xb0a69a
                        );

                    decoration.setDepth(y * tileSize + 2);
                }
            });
        });

        // Draw grass inside the sandy border
        shape.forEach(([left, right], index) => {
            const y = index + 3;

            for (let x = left + 1; x < right; x++) {
                const tile = (x * 7 + y * 3) % 17 === 0
                    ? 'grass2'
                    : 'grass';

                scene.add.image(
                    x * tileSize,
                    y * tileSize,
                    tile
                )
                    .setOrigin(0)
                    .setDisplaySize(tileSize, tileSize);
            }
        });

        // Decorative grass details
        shape.forEach(([left, right], index) => {
            const y = index + 3;

            for (let x = left + 1; x < right; x++) {
                if ((x * 13 + y * 7) % 9 === 0) {
                    const grassDetail = scene.add.circle(
                        x * tileSize + 16,
                        y * tileSize + 16,
                        2,
                        0x8bcf75,
                        0.65
                    );

                    grassDetail.setDepth(y * tileSize + 1);
                }
            }
        });

        // Tropical flowers
        shape.forEach(([left, right], index) => {
            const y = index + 3;

            for (let x = left + 2; x < right - 1; x++) {
                if ((x * 17 + y * 11) % 19 === 0) {
                    const flowerColors = [
                        0xff6b9d,
                        0xffd166,
                        0xc084fc,
                        0xffffff
                    ];

                    const color =
                        flowerColors[(x + y) % flowerColors.length];

                    const flowerX = x * tileSize + 16;
                    const flowerY = y * tileSize + 16;

                    const flower = scene.add.container(
                        flowerX,
                        flowerY
                    );

                    flower.setDepth(y * tileSize + 2);

                    const petalPositions = [
                        [0, -4],
                        [0, 4],
                        [-4, 0],
                        [4, 0]
                    ];

                    petalPositions.forEach(([offsetX, offsetY]) => {
                        const petal = scene.add.circle(
                            offsetX,
                            offsetY,
                            3,
                            color
                        );

                        flower.add(petal);
                    });

                    const center = scene.add.circle(
                        0, 0, 2, 0xffe66d
                    );

                    flower.add(center);

                    // Gentle flower sway
                    scene.tweens.add({
                        targets: flower,
                        angle: 7,
                        duration: 1400 + (x % 3) * 200,
                        yoyo: true,
                        repeat: -1,
                        ease: 'Sine.easeInOut',
                        delay: (x * 100) % 800
                    });
                }
            }
        });

        // Ancient ruins — Forgotten Shores only
if (level.name === 'Forgotten Shores') {

    const addAncientRuin = (gridX, gridY) => {
        const x = gridX * tileSize + 16;
        const y = gridY * tileSize + 16;

        // Mossy stone base
        const base = scene.add.ellipse(
            x, y + 5, 36, 22, 0x344b43
        );

        base.setDepth(y - 2);
        base.setAlpha(0.85);

        // Ancient stone
        const stone = scene.add.rectangle(
            x, y, 23, 18, 0x78877a
        );

        stone.setStrokeStyle(2, 0x35483e);
        stone.setAngle((gridX * 13) % 25 - 12);
        stone.setDepth(y);

        // Glowing ancient symbol
        const rune = scene.add.circle(
            x, y, 4, 0x00ffff, 0.85
        );

        rune.setDepth(y + 1);

        // Gentle glowing effect
        scene.tweens.add({
            targets: rune,
            alpha: 0.25,
            scale: 1.5,
            duration: 1100,
            yoyo: true,
            repeat: -1,
            ease: 'Sine.easeInOut'
        });
    };

    addAncientRuin(14, 6);
    addAncientRuin(18, 13);
    addAncientRuin(14, 18);
    // Floating ancient energy particles
const addAncientParticles = (gridX, gridY) => {
    const centerX = gridX * tileSize + 16;
    const centerY = gridY * tileSize + 16;

    for (let i = 0; i < 3; i++) {
        const particle = scene.add.circle(
            centerX + (i - 1) * 12,
            centerY + 8 + (i % 2) * 6,
            2,
            0x8fffff,
            0.7
        );

        particle.setDepth(centerY + 12);

        scene.tweens.add({
            targets: particle,
            y: particle.y - 18,
            alpha: 0.05,
            scale: 0.4,
            duration: 1200 + i * 250,
            delay: i * 350,
            yoyo: true,
            repeat: -1,
            ease: 'Sine.easeInOut'
        });
    }
};

addAncientParticles(14, 6);
addAncientParticles(18, 13);
addAncientParticles(14, 18);

// Glowing mushrooms — Forgotten Shores
const mushroomSpots = [
    [11, 8],
    [22, 10],
    [12, 16],
    [20, 18],
    [16, 5]
];

mushroomSpots.forEach(([gridX, gridY], i) => {
    const x = gridX * tileSize + 16;
    const y = gridY * tileSize + 16;

    const glow = scene.add.circle(
        x, y, 9, 0x00ffff, 0.12
    ).setDepth(y - 1);

    const mushroom = scene.add.ellipse(
        x, y, 12, 7,
        i % 2 === 0 ? 0x48d9c8 : 0x9b72d1
    ).setDepth(y + 1);

    scene.add.rectangle(
        x, y + 5, 4, 7, 0xd8d0ad
    ).setDepth(y);

    scene.tweens.add({
        targets: glow,
        alpha: 0.35,
        scale: 1.4,
        duration: 1300 + i * 150,
        yoyo: true,
        repeat: -1
    });
});
// Ancient crystal formations
const crystalSpots = [
    [10, 10],
    [23, 14],
    [15, 19]
];

crystalSpots.forEach(([gridX, gridY]) => {
    const x = gridX * tileSize + 16;
    const y = gridY * tileSize + 16;

    const crystal = scene.add.triangle(
        x, y,
        0, -15,
        -9, 8,
        9, 8,
        0x35e6e0
    );

    crystal.setStrokeStyle(2, 0xbaffff);
    crystal.setDepth(y + 2);

    scene.tweens.add({
        targets: crystal,
        alpha: 0.55,
        scale: 1.12,
        duration: 1500,
        yoyo: true,
        repeat: -1,
        ease: 'Sine.easeInOut'
    });
});
}

        // Create trees
        const addTree = (gridX, gridY) => {
            const x = gridX * tileSize + 16;
            const y = gridY * tileSize + 30;

            const tree = scene.add.image(x, y, 'palm')
                .setOrigin(0.5, 1)
                .setScale(3);

            tree.setDepth(y);

            // Gentle palm tree sway
            scene.tweens.add({
                targets: tree,
                angle: 3,
                duration: 2200 + gridX * 30,
                yoyo: true,
                repeat: -1,
                ease: 'Sine.easeInOut'
            });

            obstacles.push({
                x,
                y: y - 8,
                width: 22,
                height: 14
            });
        };

        // Create rocks and bushes
        const addRock = (gridX, gridY, key) => {
            const x = gridX * tileSize + 16;
            const y = gridY * tileSize + 16;

            const rock = scene.add.image(x, y, key)
                .setScale(2);

            rock.setDepth(y + 10);

            obstacles.push({
                x,
                y,
                width: 24,
                height: 20
            });
        };

        // Place trees
        level.trees.forEach(([x, y]) => {
            addTree(x, y);
        });

        // Place rocks and bushes
        level.rocks.forEach(([x, y, key]) => {
            addRock(x, y, key);
        });

        return {
            islandRows,
            obstacles
        };
    }
}
