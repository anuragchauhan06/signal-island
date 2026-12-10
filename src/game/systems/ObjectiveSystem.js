
import { Input } from 'phaser';

export class ObjectiveSystem {

    static create(scene, level, tileSize) {
        // Energy fragments
        scene.fragments = [];
        scene.fragmentCount = 0;
        scene.beaconActivated = false;

      // Ancient relic collectibles — Forgotten Desert only
if (level.name === 'The Forgotten Desert' && level.relics) {
    scene.relics = [];
    scene.relicCount = 0;

    level.relics.forEach(([gridX, gridY], index) => {
        const x = gridX * tileSize + 16;
        const y = gridY * tileSize + 16;

        const relic = scene.add.star(
            x, y, 6, 7, 15, 0xffc857
        );

        relic.setStrokeStyle(2, 0xfff1b8);
        relic.setDepth(y + 5);

        scene.tweens.add({
            targets: relic,
            y: y - 9,
            angle: 360,
            scale: 1.2,
            duration: 1500 + index * 200,
            yoyo: true,
            repeat: -1,
            ease: 'Sine.easeInOut'
        });

        scene.relics.push(relic);
    });

    // Desert relic counter
    scene.relicText = scene.add.text(
        25, 62,
        'Relics: 0/3',
        {
            fontSize: '16px',
            color: '#ffd166',
            fontStyle: 'bold',
            stroke: '#000000',
            strokeThickness: 3
        }
    );

    scene.relicText
        .setScrollFactor(0)
        .setDepth(1000);
}

        level.fragments.forEach(([gridX, gridY]) => {
            const x = gridX * tileSize + 16;
            const y = gridY * tileSize + 16;

            const fragment = scene.add.star(
                x, y, 5, 5, 11, 0x00ffff
            );

            fragment.setDepth(5);
            fragment.setStrokeStyle(2, 0xffffff);

            scene.fragments.push(fragment);
            // Gentle energy fragment pulse
scene.tweens.add({
    targets: fragment,
    scale: 1.2,
    duration: 900,
    yoyo: true,
    repeat: -1,
    ease: 'Sine.easeInOut'
});
        });

        // Signal beacon position
        const beaconX = level.beacon.gridX * tileSize + 16;
        const beaconY = level.beacon.gridY * tileSize + 16;

        scene.beacon = scene.add.container(beaconX, beaconY);

        const beaconBase = scene.add.ellipse(
            0, 8, 42, 16, 0x263238
        );

        const beaconTower = scene.add.rectangle(
            0, -7, 20, 34, 0x78909c
        );

        scene.beaconCrystal = scene.add.triangle(
            0, -32,
            0, -13,
            -11, 7,
            11, 7,
            0x00ffff
        );

        scene.beacon.add([
            beaconBase,
            beaconTower,
            scene.beaconCrystal
        ]);

        scene.beacon.setDepth(6);
        scene.beacon.setVisible(false);

        // Ancient gate — Forgotten Shores only
if (level.name === 'Forgotten Shores') {
    const gateX = beaconX + 85;
    const gateY = beaconY;

    scene.ancientGate = scene.add.container(gateX, gateY);

    const leftPillar = scene.add.rectangle(
        -24, 0, 12, 48, 0x66776c
    );

    const rightPillar = scene.add.rectangle(
        24, 0, 12, 48, 0x66776c
    );

    const topStone = scene.add.rectangle(
        0, -24, 60, 12, 0x89998a
    );

    const rune = scene.add.circle(
        0, -24, 5, 0x00ffff
    );

    scene.ancientGate.add([
        leftPillar,
        rightPillar,
        topStone,
        rune
    ]);

    scene.ancientGate.setDepth(gateY + 5);
    scene.ancientGate.setVisible(false);

    // Hidden energy artifact
scene.hiddenArtifactCollected = false;

scene.hiddenArtifact = scene.add.star(
    gateX + 80,
    gateY,
    8,
    7,
    16,
    0xffd166
);

scene.hiddenArtifact
    .setStrokeStyle(2, 0xffffff)
    .setDepth(gateY + 10)
    .setVisible(false);

    scene.gateParts = {
        leftPillar,
        rightPillar,
        topStone
    };
}

        // Beacon interaction prompt
        scene.beaconPrompt = scene.add.text(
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

        scene.beaconPrompt
            .setOrigin(0.5)
            .setDepth(100)
            .setVisible(false);
    }

    static update(scene) {
        // Collect energy fragments
        scene.fragments = scene.fragments.filter(fragment => {
            const distance = Math.hypot(
                scene.player.x - fragment.x,
                scene.player.y - fragment.y
            );

            if (distance < 20) {
                fragment.destroy();
                scene.fragmentCount++;
                // Floating collection feedback
const pickupText = scene.add.text(
    fragment.x,
    fragment.y - 20,
    '+1 ENERGY',
    {
        fontSize: '16px',
        color: '#00ffff',
        fontStyle: 'bold',
        stroke: '#000000',
        strokeThickness: 4
    }
);

pickupText
    .setOrigin(0.5)
    .setDepth(scene.player.y + 50);

scene.tweens.add({
    targets: pickupText,
    y: pickupText.y - 45,
    alpha: 0,
    duration: 800,
    ease: 'Power2',
    onComplete: () => pickupText.destroy()
});

                // Collection feedback
                scene.tweens.add({
                    targets: scene.fragmentText,
                    scale: 1.2,
                    duration: 120,
                    yoyo: true,
                    ease: 'Sine.easeInOut'
                });

                // Collection sound
                scene.playTone(660, 0.10);

                scene.time.delayedCall(90, () => {
                    scene.playTone(990, 0.12);
                });

                scene.fragmentText.setText(
                    `Energy: ${scene.fragmentCount}/${scene.currentLevel.fragments.length}`
                );

                // Reveal beacon when all fragments are collected
               if (
    scene.fragmentCount ===
    scene.currentLevel.fragments.length
) {
    scene.beacon.setVisible(true);

    if (scene.ancientGate && !scene.gateOpened) {
        scene.gateOpened = true;
        scene.ancientGate.setVisible(true);

        // Reveal hidden artifact
scene.hiddenArtifact.setVisible(true);

scene.tweens.add({
    targets: scene.hiddenArtifact,
    angle: 360,
    scale: 1.35,
    duration: 1800,
    repeat: -1,
    ease: 'Sine.easeInOut'
});

        // Ancient gate activation effects
scene.cameras.main.shake(300, 0.004);

scene.playTone(523, 0.15);

scene.time.delayedCall(120, () => {
    scene.playTone(784, 0.25);
});

// Cyan energy burst
for (let i = 0; i < 8; i++) {
    const angle = (Math.PI * 2 * i) / 8;

    const particle = scene.add.circle(
        scene.ancientGate.x,
        scene.ancientGate.y,
        4,
        0x00ffff
    );

    particle.setDepth(100);

    scene.tweens.add({
        targets: particle,
        x: particle.x + Math.cos(angle) * 65,
        y: particle.y + Math.sin(angle) * 65,
        alpha: 0,
        scale: 0.2,
        duration: 700,
        ease: 'Cubic.easeOut',
        onComplete: () => particle.destroy()
    });
}

        scene.tweens.add({
            targets: scene.gateParts.leftPillar,
            x: -38,
            duration: 900,
            ease: 'Back.easeOut'
        });

        scene.tweens.add({
            targets: scene.gateParts.rightPillar,
            x: 38,
            duration: 900,
            ease: 'Back.easeOut'
        });

        scene.tweens.add({
            targets: scene.gateParts.topStone,
            y: -55,
            duration: 900,
            ease: 'Back.easeOut'
        });
    }
}

                console.log(
                    `Energy fragments: ${scene.fragmentCount}/${scene.currentLevel.fragments.length}`
                );

                return false;
            }

            return true;
        });
        // Collect ancient desert relics
if (scene.relics) {
    scene.relics = scene.relics.filter(relic => {
        const distance = Math.hypot(
            scene.player.x - relic.x,
            scene.player.y - relic.y
        );

        if (distance < 24) {
            const x = relic.x;
            const y = relic.y;

            relic.destroy();
            scene.relicCount++;
            scene.relicText.setText(
    `Relics: ${scene.relicCount}/${scene.currentLevel.relics.length}`
);

            const pickupText = scene.add.text(
                x, y - 24,
                '+1 RELIC',
                {
                    fontSize: '16px',
                    color: '#ffd166',
                    fontStyle: 'bold',
                    stroke: '#000000',
                    strokeThickness: 4
                }
            ).setOrigin(0.5).setDepth(10000);

            scene.tweens.add({
                targets: pickupText,
                y: pickupText.y - 45,
                alpha: 0,
                duration: 900,
                ease: 'Power2',
                onComplete: () => pickupText.destroy()
            });

            scene.playTone(880, 0.12);
            scene.time.delayedCall(100, () => {
                scene.playTone(1175, 0.16);
            });

            return false;
        }

        return true;
    });
}
// Collect hidden energy artifact
if (
    scene.hiddenArtifact &&
    scene.hiddenArtifact.visible &&
    !scene.hiddenArtifactCollected
) {
    const distance = Math.hypot(
        scene.player.x - scene.hiddenArtifact.x,
        scene.player.y - scene.hiddenArtifact.y
    );

    if (distance < 25) {
        scene.hiddenArtifactCollected = true;
        scene.hiddenArtifact.destroy();

        scene.playTone(880, 0.2);

        const foundText = scene.add.text(
            scene.player.x,
            scene.player.y - 40,
            'RARE ARTIFACT FOUND!!',
            {
                fontSize: '20px',
                color: '#ffd166',
                fontStyle: 'bold',
                stroke: '#000000',
                strokeThickness: 4
            }
        ).setOrigin(0.5).setDepth(10000);

        scene.tweens.add({
            targets: foundText,
            y: foundText.y - 55,
            alpha: 0,
            duration: 1600,
            onComplete: () => foundText.destroy()
        });
    }
}
        // Beacon proximity detection
        if (scene.beacon.visible && !scene.beaconActivated) {
            const distanceToBeacon = Math.hypot(
                scene.player.x - scene.beacon.x,
                scene.player.y - scene.beacon.y
            );

            scene.beaconPrompt
                .setPosition(
                    scene.beacon.x,
                    scene.beacon.y - 65
                )
                .setVisible(distanceToBeacon < 65);

            if (
                distanceToBeacon < 65 &&
                Input.Keyboard.JustDown(scene.interactKey)
            ) {
                ObjectiveSystem.activateBeacon(scene);
            }
        } else {
            scene.beaconPrompt.setVisible(false);
        }
    }

    static activateBeacon(scene) {
        scene.beaconActivated = true;

        // Special Forgotten Shores completion celebration
if (
    scene.currentLevel.name === 'Forgotten Shores' &&
    scene.hiddenArtifactCollected
) {
    scene.cameras.main.flash(
        700, 255, 190, 70
    );

    scene.cameras.main.shake(450, 0.005);

    scene.playTone(880, 0.25);

    scene.time.delayedCall(180, () => {
        scene.playTone(1100, 0.35);
    });
}

// Camera feedback
scene.cameras.main.shake(250, 0.003);
// Brief cyan screen flash
scene.cameras.main.flash(
    300,
    0,
    255,
    255,
    false,
    (camera, progress) => {
        // Flash fades automatically
    }
);
       // Unlock the next level
if (scene.currentLevel.nextLevel === 'level2') {
    localStorage.setItem(
        'signalIslandLevel2Unlocked',
        'true'
    );
}

if (scene.currentLevel.nextLevel === 'level3') {
    localStorage.setItem(
        'signalIslandLevel3Unlocked',
        'true'
    );
}

        // Beacon activation sound
        scene.playTone(523, 0.18);

        scene.time.delayedCall(130, () => {
            scene.playTone(659, 0.18);
        });

        scene.time.delayedCall(260, () => {
            scene.playTone(784, 0.30);
        });

        scene.beaconPrompt.setVisible(false);

        // Change crystal colour
        scene.beaconCrystal.setFillStyle(0x00ff66);

        // Continuous beacon glow
        scene.tweens.add({
            targets: scene.beaconCrystal,
            alpha: 0.4,
            duration: 600,
            yoyo: true,
            repeat: -1,
            ease: 'Sine.easeInOut'
        });

        // Create energy pulse
        const pulse = scene.add.circle(
            scene.beacon.x,
            scene.beacon.y,
            12,
            0x00ffff,
            0.5
        );

        pulse.setStrokeStyle(3, 0xffffff);
        pulse.setDepth(7);

        scene.tweens.add({
            targets: pulse,
            scale: 10,
            alpha: 0,
            duration: 1000,
            ease: 'Cubic.easeOut',
            onComplete: () => pulse.destroy()
        });

       // Level completion reward
if (
    scene.currentLevel.name === 'Forgotten Shores' &&
    scene.hiddenArtifactCollected
) {
    scene.completionText.setText(
        'ANCIENT SECRETS DISCOVERED!'
    );

    scene.completionText.setColor('#ffd166');
} else {
    scene.completionText.setText(
        scene.currentLevel.name + ' COMPLETE!'
    );

    scene.completionText.setColor('#ffffff');
}

        scene.restartText.setVisible(true);

        if (scene.currentLevel.nextLevel) {
            scene.restartText.setText('NEXT LEVEL LOADING...');
        } else {
            scene.restartText.setText('PRESS R TO PLAY AGAIN');
        }

        scene.completionText.setVisible(true);

        // Automatically load the next level
        if (scene.currentLevel.nextLevel) {
            const nextLevelKey = scene.currentLevel.nextLevel;

            scene.time.delayedCall(2500, () => {
                scene.scene.restart({
                    levelKey: nextLevelKey
                });
            });
        }

        scene.tweens.add({
            targets: scene.completionText,
            alpha: 1,
            duration: 700,
            ease: 'Power2'
        });

        console.log('SIGNAL ACTIVATED!');
    }
}
