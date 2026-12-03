
import { Scene, Input } from 'phaser';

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

    create() {
        const tileSize = 32;
        // Player animations
const directions = ['down', 'left', 'right', 'up'];
// Audio system
const AudioContextClass =
    window.AudioContext || window.webkitAudioContext;

this.audioContext = new AudioContextClass();

directions.forEach((direction, row) => {
    this.anims.create({
        key: `walk-${direction}`,
        frames: this.anims.generateFrameNumbers('player', {
            start: row * 5,
            end: row * 5 + 4
        }),
        frameRate: 8,
        repeat: -1
    });
});

        // Ocean background
       this.water = this.add.tileSprite(
    512, 384,
    1024, 768,
    'water'
);

this.water.setDepth(-10)
        .setTileScale(2);

        // Island shape: left and right tile boundaries per row
        const shape = [
            [14, 17],
            [11, 20],
            [9, 22],
            [8, 23],
            [7, 24],
            [6, 25],
            [6, 25],
            [5, 26],
            [5, 26],
            [5, 26],
            [6, 25],
            [6, 25],
            [7, 24],
            [8, 23],
            [9, 22],
            [11, 20],
            [14, 17]
        ];

        this.islandRows = Array(24).fill(null);

        // Draw sandy island
        shape.forEach(([left, right], index) => {
            const y = index + 3;

            this.islandRows[y] = [left, right];

            for (let x = left; x <= right; x++) {
                this.add.image(
                    x * tileSize,
                    y * tileSize,
                    'sand'
                )
                .setOrigin(0)
                .setDisplaySize(tileSize, tileSize);
            }
        });

// Beach decorations: shells and tiny stones
shape.forEach(([left, right], index) => {
    const y = index + 3;

    // Only decorate the sandy edge tiles
    const beachTiles = [...new Set([left, right])];

    beachTiles.forEach((x) => {
        if ((x * 11 + y * 5) % 3 === 0) {
            const isShell = (x + y) % 2 === 0;

            const decoration = isShell
                ? this.add.ellipse(
                    x * tileSize + 16,
                    y * tileSize + 16,
                    7, 4,
                    0xffd6a0
                )
                : this.add.circle(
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

                this.add.image(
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
            const grassDetail = this.add.circle(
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

            const color = flowerColors[(x + y) % flowerColors.length];

            const flowerX = x * tileSize + 16;
            const flowerY = y * tileSize + 16;

            // Create a flower container
            const flower = this.add.container(flowerX, flowerY);
            flower.setDepth(y * tileSize + 2);

            // Four petals
            const petalPositions = [
                [0, -4],
                [0, 4],
                [-4, 0],
                [4, 0]
            ];

            petalPositions.forEach(([offsetX, offsetY]) => {
                const petal = this.add.circle(
                    offsetX,
                    offsetY,
                    3,
                    color
                );

                flower.add(petal);
            });

            // Flower center
            const center = this.add.circle(
                0, 0, 2, 0xffe66d
            );

            flower.add(center);

            // Gentle swaying animation
            this.tweens.add({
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

// Objects that block player movement
        this.obstacles = [];

       const addTree = (gridX, gridY) => {
    const x = gridX * tileSize + 16;
    const y = gridY * tileSize + 30;

    const tree = this.add.image(x, y, 'palm')
        .setOrigin(0.5, 1)
        .setScale(3);

    // Depth is based on the tree's base
    tree.setDepth(y);
    // Gentle palm tree sway
this.tweens.add({
    targets: tree,
    angle: 3,
    duration: 2200 + gridX * 30,
    yoyo: true,
    repeat: -1,
    ease: 'Sine.easeInOut'
});

    this.obstacles.push({
        x,
        y: y - 8,
        width: 22,
        height: 14
    });
};

       const addRock = (gridX, gridY, key) => {
    const x = gridX * tileSize + 16;
    const y = gridY * tileSize + 16;

    const rock = this.add.image(x, y, key)
        .setScale(2);

    rock.setDepth(y + 10);

    this.obstacles.push({
        x,
        y,
        width: 24,
        height: 20
    });
};

        // Place trees and rocks
        addTree(11, 8);
        addTree(21, 9);
        addTree(10, 15);
        addTree(22, 14);

        addRock(15, 7, 'rock');
        addRock(19, 13, 'mossyRock');
        addRock(13, 17, 'rock');
        addRock(19, 17, 'bush');

  
// Swimming ocean fish
const fishPositions = [
    [75, 130, 1],
    [930, 170, -1],
    [85, 650, 1],
    [940, 630, -1],
    [500, 65, 1]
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
    [130, 180],
    [850, 250],
    [180, 570],
    [880, 570],
    [500, 100],
    [700, 680]
];

bubblePositions.forEach(([x, y], index) => {
    const size = 5 + (index % 3) * 2;

    const bubble = this.add.container(x, y);
    bubble.setDepth(-3);

    // Transparent bubble body
    const body = this.add.circle(
        0, 0, size,
        0x9be7ff, 0.12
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
    [160, 100],
    [820, 120],
    [120, 680],
    [900, 690]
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
    [100, 260],
    [900, 380],
    [520, 75]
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

        // PlayerShadow
this.playerShadow = this.add.ellipse(
    512, 397,
    22, 10,
    0x000000,
    0.3
);

this.playerShadow.setDepth(9);

// Player
this.player = this.add.image(512, 384, 'player');
this.player.setScale(2);
this.player.setDepth(10);

// Energy fragments
this.fragments = [];
this.fragmentCount = 0;
this.beaconActivated = false;

const fragmentPositions = [
    [8, 10],
    [24, 11],
    [18, 5]
];

fragmentPositions.forEach(([gridX, gridY]) => {
    const x = gridX * tileSize + 16;
    const y = gridY * tileSize + 16;

    const fragment = this.add.star(
        x, y, 5, 5, 11, 0x00ffff
    );

    fragment.setDepth(5);
    fragment.setStrokeStyle(2, 0xffffff);

    this.fragments.push(fragment);
});
// Signal beacon
const beaconX = 16 * tileSize + 16;
const beaconY = 15 * tileSize + 16;

this.beacon = this.add.container(beaconX, beaconY);

// Stone base
const beaconBase = this.add.ellipse(
    0, 8, 42, 16, 0x263238
);

// Beacon tower
const beaconTower = this.add.rectangle(
    0, -7, 20, 34, 0x78909c
);

// Glowing signal crystal
this.beaconCrystal = this.add.triangle(
    0, -32,
    0, -13,
    -11, 7,
    11, 7,
    0x00ffff
);

this.beacon.add([
    beaconBase,
    beaconTower,
    this.beaconCrystal
]);

this.beacon.setDepth(6);
this.beacon.setVisible(false);

// Beacon interaction prompt
this.beaconPrompt = this.add.text(
    0, 0,
    'Press E to activate',
    {
        fontSize: '16px',
        color: '#ffffff',
        fontStyle: 'bold',
        backgroundColor: '#18352b',
        padding: { x: 8, y: 5 }
    }
);

this.beaconPrompt.setOrigin(0.5);
this.beaconPrompt.setDepth(100);
this.beaconPrompt.setVisible(false);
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
        this.add.text(20, 20, 'SIGNAL ISLAND', {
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
    'SIGNAL ISLAND',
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
// Restart after mission completion
if (
    this.beaconActivated &&
    Input.Keyboard.JustDown(this.restartKey)
) {
    this.scene.restart();
    return;
}
        let vx = 0;
        let vy = 0;
        // Gentle ocean movement
this.water.tilePositionX += 0.015 * delta;
this.water.tilePositionY += 0.005 * delta;

        if (this.cursors.left.isDown || this.wasd.A.isDown) {
            vx = -1;
        } else if (this.cursors.right.isDown || this.wasd.D.isDown) {
            vx = 1;
        }

        if (this.cursors.up.isDown || this.wasd.W.isDown) {
            vy = -1;
        } else if (this.cursors.down.isDown || this.wasd.S.isDown) {
            vy = 1;
        }

        // Normalize diagonal movement
        const length = Math.hypot(vx, vy);

        if (length > 0) {
            vx /= length;
            vy /= length;
        }

        const movement = this.speed * delta / 1000;

        // Horizontal movement and collision
        const nextX = this.player.x + vx * movement;

        if (!this.isBlocked(nextX, this.player.y)) {
            this.player.x = nextX;
        }

        // Vertical movement and collision
        const nextY = this.player.y + vy * movement;

        if (!this.isBlocked(this.player.x, nextY)) {
            this.player.y = nextY;
        }
        // Collect energy fragments
this.fragments = this.fragments.filter(fragment => {
    const distance = Math.hypot(
    this.player.x - fragment.x,
    this.player.y - fragment.y
);

    if (distance < 20) {
        fragment.destroy();
        this.fragmentCount++;

        // Collection feedback
this.tweens.add({
    targets: this.fragmentText,
    scale: 1.2,
    duration: 120,
    yoyo: true,
    ease: 'Sine.easeInOut'
});

        // Fragment collection sound
this.playTone(660, 0.10);

this.time.delayedCall(90, () => {
    this.playTone(990, 0.12);
});

        this.fragmentText.setText(
    `Energy: ${this.fragmentCount}/3`
);
if (this.fragmentCount === 3) {
    this.beacon.setVisible(true);
}

        console.log(
            `Energy fragments: ${this.fragmentCount}/3`
        );

        return false;
    }

    return true;
});
   
// Beacon proximity detection
if (this.beacon.visible && !this.beaconActivated) {
    const distanceToBeacon = Math.hypot(
        this.player.x - this.beacon.x,
        this.player.y - this.beacon.y
    );

    this.beaconPrompt
        .setPosition(this.beacon.x, this.beacon.y - 65)
        .setVisible(distanceToBeacon < 65);
        if (
    distanceToBeacon < 65 &&
    Input.Keyboard.JustDown(this.interactKey)
) {
    this.activateBeacon();
}
} else {
    this.beaconPrompt.setVisible(false);
}
// Follow player with shadow
this.playerShadow.setPosition(
    this.player.x,
    this.player.y + 13
);

this.playerShadow.setDepth(this.player.y - 1);
this.player.setDepth(this.player.y);
    }

    playTone(frequency, duration, type = 'sine', volume = 0.12) {
    const context = this.audioContext;

    if (!context) return;

    if (context.state === 'suspended') {
        context.resume();
    }

    const oscillator = context.createOscillator();
    const gain = context.createGain();

    oscillator.type = type;
    oscillator.frequency.setValueAtTime(
        frequency,
        context.currentTime
    );

    gain.gain.setValueAtTime(volume, context.currentTime);
    gain.gain.exponentialRampToValueAtTime(
        0.001,
        context.currentTime + duration
    );

    oscillator.connect(gain);
    gain.connect(context.destination);

    oscillator.start();
    oscillator.stop(context.currentTime + duration);
}

    activateBeacon() {
    this.beaconActivated = true;
    // Beacon activation sound
this.playTone(523, 0.18);

this.time.delayedCall(130, () => {
    this.playTone(659, 0.18);
});

this.time.delayedCall(260, () => {
    this.playTone(784, 0.30);
});
    this.beaconPrompt.setVisible(false);

    // Change crystal colour
    this.beaconCrystal.setFillStyle(0x00ff66);

    // Continuous beacon glow
this.tweens.add({
    targets: this.beaconCrystal,
    alpha: 0.4,
    duration: 600,
    yoyo: true,
    repeat: -1,
    ease: 'Sine.easeInOut'
});

    // Create energy pulse
    const pulse = this.add.circle(
        this.beacon.x,
        this.beacon.y,
        12,
        0x00ffff,
        0.5
    );

    pulse.setStrokeStyle(3, 0xffffff);
    pulse.setDepth(7);

    this.tweens.add({
        targets: pulse,
        scale: 10,
        alpha: 0,
        duration: 1000,
        ease: 'Cubic.easeOut',
        onComplete: () => pulse.destroy()
    });

    // Show completion message
    this.completionText.setVisible(true);
    this.restartText.setVisible(true);

    this.tweens.add({
        targets: this.completionText,
        alpha: 1,
        duration: 700,
        ease: 'Power2'
    });

    console.log('SIGNAL ACTIVATED!');
}
}
