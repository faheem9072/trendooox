import React, { useEffect, useRef } from 'react';

interface PrototypeFanCanvasProps {
  heroElementId?: string;
  customLogoUrl?: string | null;
}

export const PrototypeFanCanvas: React.FC<PrototypeFanCanvasProps> = ({
  heroElementId = 'hero',
  customLogoUrl,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const customImgRef = useRef<HTMLImageElement | null>(null);
  const emblemImgRef = useRef<HTMLImageElement | null>(null);
  const emblemHoloRef = useRef<HTMLImageElement | null>(null);

  // Preload official logo assets
  useEffect(() => {
    const emb = new Image();
    emb.src = '/logos/emblem.png';
    emb.onload = () => {
      emblemImgRef.current = emb;
    };

    const holoEmb = new Image();
    holoEmb.src = '/logos/emblem_holo.png';
    holoEmb.onload = () => {
      emblemHoloRef.current = holoEmb;
    };
  }, []);

  // Load custom logo image if provided & listen for admin uploads
  useEffect(() => {
    const updateLogo = () => {
      if (customLogoUrl) {
        const img = new Image();
        img.crossOrigin = 'anonymous';
        img.src = customLogoUrl;
        img.onload = () => {
          customImgRef.current = img;
        };
        img.onerror = () => {
          customImgRef.current = null;
        };
      } else {
        // Check localStorage for saved custom hologram logo
        const savedLogo = localStorage.getItem('trendooox_custom_hologram_logo');
        if (savedLogo) {
          const img = new Image();
          img.src = savedLogo;
          img.onload = () => {
            customImgRef.current = img;
          };
        } else {
          customImgRef.current = null;
        }
      }
    };

    updateLogo();

    const handleCustomEvent = () => updateLogo();
    window.addEventListener('trendooox_logo_updated', handleCustomEvent);
    window.addEventListener('storage', handleCustomEvent);

    return () => {
      window.removeEventListener('trendooox_logo_updated', handleCustomEvent);
      window.removeEventListener('storage', handleCustomEvent);
    };
  }, [customLogoUrl]);

  useEffect(() => {
    const cv = canvasRef.current;
    if (!cv) return;
    const c = cv.getContext('2d');
    if (!c) return;

    let W = window.innerWidth;
    let H = window.innerHeight;

    const rs = () => {
      const d = Math.min(window.devicePixelRatio || 1, 2);
      W = window.innerWidth;
      H = window.innerHeight;
      cv.width = W * d;
      cv.height = H * d;
      c.setTransform(d, 0, 0, d, 0, 0);
    };

    window.addEventListener('resize', rs);
    rs();

    // 300x300 offscreen canvas for crisp hologram generation
    const ho = document.createElement('canvas');
    ho.width = ho.height = 300;
    const hx = ho.getContext('2d');
    if (!hx) return;

    const holo = (i: number, al: number, t: number) => {
      hx.save();
      hx.globalAlpha = al;
      hx.translate(150, 150);
      hx.textAlign = 'center';
      hx.textBaseline = 'middle';

      if (i === 0) {
        // Mode 0: Brand Logo (or custom uploaded logo)
        if (customImgRef.current && customImgRef.current.complete) {
          try {
            hx.shadowColor = '#6ad';
            hx.shadowBlur = 18;
            hx.drawImage(customImgRef.current, -90, -90, 180, 180);
          } catch {
            // Fallback to text
            renderBrandText(hx);
          }
        } else {
          renderBrandText(hx);
        }
      } else if (i === 1) {
        // Mode 1: Wireframe 3D Sphere with rotating ellipses
        hx.strokeStyle = '#5fe3ff';
        hx.shadowColor = '#5fe3ff';
        hx.shadowBlur = 10;
        hx.lineWidth = 2;
        for (let k = 0; k < 6; k++) {
          hx.beginPath();
          hx.ellipse(0, 0, Math.abs(Math.cos(t + (k * Math.PI) / 6)) * 95, 95, 0, 0, 7);
          hx.stroke();
        }
        ([
          [0, 95, 28],
          [-55, 70, 18],
          [55, 70, 18],
        ] as [number, number, number][]).forEach((a) => {
          hx.beginPath();
          hx.ellipse(0, a[0], a[1], a[2], 0, 0, 7);
          hx.stroke();
        });
      } else {
        // Mode 2: Floating Ad Text
        hx.fillStyle = '#ff9cf0';
        hx.shadowColor = '#f6c';
        hx.shadowBlur = 16;
        hx.font = '900 38px system-ui, -apple-system, sans-serif';
        hx.fillText('YOUR BRAND', 0, -16);
        hx.fillStyle = '#7ff0ff';
        hx.shadowColor = '#4cf';
        hx.font = '700 30px system-ui, -apple-system, sans-serif';
        hx.fillText('FLOATS HERE', 0, 26);
      }
      hx.restore();
    };

    const renderBrandText = (ctx: CanvasRenderingContext2D) => {
      // Draw official glowing concentric emblem
      const emb = emblemHoloRef.current || emblemImgRef.current;
      if (emb && emb.complete) {
        ctx.save();
        ctx.shadowColor = '#4cc9ff';
        ctx.shadowBlur = 18;
        ctx.drawImage(emb, -36, -72, 72, 72);
        ctx.restore();
      }

      const g = ctx.createLinearGradient(-120, 0, 120, 0);
      g.addColorStop(0, '#4cc9ff');
      g.addColorStop(1, '#d27bff');
      ctx.fillStyle = g;
      ctx.shadowColor = '#6ad';
      ctx.shadowBlur = 18;
      ctx.font = '900 36px system-ui, -apple-system, sans-serif';
      ctx.fillText('TRENDOOOX', 0, 18);

      ctx.font = '800 11px system-ui, -apple-system, sans-serif';
      ctx.fillStyle = '#7ff0ff';
      ctx.shadowColor = '#4cf';
      ctx.shadowBlur = 8;
      ctx.fillText('ENJOY THE TREND', 0, 38);

      ctx.font = '700 9px system-ui, -apple-system, sans-serif';
      ctx.fillStyle = '#a9b6d6';
      ctx.shadowBlur = 0;
      ctx.fillText('TRIQOOON DYNASTY', 0, 52);
    };

    const blades = (R: number, a: number) => {
      const w = R * 0.085;
      for (let g = 9; g >= 0; g--) {
        const al = g ? Math.pow(1 - g / 10, 2) * 0.16 : 1;
        for (let i = 0; i < 4; i++) {
          c.save();
          c.rotate(a - g * 0.085 + (i * Math.PI) / 2);
          if (g) {
            c.fillStyle = `rgba(110,190,255,${al})`;
            c.fillRect(R * 0.14, -w * 0.35, R * 0.86, w * 0.7);
          } else {
            c.fillStyle = '#10131f';
            c.fillRect(R * 0.14, -w / 2, R * 0.86, w);
            c.globalCompositeOperation = 'lighter';
            for (let k = 0; k < 22; k++) {
              c.fillStyle = `hsl(${200 + k * 6},100%,65%)`;
              c.beginPath();
              c.arc(R * (0.2 + k * 0.036), 0, w * 0.22, 0, 7);
              c.fill();
            }
          }
          c.restore();
        }
      }
    };

    const fan = (
      x: number,
      y: number,
      R: number,
      tl: number,
      e: number,
      t: number,
      h: number
    ) => {
      let g: CanvasGradient;

      // Bottom wall projection glow
      c.save();
      c.translate(x, y + R * 1.35);
      c.scale(1, 0.2);
      g = c.createRadialGradient(0, 0, 0, 0, 0, R * 1.1);
      g.addColorStop(0, 'rgba(90,150,255,.45)');
      g.addColorStop(1, 'rgba(90,150,255,0)');
      c.fillStyle = g;
      c.fillRect(-R * 1.2, -R * 1.2, R * 2.4, R * 2.4);
      c.restore();

      // Main fan assembly with tilt perspective
      c.save();
      c.translate(x, y);
      c.scale(Math.cos(tl), 1);

      const off = (k: number): [number, number] => [
        (k - 1.5) * R * 0.6 * e,
        -(k - 1.5) * R * 0.3 * e,
      ];

      // Layer 0: Back plate
      let o = off(0);
      c.save();
      c.translate(o[0], o[1]);
      g = c.createRadialGradient(-R * 0.08, -R * 0.08, R * 0.02, 0, 0, R * 0.36);
      g.addColorStop(0, '#8b93a8');
      g.addColorStop(1, '#232736');
      c.fillStyle = g;
      c.beginPath();
      c.arc(0, 0, R * 0.36, 0, 7);
      c.fill();
      c.fillStyle = '#0b0d16';
      for (let k = 0; k < 4; k++) {
        const a = (k * Math.PI) / 2 + 0.78;
        c.beginPath();
        c.arc(Math.cos(a) * R * 0.27, Math.sin(a) * R * 0.27, R * 0.025, 0, 7);
        c.fill();
      }
      c.restore();

      // Layer 1: LED blades
      o = off(1);
      c.save();
      c.translate(o[0], o[1]);
      blades(R, t * 16);
      c.restore();

      // Layer 2: Motor
      o = off(2);
      c.save();
      c.translate(o[0], o[1]);
      g = c.createRadialGradient(-R * 0.05, -R * 0.05, 0, 0, 0, R * 0.2);
      g.addColorStop(0, '#59627a');
      g.addColorStop(1, '#0d101b');
      c.fillStyle = g;
      c.beginPath();
      c.arc(0, 0, R * 0.2, 0, 7);
      c.fill();
      c.strokeStyle = '#4cc9ff';
      c.lineWidth = R * 0.012;
      c.beginPath();
      c.arc(0, 0, R * 0.17, 0, 7);
      c.stroke();

      // Official physical emblem on the motor hub center
      const centerEmb = emblemHoloRef.current || emblemImgRef.current;
      if (centerEmb && centerEmb.complete) {
        const embSize = R * 0.22;
        c.save();
        c.shadowColor = '#4cc9ff';
        c.shadowBlur = 8;
        c.drawImage(centerEmb, -embSize / 2, -embSize / 2, embSize, embSize);
        c.restore();
      }
      c.restore();

      // Layer 3: Hologram
      o = off(3);
      c.save();
      c.translate(o[0], o[1]);
      g = c.createRadialGradient(0, 0, 0, 0, 0, R);
      g.addColorStop(0, 'rgba(120,150,255,.22)');
      g.addColorStop(1, 'rgba(120,150,255,.03)');
      c.fillStyle = g;
      c.beginPath();
      c.arc(0, 0, R, 0, 7);
      c.fill();
      c.strokeStyle = 'rgba(170,210,255,.3)';
      c.lineWidth = 2;
      c.stroke();

      hx.clearRect(0, 0, 300, 300);
      const i0 = Math.min(2, Math.floor(h));
      const f = h - i0;
      holo(i0, 1 - f, t * 1.5);
      if (f > 0.001) holo(Math.min(2, i0 + 1), f, t * 1.5);

      c.beginPath();
      c.arc(0, 0, R * 0.94, 0, 7);
      c.clip();
      c.globalCompositeOperation = 'lighter';
      c.globalAlpha = 0.8 + 0.2 * Math.sin(t * 37) * Math.sin(t * 11);
      c.drawImage(
        ho,
        -R * 0.95,
        -R * 0.95 + Math.sin(t * 2) * R * 0.03,
        R * 1.9,
        R * 1.9
      );
      c.restore();

      c.restore();

      // Exploded View Component Leader Lines
      if (e > 0.35) {
        const al = (e - 0.35) / 0.65;
        const nm = ['Back plate', 'LED blades', 'Motor', 'Hologram'];
        const nr = W < 768;
        c.save();
        c.globalAlpha = al;
        c.font = `${nr ? 10 : 14}px system-ui, -apple-system, sans-serif`;
        c.strokeStyle = 'rgba(140,200,255,.6)';
        c.fillStyle = '#dbe8ff';
        for (let k = 0; k < 4; k++) {
          const p = off(k);
          const lx = x + p[0] * Math.cos(tl);
          const ly = y + p[1];
          const sd = k % 2 ? 1 : -1;
          const ex = x + sd * R * (nr ? 0.95 : 1.3);
          const ey = ly + (k - 1.5) * R * (nr ? 0.015 : 0.02);

          c.beginPath();
          c.moveTo(lx, ly);
          c.lineTo(ex, ey);
          c.stroke();

          c.beginPath();
          c.arc(lx, ly, nr ? 2.5 : 3, 0, 7);
          c.fillStyle = '#4cc9ff';
          c.fill();

          c.fillStyle = '#dbe8ff';
          c.textAlign = sd > 0 ? 'left' : 'right';
          c.fillText(nm[k], ex + sd * (nr ? 4 : 6), ey + 4);
        }
        c.restore();
      }
    };

    // Scroll keyframe points: [progress, x, y, scale, tilt, explode, holoMode]
    const kf: [number, number, number, number, number, number, number][] = [
      [0, 0.68, 0.5, 1, 0, 0, 0],
      [0.22, 0.3, 0.5, 0.85, 0.6, 0, 1],
      [0.42, 0.5, 0.47, 0.8, 0.3, 1, 1],
      [0.58, 0.5, 0.47, 0.8, 0.3, 1, 1],
      [0.74, 0.7, 0.52, 0.9, 0, 0, 2],
      [1, 0.5, 0.5, 1.25, 0, 0, 2],
    ];

    const st = (p: number) => {
      let i = 0;
      while (i < kf.length - 2 && p > kf[i + 1][0]) i++;
      const a = kf[i];
      const b = kf[i + 1];
      let f = Math.min(1, Math.max(0, (p - a[0]) / (b[0] - a[0])));
      f = f * f * (3 - 2 * f);
      return a.map((v, j) => v + (b[j] - v) * f);
    };

    // 60 Ambient floating particles
    const pts: { x: number; y: number; s: number; v: number }[] = [];
    for (let i = 0; i < 60; i++) {
      pts.push({
        x: Math.random(),
        y: Math.random(),
        s: Math.random() * 1.5 + 0.4,
        v: Math.random() * 0.02 + 0.005,
      });
    }

    let cur = 0;
    const t0 = performance.now();
    let last = t0;
    let animId: number;

    const frame = (now: number) => {
      const t = (now - t0) / 1000;
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      animId = requestAnimationFrame(frame);

      const hero = document.getElementById(heroElementId);
      const hh = hero ? hero.offsetHeight : window.innerHeight * 5;
      const scrollY = window.scrollY;

      if (scrollY > hh + 50) return;

      const tp = Math.min(1, Math.max(0, scrollY / Math.max(1, hh - H)));
      cur += (tp - cur) * 0.09;

      const s = st(cur);
      let fx = s[1];
      let fy = s[2];
      const sc = s[3];
      const tl = s[4];
      const e = s[5];
      const h = s[6];

      const nar = W < 768;
      if (nar) {
        fx = 0.5;
        // Position gracefully in upper portion on mobile (22% to 28% of height)
        fy = 0.24 + (fy - 0.5) * 0.12;
      }

      // Responsive radius: scales with both width and height on mobile so it never collides with text
      const R = (nar ? Math.min(W * 0.32, H * 0.18) : Math.min(W, H) * 0.3) * sc;
      const x = fx * W;
      const y = fy * H + Math.sin(t * 1.3) * R * 0.05;

      c.clearRect(0, 0, W, H);

      // Deep cyan/purple atmosphere glow behind the fan
      const bgGrad = c.createRadialGradient(x, y, 0, x, y, R * 2.4);
      bgGrad.addColorStop(0, 'rgba(90,110,255,.28)');
      bgGrad.addColorStop(0.5, 'rgba(150,80,255,.1)');
      bgGrad.addColorStop(1, 'rgba(0,0,0,0)');
      c.fillStyle = bgGrad;
      c.fillRect(0, 0, W, H);

      // Floating particles
      c.fillStyle = 'rgba(150,190,255,.5)';
      pts.forEach((q) => {
        q.y -= q.v * dt;
        if (q.y < 0) {
          q.y = 1;
          q.x = Math.random();
        }
        c.beginPath();
        c.arc(q.x * W, q.y * H, q.s, 0, 7);
        c.fill();
      });

      // Render the floating holographic LED fan
      fan(x, y, R, tl, e, t, h);
    };

    animId = requestAnimationFrame(frame);

    return () => {
      window.removeEventListener('resize', rs);
      cancelAnimationFrame(animId);
    };
  }, [heroElementId]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-full h-full pointer-events-none z-0"
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        zIndex: 0,
        pointerEvents: 'none',
      }}
    />
  );
};
