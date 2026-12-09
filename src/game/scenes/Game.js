
import { Scene, Input } from 'phaser';
import { LEVELS } from '../levels/levelData';
import { IslandBuilder } from '../world/IslandBuilder';
import { LevelSelectUI } from '../ui/LevelSelectUI';
import { ObjectiveSystem } from '../systems/ObjectiveSystem';
import { PlayerSystem } from '../systems/Player';
import { AudioSystem } from '../systems/AudioSystem';
import { StaminaUI } from '../ui/StaminaUI';

export class Game extends Scene {
    constructor() {
        super('Game');
    }

    preload() {
        this.load.setPath('assets');

        // Ground
        this.load.image('grass', 'ground/grass_1.png');
        this.load.image('grass2', 'ground/grass_2.png');
        this.load.image('sand', 'ground/sand_1.png');

        // Water
        this.load.image('water', 'water/water_deep.png');

        // Nature
        this.load.image('palm', 'nature/palm_tree_top_2.png');
        this.load.image('rock', 'nature/rock_big.png');
        this.load.image('mossyRock', 'nature/rock_mossy.png');
        this.load.image('bush', 'nature/bush_green.png');

        //player
        this.load.image('player', 'player/islander_explorer.png');
    }

   create(data = {}) {
    const levelKey = data.levelKey && LEVELS[data.levelKey]
        ? data.levelKey
        : 'level1';

    const level = LEVELS[levelKey];

    this.currentLevelKey = levelKey;
    this.currentLevel = level;

const tileSize = level.world.tileSize;

// Build the current island
const {
    islandRows,
    obstacles
} = IslandBuilder.build(this, level);

this.islandRows = islandRows;
this.obstacles = obstacles;
       
// Audio system
AudioSystem.create(this);

// Desert ambient wind
if (level.name === 'The Forgotten Desert') {
    AudioSystem.startDesertAmbience(this);
}

       // Ocean background
this.water = this.add.tileSprite(
    512, 384,
    1024, 768,
    'water'
);
// Gentle ocean movement
this.tweens.add({
    targets: this.water,
    tilePositionX: 32,
    duration: 12000,
    yoyo: true,
    repeat: -1,
    ease: 'Sine.easeInOut'
});

this.water.setDepth(-10)
    .setTileScale(2);

// Forgotten Shores ocean atmosphere
if (level.name === 'Forgotten Shores') {
    this.water.setTint(0x559999);
}

// Forgotten Shores atmospheric mist
if (level.name === 'Forgotten Shores') {
    for (let i = 0; i < 8; i++) {
        const mist = this.add.ellipse(
            120 + i * 110,
            150 + (i % 3) * 180,
            130,
            35,
            0xb5eeee,
            0.10
        );

        mist.setDepth(-5);

        this.tweens.add({
            targets: mist,
            x: mist.x + 45,
            alpha: 0.04,
            duration: 5000 + i * 300,
            yoyo: true,
            repeat: -1,
            ease: 'Sine.easeInOut'
        });
    }
}

// Forgotten Desert heat haze
if (level.name === 'The Forgotten Desert') {
    for (let i = 0; i < 7; i++) {
        const heatHaze = this.add.ellipse(
            100 + i * 135,
            170 + (i % 3) * 190,
            100,
            12,
            0xffe2a1,
            0.12
        );

        heatHaze.setDepth(-4);

        this.tweens.add({
            targets: heatHaze,
            x: heatHaze.x + 25,
            scaleX: 1.4,
            alpha: 0.03,
            duration: 3000 + i * 250,
            yoyo: true,
            repeat: -1,
            ease: 'Sine.easeInOut'
        });
    }
}
  
// Forgotten Desert drifting sand particles
if (level.name === 'The Forgotten Desert') {
    for (let i = 0; i < 22; i++) {
        const sandParticle = this.add.circle(
            Phaser.Math.Between(0, 1024),
            Phaser.Math.Between(0, 768),
            Phaser.Math.Between(1, 2),
            0xf5d49a,
            0.45
        );

        sandParticle.setDepth(-3);

        this.tweens.add({
            targets: sandParticle,
            x: sandParticle.x + Phaser.Math.Between(45, 100),
            y: sandParticle.y - Phaser.Math.Between(5, 25),
            alpha: 0.08,
            duration: Phaser.Math.Between(4000, 7000),
            repeat: -1,
            onRepeat: () => {
                sandParticle.setPosition(
                    Phaser.Math.Between(-50, 0),
                    Phaser.Math.Between(0, 768)
                );
                sandParticle.setAlpha(0.45);
            }
        });
    }
}

// Swimming ocean fish
const fishPositions = [
    [75, 130, 1],
    [930, 150, -1],
    [85, 650, 1],
    [940, 630, -1],
];

fishPositions.forEach(([x, y, direction], index) => {
    const fishColor = index % 2 === 0
        ? 0xffc857
        : 0x66d9ef;

    const fish = this.add.container(x, y);
    fish.setDepth(-4);
    fish.setScale(direction, 1);

    // Fish body
    const body = this.add.ellipse(
        0, 0, 20, 10, fishColor
    );

    // Fish tail
    const tail = this.add.triangle(
        -11, 0,
        0, -6,
        0, 6,
        -9, 0,
        fishColor
    );

    // Fish eye
    const eye = this.add.circle(
        6, -1, 1.5, 0x17202a
    );

    fish.add([tail, body, eye]);

    // Swimming movement
    this.tweens.add({
        targets: fish,
        x: x + direction * 35,
        y: y - 8,
        duration: 3000 + index * 400,
        yoyo: true,
        repeat: -1,
        ease: 'Sine.easeInOut',
        delay: index * 350
    });
});


// Rising ocean bubbles
const bubblePositions = [
    [130, 200],
    [850, 270],
    [180, 550],
    [880, 550],
    [500, 200],
    [700, 660]
];

bubblePositions.forEach(([x, y], index) => {
    const size = 5 + (index % 3) * 2;

    const bubble = this.add.container(x, y);
    bubble.setDepth(-3);

    // Transparent bubble body
    const body = this.add.circle(
        0, 0, size,
        0x9be7ff, 0.13
    );

    body.setStrokeStyle(1.5, 0xc8f5ff, 0.85);

    // Small light reflection
    const highlight = this.add.ellipse(
        -size * 0.3,
        -size * 0.35,
        size * 0.35,
        size * 0.2,
        0xffffff,
        0.9
    );

    bubble.add([body, highlight]);

    // Slowly float upwards
    this.tweens.add({
        targets: bubble,
        y: y - 35 - index * 5,
        alpha: 0.15,
        duration: 2500 + index * 350,
        yoyo: true,
        repeat: -1,
        ease: 'Sine.easeInOut',
        delay: index * 400
    });
});


// Drifting ocean clouds
const cloudPositions = [
    [160, 120],
    [820, 140],
    [120, 690],
    [900, 700]
];

cloudPositions.forEach(([x, y], index) => {
    const cloud = this.add.container(x, y);
    cloud.setDepth(-6);
    cloud.setAlpha(0.22);

    // Layered soft cloud shapes
    const cloudParts = [
        [-15, 2, 32, 15],
        [0, -5, 35, 21],
        [17, 2, 30, 15],
        [2, 7, 42, 13]
    ];

    cloudParts.forEach(([offsetX, offsetY, width, height]) => {
        const part = this.add.ellipse(
            offsetX,
            offsetY,
            width,
            height,
            0xeaf8ff
        );

        cloud.add(part);
    });

    // Slowly drift horizontally
    this.tweens.add({
        targets: cloud,
        x: x + (index % 2 === 0 ? 45 : -45),
        duration: 9000 + index * 1500,
        yoyo: true,
        repeat: -1,
        ease: 'Sine.easeInOut',
        delay: index * 1200
    });
});


// Flying seagulls — only three
const seagullPositions = [
    [100, 280],
    [900, 360],
    [520, 85]
];

seagullPositions.forEach(([x, y], index) => {
    const bird = this.add.container(x, y);
    bird.setDepth(-2);

    // Left and right wings
    const leftWing = this.add.ellipse(
        -5, 0, 13, 3, 0xffffff
    );

    const rightWing = this.add.ellipse(
        5, 0, 13, 3, 0xffffff
    );

    leftWing.setRotation(-0.3);
    rightWing.setRotation(0.3);

    // Small bird body
    const body = this.add.ellipse(
        0, 1, 7, 3, 0xffffff
    );

    bird.add([leftWing, rightWing, body]);

    // Flapping wings
    this.tweens.add({
        targets: [leftWing, rightWing],
        scaleY: 1.8,
        duration: 350 + index * 70,
        yoyo: true,
        repeat: -1,
        ease: 'Sine.easeInOut',
        delay: index * 250
    });

    // Flying movement
    this.tweens.add({
        targets: bird,
        x: x + (index % 2 === 0 ? 65 : -65),
        y: y - 12,
        duration: 5000 + index * 1000,
        yoyo: true,
        repeat: -1,
        ease: 'Sine.easeInOut',
        delay: index * 500
    });
});

// Create player
PlayerSystem.create(this);
StaminaUI.create(this);

// Hide stamina during level selection
if (!data.startImmediately) {
    this.staminaBarBg.setVisible(false);
    this.staminaBarFill.setVisible(false);
    this.staminaLabel.setVisible(false);
}

// Create objective system
ObjectiveSystem.create(this, level, tileSize);

// Camera follow
this.cameras.main.setBounds(0, 0, 1024, 768);
this.cameras.main.setZoom(1.35);
this.cameras.main.startFollow(this.player, true, 0.08, 0.08);
// Energy counter HUD
this.fragmentText = this.add.text(150, 145, 'Energy: 0/3', {
    fontSize: '24px',
    color: '#ffffff',
    fontStyle: 'bold',
    stroke: '#000000',
    strokeThickness: 5,
    backgroundColor: '#18352b',
    padding: { x: 10, y: 6 }
});

this.fragmentText
    .setScrollFactor(0)
    .setDepth(1000);

this.playerDirection = 'down';
        this.speed = 220;

        // Keyboard controls
        this.cursors = this.input.keyboard.createCursorKeys();
        this.wasd = this.input.keyboard.addKeys('W,A,S,D');
        this.interactKey = this.input.keyboard.addKey('E');
        this.startKey = this.input.keyboard.addKey('SPACE');
this.gameStarted = false;
this.restartKey = this.input.keyboard.addKey('R');

        // Check whether the player is on the island
        this.isInsideIsland = (x, y) => {
            const radius = 10;

            const points = [
                [x - radius, y],
                [x + radius, y],
                [x, y - radius],
                [x, y + radius]
            ];

            return points.every(([px, py]) => {
                const col = Math.floor(px / tileSize);
                const row = Math.floor(py / tileSize);
                const bounds = this.islandRows[row];

                return bounds &&
                    col >= bounds[0] &&
                    col <= bounds[1];
            });
        };

        // Check collision with trees and rocks
        this.isBlocked = (x, y) => {
            if (!this.isInsideIsland(x, y)) {
                return true;
            }

            const radius = 12;

            return this.obstacles.some(obstacle => {
                return (
                    Math.abs(x - obstacle.x) <
                        radius + obstacle.width / 2 &&
                    Math.abs(y - obstacle.y) <
                        radius + obstacle.height / 2
                );
            });
        };

        // Game title
        this.add.text(20, 20, level.name.toUpperCase(), {
            fontSize: '24px',
            color: '#ffffff',
            fontStyle: 'bold',
            stroke: '#000000',
            strokeThickness: 4
        }).setDepth(100);

        this.completionText = this.add.text(
    512, 220,
    'SIGNAL RESTORED!',
    {
        fontSize: '32px',
        color: '#00ffff',
        fontStyle: 'bold',
        stroke: '#000000',
        strokeThickness: 6
    }
);

this.completionText
    .setOrigin(0.5)
    .setScrollFactor(0)
    .setDepth(2000)
    .setVisible(false);

    // Restart prompt
this.restartText = this.add.text(
    512, 280,
    'PRESS R TO PLAY AGAIN',
    {
        fontSize: '22px',
        color: '#ffff00',
        fontStyle: 'bold',
        stroke: '#000000',
        strokeThickness: 4
    }
);

this.restartText
    .setOrigin(0.5)
    .setScrollFactor(0)
    .setDepth(2000)
    .setVisible(false);

    // Start screen overlay
this.startOverlay = this.add.rectangle(
    512, 384, 1024, 768,
    0x000000, 0.75
);

this.startOverlay
    .setScrollFactor(0)
    .setDepth(3000);

this.startTitle = this.add.text(
    512, 250,
    level.name.toUpperCase(),
    {
        fontSize: '56px',
        color: '#00ffff',
        fontStyle: 'bold',
        stroke: '#000000',
        strokeThickness: 7
    }
).setOrigin(0.5).setScrollFactor(0).setDepth(3001);

this.startDescription = this.add.text(
    512, 340,
    'Collect 3 energy fragments and restore the signal.',
    {
        fontSize: '20px',
        color: '#ffffff'
    }
).setOrigin(0.5).setScrollFactor(0).setDepth(3001);

this.startPrompt = this.add.text(
    512, 440,
    'PRESS SPACE OR CLICK TO START',
    {
        fontSize: '24px',
        color: '#ffff00',
        fontStyle: 'bold'
    }
).setOrigin(0.5).setScrollFactor(0).setDepth(3001);

// Show level selection on initial game launch
if (!data.startImmediately) {
    LevelSelectUI.showSelection(this, (selectedLevel) => {
        this.scene.restart({
            levelKey: selectedLevel,
            startImmediately: true
        });
    });
}
}

    update(time, delta) {

        if (!this.gameStarted) {
    if (
        Input.Keyboard.JustDown(this.startKey) ||
        this.input.activePointer.justDown
    ) {
        this.gameStarted = true;

        this.startOverlay.destroy();
        this.startTitle.destroy();
        this.startDescription.destroy();
        this.startPrompt.destroy();
    }

    return;
}
// Restart the game from Level 1
if (
    this.beaconActivated &&
    Input.Keyboard.JustDown(this.restartKey)
) {
    this.scene.restart({
        levelKey: 'level1'
    });

    return;
}
    
        // Gentle ocean movement
this.water.tilePositionX += 0.015 * delta;
this.water.tilePositionY += 0.005 * delta;

       // Update player movement and depth
PlayerSystem.update(this, delta);
StaminaUI.update(this);
// Update objectives
ObjectiveSystem.update(this);
    }
}
