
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
    }

    static update(scene, delta) {
        let vx = 0;
        let vy = 0;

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

        // Normalize diagonal movement
        const length = Math.hypot(vx, vy);

        if (length > 0) {
            vx /= length;
            vy /= length;
        }

        const movement = scene.speed * delta / 1000;

        // Horizontal collision
        const nextX = scene.player.x + vx * movement;

        if (!scene.isBlocked(nextX, scene.player.y)) {
            scene.player.x = nextX;
        }

        // Vertical collision
        const nextY = scene.player.y + vy * movement;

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
