import { useEffect, useRef } from 'react';
import { DesignConfig } from '../types';

interface ParticleCanvasProps {
  config: DesignConfig;
  activeSection: number;
  scrollProgress: number; // 0 to 1 value across the whole page or active section
}

interface Particle3D {
  x: number;
  y: number;
  z: number;
  baseX: number;
  baseY: number;
  baseZ: number;
  size: number;
  color: string;
  phase: number;
  speed: number;
  waveAmplitude: number;
}

export default function ParticleCanvas({ config, activeSection, scrollProgress }: ParticleCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const mouseRef = useRef({ x: 0, y: 0, targetX: 0, targetY: 0 });
  const internalStateRef = useRef({
    morphProgress: 0,
    targetMorph: 0,
    activeSectionPrev: 0,
    time: 0,
  });

  // Track active section updates
  useEffect(() => {
    internalStateRef.current.targetMorph = activeSection;
  }, [activeSection]);

  // Handle mouse movements for interactive parallax tilts
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const { innerWidth, innerHeight } = window;
      mouseRef.current.targetX = (e.clientX - innerWidth / 2) / (innerWidth / 2);
      mouseRef.current.targetY = (e.clientY - innerHeight / 2) / (innerHeight / 2);
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let particles: Particle3D[] = [];

    // Helper functions for preset-based color retrieval
    const getPresetColors = (preset: string, ratio: number) => {
      // ratio: 0 to 1 along the particle ribbon length
      switch (preset) {
        case 'sunset-fire': {
          // Orange to Red and gold
          const h = 5 + ratio * 45; // 5 to 50 (Red to yellow-orange)
          return `hsla(${h}, 95%, 55%, ${0.35 + (1 - ratio) * 0.4})`;
        }
        case 'emerald-wave': {
          // Teals to Emerald and lime
          const h = 130 + ratio * 80; // 130 to 210
          return `hsla(${h}, 90%, 50%, ${0.35 + ratio * 0.4})`;
        }
        case 'cosmic-sapphire': {
          // Indigo, Blue and Magenta
          const h = 210 + ratio * 70; // 210 to 280
          return `hsla(${h}, 95%, 50%, ${0.35 + ratio * 0.4})`;
        }
        case 'neon-rainbow':
        default: {
          // Rainbow - pink, orange, green, blue
          const h = (ratio * 360 + internalStateRef.current.time * 20) % 360;
          return `hsla(${h}, 100%, 60%, ${0.4 + ratio * 0.4})`;
        }
      }
    };

    // Initialize particles in 3D paths
    const initParticles = () => {
      const count = config.particleCount;
      const list: Particle3D[] = [];

      for (let i = 0; i < count; i++) {
        const ratio = i / count;
        // Parametric spiral spline
        const phase = ratio * Math.PI * 8; // Multiple loops
        const waveAmt = 15 + Math.random() * 30;

        list.push({
          x: 0,
          y: 0,
          z: 0,
          baseX: (ratio - 0.5) * 1200, // Spread along horizontal/vertical spine
          baseY: 0,
          baseZ: 0,
          size: 1.5 + Math.random() * 2.5,
          color: '',
          phase,
          speed: 0.05 + Math.random() * 0.1,
          waveAmplitude: waveAmt,
        });
      }
      particles = list;
    };

    // Resize canvas
    const handleResize = () => {
      const dpr = window.devicePixelRatio || 1;
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      ctx.scale(dpr, dpr);
    };

    window.addEventListener('resize', handleResize);
    handleResize();
    initParticles();

    // Main render loop
    const render = () => {
      internalStateRef.current.time += 0.005 * config.flowSpeed;

      // Smooth mouse coordinate tracking
      mouseRef.current.x += (mouseRef.current.targetX - mouseRef.current.x) * 0.06;
      mouseRef.current.y += (mouseRef.current.targetY - mouseRef.current.y) * 0.06;

      // Smooth section morphing transition: slowed down to 0.012 for a super gradual, pristine transition
      const state = internalStateRef.current;
      state.morphProgress += (state.targetMorph - state.morphProgress) * 0.012;

      const { width, height } = canvas.getBoundingClientRect();
      const midX = width / 2;
      const midY = height / 2;

      // Clear the canvas cleanly on each frame to eliminate 8-bit color-rounding trail grain
      ctx.fillStyle = '#0a0a0c';
      ctx.fillRect(0, 0, width, height);

      // Render a smooth, high-fidelity ambient glow/backlight aura from the central object
      let glowColor = 'rgba(168, 85, 247, 0.04)'; // Premium soft purple
      if (config.preset === 'sunset-fire') {
        glowColor = 'rgba(239, 68, 68, 0.04)';
      } else if (config.preset === 'emerald-wave') {
        glowColor = 'rgba(16, 185, 129, 0.04)';
      } else if (config.preset === 'cosmic-sapphire') {
        glowColor = 'rgba(59, 130, 246, 0.04)';
      }

      const glowGrad = ctx.createRadialGradient(midX, midY, 15, midX, midY, Math.min(width, height) * 0.55);
      glowGrad.addColorStop(0, glowColor);
      glowGrad.addColorStop(0.35, glowColor.replace('0.04', '0.015'));
      glowGrad.addColorStop(1, 'rgba(10, 10, 12, 0)');
      ctx.fillStyle = glowGrad;
      ctx.fillRect(0, 0, width, height);

      // 3D camera adjustments based on scrolling progress and mouse offsets
      // Let's rotate the virtual space based on morphProgress, time and mouse position
      const mouseAngleY = mouseRef.current.x * 0.4;
      const mouseAngleX = mouseRef.current.y * 0.4;

      // Base rotation angles
      const rotY = internalStateRef.current.time * 0.15 + mouseAngleY + scrollProgress * 0.5;
      const rotX = 0.2 + mouseAngleX + Math.sin(internalStateRef.current.time * 0.1) * 0.15;

      const cosY = Math.cos(rotY);
      const sinY = Math.sin(rotY);
      const cosX = Math.cos(rotX);
      const sinX = Math.sin(rotX);

      const perspective = 700;

      // Handle custom section morph layouts
      // We will adjust radius, wave patterns, and coordinates dynamically depending on morphProgress (0 = Hero, 1 = Services, 2 = Projects, 3 = Local TX, 4 = Contact)
      const morph = state.morphProgress;

      particles.forEach((p, idx) => {
        const ratio = idx / particles.length;
        const colorRatio = (ratio + state.time * 0.1) % 1;
        p.color = getPresetColors(config.preset, colorRatio);

        // Calculate custom 3D mathematical formula based on the current morph state
        // Phase moves with time
        const dynamicPhase = p.phase + state.time * config.rotationSpeed * 3;

        // Visual Layout formulas for each slide
        // Slide 0: Ribbon waves flowing from top-right to bottom-left (majestic double helix ribbon)
        const x0 = Math.cos(dynamicPhase) * config.helixRadius * (0.8 + ratio * 0.5);
        const y0 = (ratio - 0.5) * height * 1.2;
        const z0 = Math.sin(dynamicPhase) * config.helixRadius * (0.8 + ratio * 0.5);

        // Slide 1: Horizontal dense sweeping grid patterns matching neon layouts (aligned horizontally)
        const x1 = (ratio - 0.5) * width * 1.1;
        const y1 = Math.sin(dynamicPhase + ratio * Math.PI * 4) * p.waveAmplitude * 1.5;
        const z1 = Math.cos(dynamicPhase) * 60;

        // Slide 2: Complex spatial twisted torus/swirling ring that interacts tightly (projects showpiece)
        const outerR = config.helixRadius * 1.2;
        const innerR = 40 + Math.sin(state.time * 2 + p.phase) * 20;
        const x2 = Math.cos(ratio * Math.PI * 2) * (outerR + innerR * Math.cos(dynamicPhase));
        const y2 = Math.sin(ratio * Math.PI * 2) * (outerR + innerR * Math.cos(dynamicPhase));
        const z2 = innerR * Math.sin(dynamicPhase);

        // Slide 3: Radial glowing dome / orbital grid centered over Frisco mapping nodes
        const radius = config.helixRadius * 0.9;
        const lat = ratio * Math.PI - Math.PI / 2; // -Pi/2 to Pi/2
        const lon = (idx % 25) / 25 * Math.PI * 2 + state.time * 0.8;
        const x3 = radius * Math.cos(lat) * Math.cos(lon) * 1.2;
        const y3 = radius * Math.sin(lat) * 0.6; // Flattened globe dome
        const z3 = radius * Math.cos(lat) * Math.sin(lon) * 1.2;

        // Slide 4: Aligned subtle borders around user contact container (Clean architectural framing)
        // Two parallel twisting columns on left and right borders of our card container
        const borderSide = idx % 2 === 0 ? -1 : 1;
        const x4 = borderSide * (width * 0.38 + Math.cos(dynamicPhase) * 25);
        const y4 = (ratio - 0.5) * height * 0.82;
        const z4 = Math.sin(dynamicPhase) * 40;

        // Linearly interpolate between coordinates based on morph status
        let tx = 0, ty = 0, tz = 0;

        // Progressive interpolation
        if (morph <= 1) {
          // Slide 0 to 1
          const t = morph;
          tx = x0 + (x1 - x0) * t;
          ty = y0 + (y1 - y0) * t;
          tz = z0 + (z1 - z0) * t;
        } else if (morph <= 2) {
          // Slide 1 to 2
          const t = morph - 1;
          tx = x1 + (x2 - x1) * t;
          ty = y1 + (y2 - y1) * t;
          tz = z1 + (z2 - z1) * t;
        } else if (morph <= 3) {
          // Slide 2 to 3
          const t = morph - 2;
          tx = x2 + (x3 - x2) * t;
          ty = y2 + (y3 - y2) * t;
          tz = z2 + (z3 - z2) * t;
        } else {
          // Slide 3 to 4
          const t = Math.min(1, morph - 3);
          tx = x3 + (x4 - x3) * t;
          ty = y3 + (y4 - y3) * t;
          tz = z3 + (z4 - z3) * t;
        }

        // Apply dynamic wave math and noise modifiers
        const noiseX = Math.sin(state.time * 4 + ratio * 15) * config.noiseIntensity * 8;
        const noiseY = Math.cos(state.time * 3 + ratio * 12) * config.noiseIntensity * 8;
        tx += noiseX;
        ty += noiseY;

        // 3D rotation projection math
        // Rotate Y
        let rx1 = tx * cosY - tz * sinY;
        let rz1 = tx * sinY + tz * cosY;

        // Rotate X
        let ry1 = ty * cosX - rz1 * sinX;
        let rz2 = ty * sinX + rz1 * cosX;

        // Scale coordinates for 3D depth perspective
        const scaleVal = perspective / (perspective + rz2 * config.depthScale);

        // Projected 2D position
        const posX = rx1 * scaleVal + midX;
        const posY = ry1 * scaleVal + midY;
        const renderSize = p.size * scaleVal * (1.1 - rz2 / 500);

        // Rendering particle if within screen boundaries with safety clip
        if (posX > 0 && posX < width && posY > 0 && posY < height && scaleVal > 0) {
          // Double-layer rendering for perfectly anti-aliased, silky-smooth particle glows
          if (config.glowingEnabled) {
            ctx.beginPath();
            ctx.arc(posX, posY, Math.max(1, renderSize * 3.5), 0, Math.PI * 2);
            // Replace the alpha with a soft translucent glow layer
            const softAlpha = Math.min(0.15, 0.05 * scaleVal);
            const haloColor = p.color.replace(/[^,\s\)]*(?=\s*\))/, String(softAlpha));
            ctx.fillStyle = haloColor;
            ctx.fill();
          }

          // Central high-brightness core core
          ctx.beginPath();
          ctx.arc(posX, posY, Math.max(0.1, renderSize), 0, Math.PI * 2);
          ctx.fillStyle = p.color;
          ctx.fill();
        }
      });

      // Clear shadows for downstream rendering
      ctx.shadowBlur = 0;

      // Draw subtle futuristic grid lines floating behind, fading based on section scroll
      // Lines removed to keep the background clean and clutter-free as requested

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
    };
  }, [config, scrollProgress]);

  return (
    <div className="fixed inset-0 overflow-hidden bg-[#0a0a0c] pointer-events-none select-none z-0">
      <canvas ref={canvasRef} className="block w-full h-full" />
      {/* Absolute high-contrast radial overlay vignettes */}
      <div className="absolute inset-0 pointer-events-none bg-radial-vignette opacity-80" />
      <div className="absolute inset-x-0 bottom-0 h-40 pointer-events-none bg-gradient-to-t from-[#0a0a0c] to-transparent" />
      <div className="absolute inset-x-0 top-0 h-40 pointer-events-none bg-gradient-to-b from-[#0a0a0c] to-transparent" />
    </div>
  );
}
