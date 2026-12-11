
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
        volume = 0.15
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
        static startDesertAmbience(scene) {
        const context = scene.audioContext;

        if (!context) return;

        // Avoid duplicate ambient sounds
        if (scene.desertAmbienceSource) return;

        const bufferSize = context.sampleRate * 3;
        const buffer = context.createBuffer(
            1,
            bufferSize,
            context.sampleRate
        );

        const data = buffer.getChannelData(0);

        // Generate soft wind noise
        for (let i = 0; i < bufferSize; i++) {
            data[i] = (Math.random() * 2 - 1) * 0.35;
        }

        const source = context.createBufferSource();
        source.buffer = buffer;
        source.loop = true;

        const filter = context.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.value = 450;

        const gain = context.createGain();
        gain.gain.value = 0.025;

        source.connect(filter);
        filter.connect(gain);
        gain.connect(context.destination);

        source.start();

        scene.desertAmbienceSource = source;
        scene.desertAmbienceGain = gain;

        // Stop ambience when leaving the scene
        scene.events.once('shutdown', () => {
            source.stop();
            scene.desertAmbienceSource = null;
            scene.desertAmbienceGain = null;
        });
    }
}
