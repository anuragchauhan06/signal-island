
export class StaminaUI {

    static create(scene) {
        const x = 150;
        const y = 195;
        const width = 180;
        const height = 12;

        // Background
        scene.staminaBarBg = scene.add.rectangle(
            x, y, width, height, 0x222222
        )
        .setOrigin(0, 0.5)
        .setScrollFactor(0)
        .setDepth(10000);

        // Green stamina fill
        scene.staminaBarFill = scene.add.rectangle(
            x, y, width, height, 0x42d66b
        )
        .setOrigin(0, 0.5)
        .setScrollFactor(0)
        .setDepth(10001);

        // Label
        scene.staminaLabel = scene.add.text(
            x, y - 20, 'STAMINA', {
                fontSize: '12px',
                color: '#ffffff',
                fontStyle: 'bold',
                stroke: '#000000',
                strokeThickness: 3
            }
        )
        .setScrollFactor(0)
        .setDepth(10002);
    }

    static update(scene) {
    const percentage = Math.max(
        0,
        Math.min(
            1,
            scene.sprintStamina / scene.maxSprintStamina
        )
    );

    // Update stamina bar width
    scene.staminaBarFill.width = 180 * percentage;

    // Dynamic stamina warning colors
    if (percentage <= 0.1) {
        // Critical: red
        scene.staminaBarFill.setFillStyle(0xff3333);
    } else if (percentage <= 0.25) {
        // Low: orange
        scene.staminaBarFill.setFillStyle(0xffa500);
    } else {
        // Normal: green
        scene.staminaBarFill.setFillStyle(0x42d66b);
    }
}
}
