import { useEffect, useRef, useState } from 'react';
import LQIP from '../lib/lqip';

/**
 * Grayscale portrait that assembles out of a fine particle mesh.
 *
 * - The photo is a plain <img>, so it is visible even when canvas is missing,
 *   the decode fails or the device asks for reduced motion.
 * - Particles are sampled from the photo's own pixels (only darker pixels, so
 *   the white studio background contributes none) and settle in ~1.6s.
 * - Once settled the animation loop stops and the canvas is cleared: no
 *   ongoing rAF, no battery drain on a phone.
 */
export default function PortraitMesh({ src = '/hero-portrait.webp', alt = 'Nagarajan M, full stack developer in Rameswaram' }) {
  const wrapRef = useRef(null);
  const canvasRef = useRef(null);
  const imgRef = useRef(null);
  const shown = useRef(false);
  const [isIn, setIsIn] = useState(false);

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    const img = imgRef.current;
    if (!wrap || !canvas || !img) return undefined;

    const reveal = () => {
      if (shown.current) return;
      shown.current = true;
      setIsIn(true);
    };

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      reveal();
      return undefined;
    }

    const ctx = canvas.getContext('2d');
    if (!ctx) {
      reveal();
      return undefined;
    }

    const DURATION = 1600;
    let raf = 0;
    let fallback = 0;
    let startedAt = 0;
    let points = [];

    const build = () => {
      const rect = wrap.getBoundingClientRect();
      const w = Math.max(120, Math.round(rect.width));
      const h = Math.max(120, Math.round(rect.height));
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const step = w < 340 ? 5 : w < 520 ? 6 : 7;
      const cols = Math.max(8, Math.floor(w / step));
      const rows = Math.max(8, Math.floor(h / step));
      const off = document.createElement('canvas');
      off.width = cols;
      off.height = rows;
      const octx = off.getContext('2d');
      if (!octx) return;
      octx.drawImage(img, 0, 0, cols, rows);

      let data;
      try {
        data = octx.getImageData(0, 0, cols, rows).data;
      } catch {
        return;
      }

      const out = [];
      for (let y = 0; y < rows; y += 1) {
        for (let x = 0; x < cols; x += 1) {
          const i = (y * cols + x) * 4;
          if (data[i + 3] < 60) continue; // transparent background
          const lum = (data[i] * 0.299 + data[i + 1] * 0.587 + data[i + 2] * 0.114) / 255;
          if (lum > 0.86) continue;
          out.push({
            x: (x + 0.5) * step,
            y: (y + 0.5) * step,
            lum,
            ox: (Math.random() - 0.5) * w * 0.3,
            oy: (Math.random() - 0.5) * h * 0.3,
            delay: Math.random() * 0.42,
          });
        }
      }

      const MAX = w < 420 ? 1400 : 2300;
      if (out.length > MAX) {
        for (let i = out.length - 1; i > 0; i -= 1) {
          const j = Math.floor(Math.random() * (i + 1));
          const t = out[i]; out[i] = out[j]; out[j] = t;
        }
        out.length = MAX;
      }
      points = out;
      startedAt = 0;
    };

    const easeOut = (t) => 1 - (1 - t) ** 3;

    const frame = (now) => {
      if (!startedAt) startedAt = now;
      const t = Math.min((now - startedAt) / DURATION, 1);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (let i = 0; i < points.length; i += 1) {
        const p = points[i];
        const local = Math.min(Math.max((t - p.delay) / (1 - p.delay || 1), 0), 1);
        const e = easeOut(local);
        if (e <= 0) continue;
        const a = (0.16 + p.lum * 0.6) * e;
        if (a < 0.01) continue;
        ctx.fillStyle = `rgba(244,246,248,${a.toFixed(3)})`;
        ctx.fillRect(p.x + p.ox * (1 - e), p.y + p.oy * (1 - e), 1.15, 1.15);
      }
      if (t > 0.45) reveal();
      if (t < 1) {
        raf = requestAnimationFrame(frame);
      } else {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
      }
    };

    const clearPlaceholder = () => { img.style.backgroundImage = 'none'; };

    const start = () => {
      clearPlaceholder();
      build();
      // Whatever happens to the canvas, the photo itself must appear.
      fallback = setTimeout(reveal, 1000);
      if (!points.length) {
        reveal();
        return;
      }
      raf = requestAnimationFrame(frame);
    };

    if (img.complete && img.naturalWidth) start();
    else img.addEventListener('load', start, { once: true });
    img.addEventListener('load', clearPlaceholder, { once: true });

    const onError = () => reveal();
    img.addEventListener('error', onError, { once: true });

    return () => {
      clearTimeout(fallback);
      cancelAnimationFrame(raf);
      img.removeEventListener('load', start);
      img.removeEventListener('load', clearPlaceholder);
      img.removeEventListener('error', onError);
    };
  }, []);

  return (
    <div ref={wrapRef} className={`ds-portrait${isIn ? ' is-in' : ''}`}>
      <img
        ref={imgRef}
        className="ds-portrait-img"
        src={src}
        alt={alt}
        width="485"
        height="828"
        decoding="async"
        style={{ backgroundImage: `url(${LQIP})` }}
      />
      <canvas ref={canvasRef} className="ds-portrait-canvas" aria-hidden="true" />
    </div>
  );
}
