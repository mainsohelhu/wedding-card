/**
 * Three.js Luminous Golden Dust & Gentle Floating Rose/Marigold Petals
 * Tuned for an ethereal, light-filled atmosphere with delicate floating petals.
 */
(function (window) {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* =========================================================
     1. THREE.JS DUAL-LAYER LUMINOUS GOLDEN DUST
     ========================================================= */
  class GoldenParticlesField {
    constructor(canvasId) {
      this.canvas = document.getElementById(canvasId);
      this.burstEnergy = 0;
      this.mouseX = 0;
      this.mouseY = 0;
      this.clock = 0;

      if (!this.canvas || typeof window.THREE === 'undefined' || prefersReducedMotion) {
        return;
      }

      this.initThree();
      this.bindEvents();
      this.animate();
    }

    createSoftGlowTexture(innerAlpha = 1, midStop = 0.28) {
      const size = 64;
      const c = document.createElement('canvas');
      c.width = size;
      c.height = size;
      const ctx = c.getContext('2d');
      const grad = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
      grad.addColorStop(0, `rgba(255, 250, 232, ${innerAlpha})`);
      grad.addColorStop(midStop, 'rgba(243, 219, 162, 0.72)');
      grad.addColorStop(0.68, 'rgba(214, 168, 92, 0.22)');
      grad.addColorStop(1, 'rgba(184, 138, 68, 0)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, size, size);
      return new window.THREE.CanvasTexture(c);
    }

    createDustLayer(count, size, opacity, speedScale, zSpread) {
      const THREE = window.THREE;
      const positions = new Float32Array(count * 3);
      const colors = new Float32Array(count * 3);
      const meta = [];

      const palette = [
        new THREE.Color(0xfff5d6),
        new THREE.Color(0xf3dfa2),
        new THREE.Color(0xe5c17b),
        new THREE.Color(0xd19c4c)
      ];

      for (let i = 0; i < count; i++) {
        positions[i * 3] = (Math.random() - 0.5) * 15;
        positions[i * 3 + 1] = (Math.random() - 0.5) * 11;
        positions[i * 3 + 2] = (Math.random() - 0.5) * zSpread;

        const c = palette[i % palette.length];
        colors[i * 3] = c.r;
        colors[i * 3 + 1] = c.g;
        colors[i * 3 + 2] = c.b;

        meta.push({
          vx: (Math.random() - 0.5) * 0.0016 * speedScale,
          vy: (0.0012 + Math.random() * 0.0028) * speedScale,
          vz: (Math.random() - 0.5) * 0.0012 * speedScale,
          phase: Math.random() * Math.PI * 2,
          swayAmp: 0.0015 + Math.random() * 0.002
        });
      }

      const geometry = new THREE.BufferGeometry();
      geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
      geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

      const material = new THREE.PointsMaterial({
        size,
        map: this.createSoftGlowTexture(1, 0.25),
        transparent: true,
        opacity,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        vertexColors: true
      });

      const points = new THREE.Points(geometry, material);
      return { geometry, material, points, meta, count };
    }

    initThree() {
      const THREE = window.THREE;
      this.scene = new THREE.Scene();
      this.camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 100);
      this.camera.position.z = 5.4;

      this.renderer = new THREE.WebGLRenderer({
        canvas: this.canvas,
        alpha: true,
        antialias: true,
        powerPreference: 'high-performance'
      });
      this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      this.renderer.setSize(window.innerWidth, window.innerHeight);

      const isMobile = window.innerWidth < 768;
      // Fine shimmering golden dust
      this.microDust = this.createDustLayer(
        isMobile ? 160 : 320,
        isMobile ? 0.11 : 0.095,
        0.88,
        1.0,
        6
      );
      // Soft luminous golden bokeh orbs
      this.bokehOrbs = this.createDustLayer(
        isMobile ? 22 : 48,
        isMobile ? 0.34 : 0.38,
        0.34,
        0.65,
        4.5
      );

      this.scene.add(this.microDust.points);
      this.scene.add(this.bokehOrbs.points);
    }

    bindEvents() {
      window.addEventListener('resize', () => {
        if (!this.renderer || !this.camera) return;
        this.camera.aspect = window.innerWidth / window.innerHeight;
        this.camera.updateProjectionMatrix();
        this.renderer.setSize(window.innerWidth, window.innerHeight);
      });

      window.addEventListener('pointermove', (e) => {
        this.mouseX = (e.clientX / window.innerWidth - 0.5) * 0.35;
        this.mouseY = (e.clientY / window.innerHeight - 0.5) * 0.35;
      }, { passive: true });
    }

    triggerBurst() {
      this.burstEnergy = 0.85;
    }

    setPalette(edition) {
      if (!this.microDust || !this.bokehOrbs || typeof window.THREE === 'undefined') return;
      const THREE = window.THREE;
      let palette;
      const isChristian = edition === 'christian';
      if (edition === 'muslim') {
        palette = [
          new THREE.Color(0xffffff),
          new THREE.Color(0xe2e8f0),
          new THREE.Color(0xcbd5e1),
          new THREE.Color(0xa7f3d0)
        ];
      } else if (isChristian) {
        palette = [
          new THREE.Color(0xd4af37),
          new THREE.Color(0xc99e46),
          new THREE.Color(0xb88a44),
          new THREE.Color(0x9b7022)
        ];
      } else {
        palette = [
          new THREE.Color(0xfff5d6),
          new THREE.Color(0xf3dfa2),
          new THREE.Color(0xe5c17b),
          new THREE.Color(0xd19c4c)
        ];
      }

      [this.microDust, this.bokehOrbs].forEach((layer) => {
        layer.material.blending = isChristian ? THREE.NormalBlending : THREE.AdditiveBlending;
        layer.material.needsUpdate = true;
        const attr = layer.geometry.attributes.color;
        const arr = attr.array;
        for (let i = 0; i < layer.count; i++) {
          const c = palette[i % palette.length];
          arr[i * 3] = c.r;
          arr[i * 3 + 1] = c.g;
          arr[i * 3 + 2] = c.b;
        }
        attr.needsUpdate = true;
      });
    }

    updateLayer(layer, mult) {
      const posAttr = layer.geometry.attributes.position;
      const arr = posAttr.array;

      for (let i = 0; i < layer.count; i++) {
        const ix = i * 3;
        const m = layer.meta[i];
        const sway = Math.sin(this.clock * 0.8 + m.phase) * m.swayAmp;

        arr[ix] += (m.vx + sway) * mult;
        arr[ix + 1] += m.vy * mult;
        arr[ix + 2] += m.vz * mult;

        if (arr[ix + 1] > 5.8) arr[ix + 1] = -5.8;
        if (arr[ix] > 7.6) arr[ix] = -7.6;
        if (arr[ix] < -7.6) arr[ix] = 7.6;
      }

      posAttr.needsUpdate = true;
    }

    animate() {
      requestAnimationFrame(() => this.animate());
      if (!this.microDust || !this.bokehOrbs) return;

      this.clock += 0.016;
      if (this.burstEnergy > 0.01) {
        this.burstEnergy *= 0.965;
      } else {
        this.burstEnergy = 0;
      }

      const mult = 1 + this.burstEnergy * 4.2;
      this.updateLayer(this.microDust, mult);
      this.updateLayer(this.bokehOrbs, 1 + this.burstEnergy * 2.2);

      // Gentle twinkle on bokeh light
      this.bokehOrbs.material.opacity = 0.28 + Math.sin(this.clock * 1.1) * 0.08;

      this.microDust.points.rotation.y += (this.mouseX * 0.22 - this.microDust.points.rotation.y) * 0.025;
      this.microDust.points.rotation.x += (-this.mouseY * 0.16 - this.microDust.points.rotation.x) * 0.025;
      this.bokehOrbs.points.rotation.y = this.microDust.points.rotation.y * 0.6;

      this.renderer.render(this.scene, this.camera);
    }
  }

  /* =========================================================
     2. DELICATE LIGHT FLOATING PETALS (NON-AGGRESSIVE)
     ========================================================= */
  class PetalEffects {
    constructor(layerId) {
      this.layer = document.getElementById(layerId);
      this.ambientTimer = null;
      this.edition = 'hindu';
      this.types = ['rose', 'gold-leaf', 'marigold', 'gold-leaf'];

      if (!this.layer || prefersReducedMotion) return;
      this.bindTriggers();
    }

    setEdition(edition) {
      this.edition = edition === 'muslim' || edition === 'christian' ? edition : 'hindu';
      if (this.edition === 'muslim') {
        this.types = ['jasmine', 'silver-leaf', 'emerald-petal', 'silver-leaf'];
      } else if (this.edition === 'christian') {
        this.types = ['jasmine', 'gold-leaf', 'jasmine', 'gold-leaf'];
      } else {
        this.types = ['rose', 'gold-leaf', 'marigold', 'gold-leaf'];
      }
    }

    startAmbient(intervalMs = 2400) {
      if (!this.layer || prefersReducedMotion) return;
      if (this.ambientTimer) clearInterval(this.ambientTimer);
      this.ambientTimer = setInterval(() => {
        if (document.hidden) return;
        if (this.layer.childElementCount >= 10) return;
        this.spawnFallingPetal();
      }, intervalMs);
    }

    spawnFallingPetal(customLeftPercent = null) {
      if (!this.layer) return;
      const petal = document.createElement('span');
      const type = this.types[Math.floor(Math.random() * this.types.length)];
      petal.className = `floating-petal ${type}`;

      const left = customLeftPercent !== null ? customLeftPercent : Math.random() * 100;
      const duration = 13 + Math.random() * 6; // Slow, graceful drift
      const size = 8 + Math.random() * 6; // Delicate petals
      const drift = (Math.random() - 0.5) * 90;
      const spin = (Math.random() > 0.5 ? 1 : -1) * (160 + Math.random() * 180);

      petal.style.left = `${left}%`;
      petal.style.width = `${size}px`;
      petal.style.height = `${size * 1.3}px`;
      petal.style.animationDuration = `${duration}s`;
      petal.style.setProperty('--drift-x', `${drift}px`);
      petal.style.setProperty('--spin-deg', `${spin}deg`);

      this.layer.appendChild(petal);
      window.setTimeout(() => {
        petal.remove();
      }, duration * 1000 + 250);
    }

    showerAt(clientX, clientY, count = 12) {
      if (prefersReducedMotion) return;
      const colors = [
        'radial-gradient(circle at 30% 30%, rgba(235, 112, 134, 0.85), rgba(168, 36, 62, 0.85))',
        'radial-gradient(circle at 30% 30%, rgba(255, 224, 130, 0.85), rgba(224, 145, 25, 0.82))',
        'radial-gradient(circle at 30% 30%, rgba(255, 246, 214, 0.9), rgba(201, 152, 70, 0.85))'
      ];

      for (let i = 0; i < count; i++) {
        const el = document.createElement('span');
        el.className = 'burst-petal';
        el.style.left = `${clientX}px`;
        el.style.top = `${clientY}px`;
        el.style.background = colors[i % colors.length];
        el.style.opacity = '0.78';
        document.body.appendChild(el);

        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.35;
        const dist = 42 + Math.random() * 88;
        const dx = Math.cos(angle) * dist;
        const dy = Math.sin(angle) * dist - 18;
        const rot = (Math.random() - 0.5) * 260;

        if (typeof window.gsap !== 'undefined') {
          window.gsap.to(el, {
            x: dx,
            y: dy + 85,
            rotation: rot,
            opacity: 0,
            scale: 0.55 + Math.random() * 0.4,
            duration: 1.7 + Math.random() * 0.7,
            ease: 'power1.out',
            onComplete: () => el.remove()
          });
        } else {
          el.remove();
        }
      }
    }

    openingCascade() {
      if (prefersReducedMotion) return;
      for (let i = 0; i < 8; i++) {
        window.setTimeout(() => {
          this.spawnFallingPetal(12 + Math.random() * 76);
        }, i * 260);
      }
    }

    bindTriggers() {
      document.addEventListener('click', (e) => {
        const trigger = e.target.closest('.petal-trigger');
        if (!trigger) return;
        const rect = trigger.getBoundingClientRect();
        const cx = e.clientX || rect.left + rect.width / 2;
        const cy = e.clientY || rect.top + rect.height / 2;
        this.showerAt(cx, cy, 12);
      });
    }
  }

  window.RoyalParticles = new GoldenParticlesField('goldenParticlesCanvas');
  window.RoyalPetals = new PetalEffects('petalsLayer');
})(window);
