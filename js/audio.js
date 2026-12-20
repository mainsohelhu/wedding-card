/**
 * Royal Indian Instrumental Music Engine (Web Audio API)
 * Synthesizes a serene Raag Yaman inspired tanpura drone & delicate santoor/sitar plucks.
 * Strictly begins only after explicit user interaction.
 */
(function (window) {
  'use strict';

  const RAAG_YAMAN_FREQS = [
    261.63, // Sa (C4)
    293.66, // Re (D4)
    329.63, // Ga (E4)
    369.99, // Ma# / Tivra Ma (F#4)
    392.00, // Pa (G4)
    440.00, // Dha (A4)
    493.88, // Ni (B4)
    523.25  // Sa' (C5)
  ];

  const MELODY_PATTERN = [0, 2, 4, 3, 4, 6, 7, 6, 4, 2, 1, 0];

  class RoyalMusicEngine {
    constructor() {
      this.ctx = null;
      this.masterGain = null;
      this.droneOscs = [];
      this.melodyTimer = null;
      this.stepIndex = 0;
      this.isPlaying = false;
      this.isMuted = false;

      this.widgetEl = document.getElementById('musicWidget');
      this.toggleBtn = document.getElementById('musicToggleBtn');
      this.muteBtn = document.getElementById('muteToggleBtn');
      this.statusText = document.getElementById('musicStatusText');

      this.bindEvents();
    }

    bindEvents() {
      if (this.toggleBtn) {
        this.toggleBtn.addEventListener('click', () => this.togglePlay());
      }
      if (this.muteBtn) {
        this.muteBtn.addEventListener('click', () => this.toggleMute());
      }
    }

    initAudioContext() {
      if (this.ctx) return;
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;

      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.setValueAtTime(0.0001, this.ctx.currentTime);

      // Gentle low-pass filter for warm acoustic resonance
      this.warmFilter = this.ctx.createBiquadFilter();
      this.warmFilter.type = 'lowpass';
      this.warmFilter.frequency.setValueAtTime(1950, this.ctx.currentTime);
      this.warmFilter.Q.setValueAtTime(0.7, this.ctx.currentTime);

      this.warmFilter.connect(this.masterGain);
      this.masterGain.connect(this.ctx.destination);
    }

    startDrone() {
      if (!this.ctx || this.droneOscs.length > 0) return;

      // Pa (G3), Sa (C4), Sa (C3) tanpura-inspired warm drone
      const droneConfig = [
        { freq: 130.81, type: 'sine', gain: 0.085 },
        { freq: 196.00, type: 'triangle', gain: 0.032 },
        { freq: 261.63, type: 'sine', gain: 0.042 },
        { freq: 262.10, type: 'sine', gain: 0.025 } // subtle chorus detune
      ];

      droneConfig.forEach((cfg) => {
        const osc = this.ctx.createOscillator();
        const g = this.ctx.createGain();
        osc.type = cfg.type;
        osc.frequency.setValueAtTime(cfg.freq, this.ctx.currentTime);
        g.gain.setValueAtTime(cfg.gain, this.ctx.currentTime);
        osc.connect(g);
        g.connect(this.warmFilter);
        osc.start();
        this.droneOscs.push({ osc, gain: g });
      });
    }

    pluckSantoor(freq) {
      if (!this.ctx || !this.isPlaying) return;
      const now = this.ctx.currentTime;

      const osc1 = this.ctx.createOscillator();
      const osc2 = this.ctx.createOscillator();
      const noteGain = this.ctx.createGain();

      osc1.type = 'triangle';
      osc1.frequency.setValueAtTime(freq, now);

      osc2.type = 'sine';
      osc2.frequency.setValueAtTime(freq * 2, now); // octave shimmer

      noteGain.gain.setValueAtTime(0.0001, now);
      noteGain.gain.exponentialRampToValueAtTime(0.085, now + 0.04);
      noteGain.gain.exponentialRampToValueAtTime(0.0008, now + 2.4);

      const harmonicGain = this.ctx.createGain();
      harmonicGain.gain.setValueAtTime(0.25, now);

      osc1.connect(noteGain);
      osc2.connect(harmonicGain);
      harmonicGain.connect(noteGain);
      noteGain.connect(this.warmFilter);

      osc1.start(now);
      osc2.start(now);
      osc1.stop(now + 2.5);
      osc2.stop(now + 2.5);
    }

    scheduleMelody() {
      if (this.melodyTimer) clearInterval(this.melodyTimer);
      this.melodyTimer = setInterval(() => {
        if (!this.isPlaying || this.isMuted) return;
        const noteIdx = MELODY_PATTERN[this.stepIndex % MELODY_PATTERN.length];
        this.pluckSantoor(RAAG_YAMAN_FREQS[noteIdx]);
        this.stepIndex += 1;
      }, 1350);
    }

    async start() {
      this.initAudioContext();
      if (!this.ctx) return;

      if (this.ctx.state === 'suspended') {
        await this.ctx.resume();
      }

      this.startDrone();
      this.isPlaying = true;
      this.scheduleMelody();

      const targetVol = this.isMuted ? 0.0001 : 0.42;
      this.masterGain.gain.cancelScheduledValues(this.ctx.currentTime);
      this.masterGain.gain.exponentialRampToValueAtTime(targetVol, this.ctx.currentTime + 1.4);

      this.pluckSantoor(RAAG_YAMAN_FREQS[0]);
      this.updateUI();
    }

    pause() {
      if (!this.ctx || !this.masterGain) return;
      this.isPlaying = false;
      this.masterGain.gain.cancelScheduledValues(this.ctx.currentTime);
      this.masterGain.gain.exponentialRampToValueAtTime(0.0001, this.ctx.currentTime + 0.45);
      this.updateUI();
    }

    togglePlay() {
      if (this.isPlaying) {
        this.pause();
      } else {
        this.start();
      }
    }

    toggleMute() {
      this.isMuted = !this.isMuted;
      if (this.ctx && this.masterGain && this.isPlaying) {
        const target = this.isMuted ? 0.0001 : 0.42;
        this.masterGain.gain.cancelScheduledValues(this.ctx.currentTime);
        this.masterGain.gain.exponentialRampToValueAtTime(target, this.ctx.currentTime + 0.25);
      }
      this.updateUI();
    }

    updateUI() {
      if (!this.widgetEl) return;
      this.widgetEl.classList.toggle('is-playing', this.isPlaying && !this.isMuted);
      this.widgetEl.classList.toggle('is-muted', this.isMuted);

      if (this.toggleBtn) {
        this.toggleBtn.setAttribute('aria-pressed', String(this.isPlaying));
      }
      if (this.muteBtn) {
        this.muteBtn.setAttribute('aria-pressed', String(this.isMuted));
      }
      if (this.statusText) {
        if (!this.isPlaying) {
          this.statusText.textContent = 'Raag Yaman • Paused';
        } else if (this.isMuted) {
          this.statusText.textContent = 'Raag Yaman • Muted';
        } else {
          this.statusText.textContent = 'Raag Yaman • Playing';
        }
      }
    }
  }

  window.RoyalMusic = new RoyalMusicEngine();
})(window);
