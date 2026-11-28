
import { Scene } from 'phaser';

export class Game extends Scene {
    constructor() {
        super('Game');
    }

    create() {
        // Create our island background
        this.cameras.main.setBackgroundColor('#397D45');

        // Add a simple player placeholder
        this.player = this.add.circle(400, 300, 18, 0xFFD166);

        // Create keyboard controls
        this.cursors = this.input.keyboard.createCursorKeys();
        this.wasd = this.input.keyboard.addKeys('W,A,S,D');

        // Movement speed
        this.speed = 220;

        // Add a title
        this.add.text(20, 20, 'SIGNAL ISLAND', {
            fontSize: '24px',
            color: '#ffffff',
            fontStyle: 'bold'
        });

        this.add.text(20, 55, 'Move: WASD / Arrow Keys', {
            fontSize: '16px',
            color: '#ffffff'
        });
    }

    
update(time, delta) {
    let velocityX = 0;
    let velocityY = 0;

    // Horizontal movement
    if (this.cursors.left.isDown || this.wasd.A.isDown) {
        velocityX = -1;
    } else if (this.cursors.right.isDown || this.wasd.D.isDown) {
        velocityX = 1;
    }

    // Vertical movement
    if (this.cursors.up.isDown || this.wasd.W.isDown) {
        velocityY = -1;
    } else if (this.cursors.down.isDown || this.wasd.S.isDown) {
        velocityY = 1;
    }

    // Normalize diagonal movement
    const length = Math.hypot(velocityX, velocityY);

    if (length > 0) {
        velocityX /= length;
        velocityY /= length;
    }

    // Move player
    const movement = this.speed * (delta / 1000);

    this.player.x += velocityX * movement;
    this.player.y += velocityY * movement;

    // Keep player inside the screen
    this.player.x = Math.max(18, Math.min(1006, this.player.x));
    this.player.y = Math.max(18, Math.min(750, this.player.y));
}
}
