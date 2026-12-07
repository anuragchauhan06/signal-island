
export class PlayerSystem {

    static create(scene) {
        // Player shadow
        scene.playerShadow = scene.add.ellipse(
            512, 397,
            22, 10,
            0x000000,
            0.3
        );

        scene.playerShadow.setDepth(9);

        // Player sprite
        scene.player = scene.add.image(
            512, 384, 'player'
        );

        scene.player.setScale(2);
        scene.player.setDepth(10);

        // Movement speed
        scene.speed = 220;
        // Sprint controls
scene.sprintKey = scene.input.keyboard.addKey('SHIFT');
scene.sprintMultiplier = 1.6;
// Sprint stamina
scene.sprintStamina = 100;
scene.maxSprintStamina = 100;
scene.staminaDrain = 35;
scene.staminaRegen = 25;
// Sprint dust particle timer
scene.sprintDustTimer = scene.time.addEvent({
    delay: 120,
    loop: true,
    callback: () => {
        if (!scene.isSprinting) return;

        const offsets = {
            left: { x: 10, y: 8 },
            right: { x: -10, y: 8 },
            up: { x: 0, y: 18 },
            down: { x: 0, y: -5 }
        };

        const offset = offsets[scene.playerFacing] || offsets.down;

        const dust = scene.add.circle(
            scene.player.x + offset.x,
            scene.player.y + offset.y,
            3,
            0xe8d5ad,
            0.7
        );

        dust.setDepth(scene.player.y - 2);

        scene.tweens.add({
            targets: dust,
            y: dust.y + 8,
            alpha: 0,
            scale: 1.8,
            duration: 350,
            onComplete: () => dust.destroy()
        });
    }
});
        // Player facing direction
scene.playerFacing = 'down';
scene.footstepTimer = 0;
scene.walkFootstepInterval = 380;
scene.sprintFootstepInterval = 230;
    }

    static update(scene, delta) {
        let vx = 0;
        let vy = 0;
        // Smooth movement settings
const acceleration = 10;
const deceleration = 14;

if (scene.moveVelocityX === undefined) {
    scene.moveVelocityX = 0;
    scene.moveVelocityY = 0;
}

        // Read movement input
        if (
            scene.cursors.left.isDown ||
            scene.wasd.A.isDown
        ) {
            vx = -1;
        } else if (
            scene.cursors.right.isDown ||
            scene.wasd.D.isDown
        ) {
            vx = 1;
        }

        if (
            scene.cursors.up.isDown ||
            scene.wasd.W.isDown
        ) {
            vy = -1;
        } else if (
            scene.cursors.down.isDown ||
            scene.wasd.S.isDown
        ) {
            vy = 1;
        }

        // Track player facing direction
if (vx < 0) {
    scene.playerFacing = 'left';
} else if (vx > 0) {
    scene.playerFacing = 'right';
} else if (vy < 0) {
    scene.playerFacing = 'up';
} else if (vy > 0) {
    scene.playerFacing = 'down';
}
// Visually turn player left and right
if (vx < 0) {
    scene.player.setFlipX(true);
} else if (vx > 0) {
    scene.player.setFlipX(false);
}

        // Normalize diagonal movement
        const length = Math.hypot(vx, vy);

        if (length > 0) {
            vx /= length;
            vy /= length;
        }

      // Sprint stamina management
const isSprinting =
    scene.sprintKey.isDown &&
    length > 0 &&
    scene.sprintStamina > 0;
    scene.isSprinting = isSprinting;
    // Sprint visual effect
if (isSprinting) {
    scene.player.setTint(0x9effff);
} else {
    scene.player.clearTint();
}

if (isSprinting) {
    scene.sprintStamina -= scene.staminaDrain * delta / 1000;
} else {
    scene.sprintStamina += scene.staminaRegen * delta / 1000;
}

scene.sprintStamina = Math.max(
    0,
    Math.min(scene.maxSprintStamina, scene.sprintStamina)
);

// Calculate movement speed
const currentSpeed = isSprinting
    ? scene.speed * scene.sprintMultiplier
    : scene.speed;

// Smooth acceleration and deceleration
const smoothing = length > 0 ? acceleration : deceleration;
const blend = 1 - Math.exp(-smoothing * delta / 1000);

scene.moveVelocityX += (vx - scene.moveVelocityX) * blend;
scene.moveVelocityY += (vy - scene.moveVelocityY) * blend;

// Normalize smoothed diagonal movement
const velocityLength = Math.hypot(
    scene.moveVelocityX,
    scene.moveVelocityY
);

if (velocityLength > 1) {
    scene.moveVelocityX /= velocityLength;
    scene.moveVelocityY /= velocityLength;
}

const movementX = scene.moveVelocityX * currentSpeed * delta / 1000;
const movementY = scene.moveVelocityY * currentSpeed * delta / 1000;
// Procedural footstep sounds
if (length > 0) {
    scene.footstepTimer += delta;

    const footstepInterval = isSprinting
        ? scene.sprintFootstepInterval
        : scene.walkFootstepInterval;

    if (scene.footstepTimer >= footstepInterval) {
        scene.footstepTimer = 0;

        if (scene.playTone) {
            scene.playTone(
                isSprinting ? 125 : 95,
                0.055,
                'triangle',
                0.035
            );
        }
    }
} else {
    scene.footstepTimer = 0;
}
        // Horizontal collision
        const nextX = scene.player.x + movementX;
        if (!scene.isBlocked(nextX, scene.player.y)) {
            scene.player.x = nextX;
        }

        // Vertical collision
      const nextY = scene.player.y + movementY;
        if (!scene.isBlocked(scene.player.x, nextY)) {
            scene.player.y = nextY;
        }

        // Update shadow position
        scene.playerShadow.setPosition(
            scene.player.x,
            scene.player.y + 13
        );

        // Dynamic depth sorting
        scene.playerShadow.setDepth(scene.player.y - 1);
        scene.player.setDepth(scene.player.y);
    }
}
