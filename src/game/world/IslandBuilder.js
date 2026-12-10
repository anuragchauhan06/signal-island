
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
        const sandTile = scene.add.image(
            x * tileSize,
            y * tileSize,
            'sand'
        )
            .setOrigin(0)
            .setDisplaySize(tileSize, tileSize);

        // Golden sand for Forgotten Desert
        if (level.name === 'The Forgotten Desert') {
            sandTile.setTint(0xe8bd70);
        }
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

      // Draw terrain inside the sandy border
shape.forEach(([left, right], index) => {
    const y = index + 3;

    for (let x = left + 1; x < right; x++) {
        const isDesert = level.name === 'The Forgotten Desert';

        const tile = isDesert
            ? 'sand'
            : ((x * 7 + y * 3) % 17 === 0 ? 'grass2' : 'grass');

        const terrainTile = scene.add.image(
            x * tileSize,
            y * tileSize,
            tile
        )
            .setOrigin(0)
            .setDisplaySize(tileSize, tileSize);

        if (isDesert) {
            terrainTile.setTint(0xe8bd70);
        }
    }
});

// Decorative grass details - skip desert
if (level.name !== 'The Forgotten Desert') {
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
}

       if (level.name !== 'The Forgotten Desert') { 
// Tropical flowers - only 4 per map
const flowerPositions = [
    [8, 6],
    [20, 9],
    [11, 18],
    [22, 17]
];

flowerPositions.forEach(([x, y], index) => {
    const flowerColors = [
        0xff6b9d,
        0xffd166,
        0xc084fc,
        0xffffff
    ];

    const color = flowerColors[index];

    const flower = scene.add.container(
        x * tileSize + 16,
        y * tileSize + 16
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
        duration: 1400 + (index % 3) * 200,
        yoyo: true,
        repeat: -1,
        ease: 'Sine.easeInOut',
        delay: index * 150
    });
});
       }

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

// Desert oasis
const addOasis = (gridX, gridY) => {
    const x = gridX * tileSize + 16;
    const y = gridY * tileSize + 16;

    const oasis = scene.add.container(x, y);
    oasis.setDepth(y);

    // Sandy shoreline
    const shore = scene.add.ellipse(
        0, 0, 112, 72, 0xd9ad68
    );

    // Shallow turquoise water
    const water = scene.add.ellipse(
        0, -2, 91, 53, 0x28b8b0
    );

    const waterHighlight = scene.add.ellipse(
        -12, -9, 35, 8, 0x9af0dc, 0.55
    );

    const waterRipple = scene.add.ellipse(
        13, 9, 24, 5, 0xb4fff0, 0.5
    );

    oasis.add([
        shore,
        water,
        waterHighlight,
        waterRipple
    ]);

    // Gentle water ripple animation
    scene.tweens.add({
        targets: waterRipple,
        scaleX: 1.5,
        alpha: 0.1,
        duration: 1400,
        yoyo: true,
        repeat: -1,
        ease: 'Sine.easeInOut'
    });

    scene.tweens.add({
        targets: waterHighlight,
        x: -5,
        duration: 2200,
        yoyo: true,
        repeat: -1,
        ease: 'Sine.easeInOut'
    });

    // Small shoreline stones
    [
        [-47, -5],
        [42, -15],
        [-25, 29],
        [35, 24]
    ].forEach(([offsetX, offsetY]) => {
        const stone = scene.add.circle(
            offsetX,
            offsetY,
            3,
            0x8d7755
        );

        oasis.add(stone);
    });
};


    addAncientRuin(14, 6);
    addAncientRuin(18, 13);
    addAncientRuin(14, 18);

    // Create oasis only in Forgotten Desert
if (level.name === 'The Forgotten Desert') {
    addOasis(
        level.oasis.gridX,
        level.oasis.gridY
    );
}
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
    [11, 10],
    [22, 11],
    [12, 18],
    [22, 19],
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
// Forgotten Desert oasis
if (level.name === 'The Forgotten Desert') {
    const x = level.oasis.gridX * tileSize + 16;
    const y = level.oasis.gridY * tileSize + 16;

    const oasis = scene.add.container(x, y);
    oasis.setDepth(y);

    const shore = scene.add.ellipse(
        0, 0, 112, 72, 0xd9ad68
    );

    const water = scene.add.ellipse(
        0, -2, 91, 53, 0x28b8b0
    );

    const highlight = scene.add.ellipse(
        -12, -9, 35, 8, 0x9af0dc, 0.55
    );

    const ripple = scene.add.ellipse(
        13, 9, 24, 5, 0xb4fff0, 0.5
    );

    oasis.add([shore, water, highlight, ripple]);

    scene.tweens.add({
        targets: ripple,
        scaleX: 1.5,
        alpha: 0.1,
        duration: 1400,
        yoyo: true,
        repeat: -1,
        ease: 'Sine.easeInOut'
    });

    scene.tweens.add({
        targets: highlight,
        x: -5,
        duration: 2200,
        yoyo: true,
        repeat: -1,
        ease: 'Sine.easeInOut'
    });
}
       
        // Create original palm trees
        const addTree = (gridX, gridY) => {
            const x = gridX * tileSize + 16;
            const y = gridY * tileSize + 30;

            const tree = scene.add.image(x, y, 'palm')
                .setOrigin(0.5, 1)
                .setScale(3);

            tree.setDepth(y);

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

        // Ancient trees for Forgotten Shores
        const addAncientTree = (gridX, gridY) => {
            const x = gridX * tileSize + 16;
            const y = gridY * tileSize + 30;
            // Natural variation between ancient trees
const variant = Math.abs(gridX * 3 + gridY) % 3;

const crownScales = [0.85, 1, 1.15];
 
const foliageColors = [
    [0x167f70, 0x20a58a],
    [0x126b63, 0x249b83],
    [0x25836b, 0x36aa79]
];

const treeColors = foliageColors[variant];
const trunkWidths = [13, 15, 18];

            const tree = scene.add.container(x, y);
            tree.setDepth(y);
            // Soft shadow beneath ancient tree
const shadow = scene.add.ellipse(
    0, -2, 38, 13, 0x17251e, 0.35
);

shadow.setDepth(-1);
tree.add(shadow);

const trunk = scene.add.rectangle(
    0, -23, trunkWidths[variant], 48, 0x493b32
);

            tree.add(trunk);

            // Twisted branches
            const leftBranch = scene.add.rectangle(
                -9, -39, 20, 7, 0x594638
            );
            leftBranch.setRotation(-0.55);

            const rightBranch = scene.add.rectangle(
                9, -44, 20, 7, 0x594638
            );
            rightBranch.setRotation(0.55);

            tree.add([leftBranch, rightBranch]);

            // Mystical foliage
           const crown = scene.add.container(0, -65);
            tree.add(crown);
            crown.setScale(crownScales[variant]);


            const glow = scene.add.ellipse(
                0, 0, 65, 48, 0x36d6b0, 0.12
            );

            crown.add(glow);

            const leaves = [
                [-19, 5, 30, 27],
                [0, -9, 38, 34],
                [20, 5, 30, 27],
                [-8, -22, 29, 25],
                [12, -23, 29, 25]
            ];

            leaves.forEach(([leafX, leafY, width, height], index) => {
                const leaf = scene.add.ellipse(
                    leafX,
                    leafY,
                    width,
                    height,
                    treeColors[index % 2]
                );

                crown.add(leaf);
            });

            // Glowing details
            const lights = [
                [-12, -8],
                [13, 2],
                [4, -25]
            ];

            lights.forEach(([lightX, lightY]) => {
                const light = scene.add.circle(
                    lightX, lightY, 2.5, 0x9affdf, 0.9
                );

                crown.add(light);
            });

            // Gentle foliage movement
            scene.tweens.add({
                targets: crown,
                angle: 3,
                duration: 2200 + gridX * 80,
                yoyo: true,
                repeat: -1,
                ease: 'Sine.easeInOut'
            });

            // Tree collision
            obstacles.push({
                x,
                y: y - 8,
                width: 25,
                height: 18
            });
        };

        // Place trees according to the current level
        level.trees.forEach(([x, y]) => {
            if (level.name === 'Forgotten Shores') {
                addAncientTree(x, y);
            } else {
                addTree(x, y);
            }
        });

// Create desert cacti
const addCactus = (gridX, gridY) => {
    const x = gridX * tileSize + 16;
    const y = gridY * tileSize + 16;

    const cactus = scene.add.container(x, y);
    cactus.setDepth(y);

    // Main cactus body
    const body = scene.add.rectangle(
        0, -13, 13, 34, 0x347b45
    );

    // Left cactus arm
    const leftArm = scene.add.rectangle(
        -10, -17, 7, 17, 0x438d4d
    );

    // Right cactus arm
    const rightArm = scene.add.rectangle(
        10, -11, 7, 14, 0x438d4d
    );

    cactus.add([body, leftArm, rightArm]);

    // Small cactus highlights
    const highlight = scene.add.rectangle(
        -3, -15, 2, 23, 0x82b96a, 0.7
    );

    cactus.add(highlight);

    // Collision area
    obstacles.push({
        x,
        y: y - 5,
        width: 22,
        height: 24
    });
};
  // Place desert cacti
if (level.name === 'The Forgotten Desert') {
    level.cacti.forEach(([x, y]) => {
        addCactus(x, y);
    });
}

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

// Desert boulders and dry bushes
const addDesertDecoration = (gridX, gridY, type) => {
    const x = gridX * tileSize + 16;
    const y = gridY * tileSize + 16;

    const decoration = scene.add.container(x, y);
    decoration.setDepth(y + 10);

    if (type === 'boulder') {
        const base = scene.add.ellipse(
            0, 0, 31, 23, 0x98734b
        );

        const highlight = scene.add.ellipse(
            -5, -5, 13, 7, 0xc49a66, 0.8
        );

        const shadow = scene.add.ellipse(
            2, 8, 20, 5, 0x634b36, 0.45
        );

        decoration.add([shadow, base, highlight]);
    }

    if (type === 'bush') {
        const colors = [0x947b3c, 0x75652e, 0xb49a50];

        [-9, 0, 9].forEach((offset, index) => {
            const branch = scene.add.ellipse(
                offset, 0, 15, 9, colors[index]
            );

            branch.setRotation(index * 0.4);
            decoration.add(branch);
        });

        // Dry branches
        const twig = scene.add.rectangle(
            0, -5, 2, 13, 0x755337
        );

        decoration.add(twig);
    }

    obstacles.push({
        x,
        y,
        width: 25,
        height: 20
    });
};

        // Ancient sandstone ruins
        const addAncientRuin = (gridX, gridY) => {
            const x = gridX * tileSize + 16;
            const y = gridY * tileSize + 16;

            const ruin = scene.add.container(x, y);
            ruin.setDepth(y + 15);

            // Sandstone foundation
            const base = scene.add.rectangle(
                0, 4, 48, 10, 0x9b7047
            );

            // Two ancient pillars
            const leftPillar = scene.add.rectangle(
                -15, -17, 10, 37, 0xc49a68
            );

            const rightPillar = scene.add.rectangle(
                15, -17, 10, 37, 0xb88b59
            );

            // Broken top structure
            const topStone = scene.add.rectangle(
                0, -39, 43, 9, 0xd0a675
            );

            // Stone details
            const crack = scene.add.rectangle(
                8, -35, 2, 9, 0x795638
            );

            ruin.add([
                base,
                leftPillar,
                rightPillar,
                topStone,
                crack
            ]);

            // Collision area
            obstacles.push({
                x,
                y: y - 12,
                width: 43,
                height: 35
            });
        };



        // Place rocks and bushes
        level.rocks.forEach(([x, y, key]) => {
            addRock(x, y, key);
        });

// Place desert boulders and dry bushes
if (level.name === 'The Forgotten Desert') {
    addDesertDecoration(13, 9, 'boulder');
    addDesertDecoration(21, 16, 'boulder');
    addDesertDecoration(11, 18, 'bush');
    addDesertDecoration(23, 10, 'bush');
    addDesertDecoration(17, 6, 'bush');
}
// Place ancient sandstone ruins
if (level.name === 'The Forgotten Desert') {
    level.ruins.forEach(([x, y]) => {
        addAncientRuin(x, y);
    });
}


        return {
            islandRows,
            obstacles
        };
    }
}

