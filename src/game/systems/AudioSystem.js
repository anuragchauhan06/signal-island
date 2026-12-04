
export class AudioSystem {

    static create(scene) {
        const AudioContextClass =
            window.AudioContext || window.webkitAudioContext;

        if (!AudioContextClass) {
            console.warn('Web Audio API is not supported.');
            return;
        }

        scene.audioContext = new AudioContextClass();

        // Keep the existing scene.playTone() calls working.
        scene.playTone = (frequency, duration, type, volume) => {
            AudioSystem.playTone(
                scene,
                frequency,
                duration,
                type,
                volume
            );
        };
    }

    static playTone(
        scene,
        frequency,
        duration,
        type = 'sine',
        volume = 0.12
    ) {
        const context = scene.audioContext;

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
}
