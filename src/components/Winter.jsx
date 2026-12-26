import React, { useEffect, useRef } from 'react';
import { useReducedMotion } from 'framer-motion';

// Снег на canvas: три слоя глубины, ветер и мягкие хлопья
export function SnowCanvas({ className, density = 1 }) {
  const ref = useRef(null);
  const calm = useReducedMotion();
  useEffect(() => {
    if (calm) return;
    const canvas = ref.current, ctx = canvas.getContext('2d');
    let w, h, frame, wind = 0, aim = 0, flakes = [], last = performance.now();
    const make = y => { const z = Math.random() ** 2; return { x: Math.random() * w, y, z, r: .8 + z * 3.4, v: 18 + z * 70, p: Math.random() * 6.3 }; };
    const size = () => {
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      w = canvas.clientWidth; h = canvas.clientHeight; canvas.width = w * dpr; canvas.height = h * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      flakes = Array.from({ length: Math.round(Math.min(220, w * h / 7000) * density) }, () => make(Math.random() * h));
    };
    const dot = document.createElement('canvas'); dot.width = dot.height = 32;
    const d = dot.getContext('2d'), g = d.createRadialGradient(16, 16, 0, 16, 16, 16);
    g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(.45, 'rgba(235,244,255,.85)'); g.addColorStop(1, 'rgba(210,230,255,0)');
    d.fillStyle = g; d.fillRect(0, 0, 32, 32);
    const move = e => { aim = (e.clientX / window.innerWidth - .5) * 60; };
    const draw = now => {
      const dt = Math.min(.05, (now - last) / 1000); last = now; wind += (aim - wind) * dt;
      ctx.clearRect(0, 0, w, h);
      for (const f of flakes) {
        f.p += dt * (1 + f.z); f.y += f.v * dt; f.x += (Math.sin(f.p) * 14 + wind * (.4 + f.z)) * dt;
        if (f.y > h + 8) Object.assign(f, make(-8));
        if (f.x > w + 8) f.x = -8; if (f.x < -8) f.x = w + 8;
        ctx.globalAlpha = .35 + f.z * .6; ctx.drawImage(dot, f.x - f.r, f.y - f.r, f.r * 2, f.r * 2);
      }
      frame = requestAnimationFrame(draw);
    };
    size(); frame = requestAnimationFrame(draw);
    window.addEventListener('resize', size); window.addEventListener('pointermove', move);
    return () => { cancelAnimationFrame(frame); window.removeEventListener('resize', size); window.removeEventListener('pointermove', move); };
  }, [calm, density]);
  return <canvas ref={ref} aria-hidden className={className}/>;
}

// Наметённый снег и сосульки по краю
export function SnowEdge({ className = '' }) {
  let drift = 'M0 0H1200V6';
  for (let x = 1200; x > 0; x -= 60) drift += `Q${x - 15} ${10 + (x * 7) % 9} ${x - 30} 8T${x - 60} 7`;
  return <svg aria-hidden viewBox="0 0 1200 34" preserveAspectRatio="none" className={`pointer-events-none block w-full ${className}`}>
    <path d={drift + 'V0Z'} fill="#f4f9ff"/>
    {Array.from({ length: 34 }, (_, i) => { const x = 12 + i * 35 + (i * 13) % 17, len = 6 + (i * 29) % 22; return <path key={i} d={`M${x} 7L${x + 3} ${7 + len}L${x + 6} 7Z`} fill="#cfe6ff" opacity=".8"/>; })}
  </svg>;
}
