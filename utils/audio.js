// Web Audio API Synthesized Sound Effects (No external assets required!)

class CuteSoundEngine {
  constructor() {
    this.audioCtx = null;
    this.isPlayingMusic = false;
    this.musicTimer = null;
  }

  initContext() {
    if (!this.audioCtx) {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      this.audioCtx = new AudioContext();
    }
    if (this.audioCtx.state === 'suspended') {
      this.audioCtx.resume();
    }
  }

  // Pop sound for popping balloons
  playPop() {
    try {
      this.initContext();
      const osc = this.audioCtx.createOscillator();
      const gain = this.audioCtx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(400, this.audioCtx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(900, this.audioCtx.currentTime + 0.08);

      gain.gain.setValueAtTime(0.3, this.audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, this.audioCtx.currentTime + 0.08);

      osc.connect(gain);
      gain.connect(this.audioCtx.destination);

      osc.start();
      osc.stop(this.audioCtx.currentTime + 0.08);
    } catch (e) {
      console.log('Audio pop effect error:', e);
    }
  }

  // Candle blow whoosh sound effect
  playBlow() {
    try {
      this.initContext();
      const bufferSize = this.audioCtx.sampleRate * 0.25;
      const buffer = this.audioCtx.createBuffer(1, bufferSize, this.audioCtx.sampleRate);
      const output = buffer.getChannelData(0);

      for (let i = 0; i < bufferSize; i++) {
        output[i] = Math.random() * 2 - 1;
      }

      const whiteNoise = this.audioCtx.createBufferSource();
      whiteNoise.buffer = buffer;

      const filter = this.audioCtx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(800, this.audioCtx.currentTime);
      filter.frequency.exponentialRampToValueAtTime(150, this.audioCtx.currentTime + 0.25);

      const gain = this.audioCtx.createGain();
      gain.gain.setValueAtTime(0.25, this.audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, this.audioCtx.currentTime + 0.25);

      whiteNoise.connect(filter);
      filter.connect(gain);
      gain.connect(this.audioCtx.destination);

      whiteNoise.start();
      whiteNoise.stop(this.audioCtx.currentTime + 0.25);
    } catch (e) {
      console.log('Audio blow effect error:', e);
    }
  }

  // Twinkle / Sparkle sound
  playSparkle() {
    try {
      this.initContext();
      const freqs = [523.25, 659.25, 783.99, 1046.50, 1318.51]; // C5, E5, G5, C6, E6
      freqs.forEach((freq, idx) => {
        const osc = this.audioCtx.createOscillator();
        const gain = this.audioCtx.createGain();

        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, this.audioCtx.currentTime + idx * 0.05);

        gain.gain.setValueAtTime(0, this.audioCtx.currentTime + idx * 0.05);
        gain.gain.linearRampToValueAtTime(0.15, this.audioCtx.currentTime + idx * 0.05 + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.001, this.audioCtx.currentTime + idx * 0.05 + 0.25);

        osc.connect(gain);
        gain.connect(this.audioCtx.destination);

        osc.start(this.audioCtx.currentTime + idx * 0.05);
        osc.stop(this.audioCtx.currentTime + idx * 0.05 + 0.25);
      });
    } catch (e) {
      console.log('Audio sparkle error:', e);
    }
  }

  // Fanfare / Celebration chime
  playCelebrationFanfare() {
    try {
      this.initContext();
      // Chords: G4, C5, E5, G5
      const notes = [
        { f: 392.00, t: 0, d: 0.2 },
        { f: 523.25, t: 0.2, d: 0.2 },
        { f: 659.25, t: 0.4, d: 0.2 },
        { f: 783.99, t: 0.6, d: 0.6 },
        { f: 1046.50, t: 0.8, d: 0.8 },
      ];

      notes.forEach(n => {
        const osc = this.audioCtx.createOscillator();
        const gain = this.audioCtx.createGain();

        osc.type = 'triangle';
        osc.frequency.setValueAtTime(n.f, this.audioCtx.currentTime + n.t);

        gain.gain.setValueAtTime(0, this.audioCtx.currentTime + n.t);
        gain.gain.linearRampToValueAtTime(0.2, this.audioCtx.currentTime + n.t + 0.03);
        gain.gain.exponentialRampToValueAtTime(0.001, this.audioCtx.currentTime + n.t + n.d);

        osc.connect(gain);
        gain.connect(this.audioCtx.destination);

        osc.start(this.audioCtx.currentTime + n.t);
        osc.stop(this.audioCtx.currentTime + n.t + n.d);
      });
    } catch (e) {
      console.log('Fanfare audio error:', e);
    }
  }

  // Play Happy Birthday tune in synth notes
  playHappyBirthdaySong(onNoteCallback = () => {}) {
    this.initContext();
    if (this.isPlayingMusic) {
      this.stopHappyBirthdaySong();
      return false;
    }

    this.isPlayingMusic = true;

    // Happy Birthday notes (frequency in Hz and duration in beats)
    const melody = [
      { note: 'G4', freq: 392.0, duration: 0.35, pause: 0.4 },
      { note: 'G4', freq: 392.0, duration: 0.35, pause: 0.4 },
      { note: 'A4', freq: 440.0, duration: 0.7, pause: 0.8 },
      { note: 'G4', freq: 392.0, duration: 0.7, pause: 0.8 },
      { note: 'C5', freq: 523.25, duration: 0.7, pause: 0.8 },
      { note: 'B4', freq: 493.88, duration: 1.2, pause: 1.4 },

      { note: 'G4', freq: 392.0, duration: 0.35, pause: 0.4 },
      { note: 'G4', freq: 392.0, duration: 0.35, pause: 0.4 },
      { note: 'A4', freq: 440.0, duration: 0.7, pause: 0.8 },
      { note: 'G4', freq: 392.0, duration: 0.7, pause: 0.8 },
      { note: 'D5', freq: 587.33, duration: 0.7, pause: 0.8 },
      { note: 'C5', freq: 523.25, duration: 1.2, pause: 1.4 },

      { note: 'G4', freq: 392.0, duration: 0.35, pause: 0.4 },
      { note: 'G4', freq: 392.0, duration: 0.35, pause: 0.4 },
      { note: 'G5', freq: 783.99, duration: 0.7, pause: 0.8 },
      { note: 'E5', freq: 659.25, duration: 0.7, pause: 0.8 },
      { note: 'C5', freq: 523.25, duration: 0.7, pause: 0.8 },
      { note: 'B4', freq: 493.88, duration: 0.7, pause: 0.8 },
      { note: 'A4', freq: 440.0, duration: 1.0, pause: 1.2 },

      { note: 'F5', freq: 698.46, duration: 0.35, pause: 0.4 },
      { note: 'F5', freq: 698.46, duration: 0.35, pause: 0.4 },
      { note: 'E5', freq: 659.25, duration: 0.7, pause: 0.8 },
      { note: 'C5', freq: 523.25, duration: 0.7, pause: 0.8 },
      { note: 'D5', freq: 587.33, duration: 0.7, pause: 0.8 },
      { note: 'C5', freq: 523.25, duration: 1.4, pause: 1.6 },
    ];

    let currentTimeOffset = 0;

    melody.forEach((item, index) => {
      const startTime = this.audioCtx.currentTime + currentTimeOffset;
      const osc = this.audioCtx.createOscillator();
      const gain = this.audioCtx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(item.freq, startTime);

      gain.gain.setValueAtTime(0, startTime);
      gain.gain.linearRampToValueAtTime(0.18, startTime + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.001, startTime + item.duration);

      osc.connect(gain);
      gain.connect(this.audioCtx.destination);

      osc.start(startTime);
      osc.stop(startTime + item.duration);

      setTimeout(() => {
        if (this.isPlayingMusic) {
          onNoteCallback(item.note, index);
        }
      }, currentTimeOffset * 1000);

      currentTimeOffset += item.pause * 0.65; // Tempo control
    });

    this.musicTimer = setTimeout(() => {
      this.isPlayingMusic = false;
      onNoteCallback(null, -1);
    }, currentTimeOffset * 1000);

    return true;
  }

  stopHappyBirthdaySong() {
    this.isPlayingMusic = false;
    if (this.musicTimer) {
      clearTimeout(this.musicTimer);
    }
  }
}

export const soundEngine = new CuteSoundEngine();
