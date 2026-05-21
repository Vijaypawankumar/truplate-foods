'use client';

import Image from 'next/image';
import { useEffect, useRef } from 'react';

/*
 * Bowl + orbiting ingredients — pure CSS/DOM, no WebGL.
 *
 *   wrapper (relative)
 *     ├─ glow                     (warm radial behind bowl)
 *     ├─ floor shadow             (soft ellipse under bowl)
 *     ├─ orbit ring (faint)       (decorative tilted ellipse outline)
 *     ├─ back-layer ingredients   (z-index < bowl)   ← painted first
 *     ├─ bowl + its drop shadow   (z-index = 500)
 *     └─ front-layer ingredients  (z-index > bowl)   ← painted last
 *
 * Ingredients trace a TILTED ellipse: we take a point on a flat ellipse
 * (rx, ry) at angle θ, then rotate that whole ellipse by φ (the tilt) using a
 * 2-D rotation matrix.  sin(θ) acts as a virtual depth so items grow / shrink
 * and move in front of or behind the bowl as they sweep around — giving a
 * genuine "orbiting around the bowl" feel, like Saturn's rings.
 *
 * A single RAF loop drives everything.  Mouse influence is deliberately
 * gentle: a small parallax shift + a tiny orbit-speed nudge, nothing that
 * makes the ingredients spin wildly.
 */

type Ingredient = {
  src: string;
  size: number; // px at the ellipse equator (depth 0)
  angle: number; // starting angle on the orbit, degrees
  ring: 0 | 1 | 2;
  rotate?: number; // in-plane rotation, degrees
  flip?: boolean;
};

// Tilt of the whole orbit plane (matches the bowl's diagonal lean).
const ORBIT_TILT_DEG = -22;

// Concentric ellipses (flat, before tilt). rx = half-width, ry = half-height.
const RINGS = [
  { rx: 270, ry: 115 }, // 0 inner
  { rx: 350, ry: 150 }, // 1 middle
  { rx: 420, ry: 178 }, // 2 outer
];

const INGREDIENTS: Ingredient[] = [
  // OUTER ring — big statement pieces
  { src: '/assets/ingredients/tomato-slice.png', size: 56,  angle: 158, ring: 2, rotate: -12 },
  { src: '/assets/ingredients/large-leaf-1.png', size: 62,  angle: 205, ring: 2, rotate: -28 },
  { src: '/assets/ingredients/avocado-half.png', size: 84,  angle: 12,  ring: 2, rotate: 18 },
  { src: '/assets/ingredients/rosemary.png',     size: 106, angle: 40,  ring: 2, rotate: -6 },
  { src: '/assets/ingredients/microgreens.png',  size: 74,  angle: 330, ring: 2, rotate: 8 },
  { src: '/assets/ingredients/large-leaf-2.png', size: 60,  angle: 250, ring: 2, rotate: 14, flip: true },

  // MIDDLE ring — small leaves
  { src: '/assets/ingredients/small-leaf-1.png', size: 40, angle: 100, ring: 1, rotate: -10 },
  { src: '/assets/ingredients/small-leaf-2.png', size: 38, angle: 180, ring: 1, rotate: 22 },
  { src: '/assets/ingredients/large-leaf-1.png', size: 36, angle: 290, ring: 1, rotate: 30, flip: true },
  { src: '/assets/ingredients/small-leaf-1.png', size: 34, angle: 60,  ring: 1, rotate: 6, flip: true },

  // INNER ring — peppercorns / seeds
  { src: '/assets/ingredients/pepper-black.png', size: 15, angle: 130, ring: 0 },
  { src: '/assets/ingredients/pepper-gold.png',  size: 13, angle: 215, ring: 0 },
  { src: '/assets/ingredients/pepper-black.png', size: 12, angle: 20,  ring: 0 },
  { src: '/assets/ingredients/pepper-gold.png',  size: 16, angle: 300, ring: 0 },
  { src: '/assets/ingredients/pepper-black.png', size: 12, angle: 75,  ring: 0 },
  { src: '/assets/ingredients/pepper-gold.png',  size: 11, angle: 255, ring: 0 },
];

const ORBIT_PERIOD = 34; // seconds per revolution — slow

// Bowl sits at this z-index; items computed with depth>0 go above, depth<0 below.
const BOWL_Z = 500;

const TILT = (ORBIT_TILT_DEG * Math.PI) / 180;
const COS_T = Math.cos(TILT);
const SIN_T = Math.sin(TILT);

export default function HeroBowl() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const bowlRef = useRef<HTMLDivElement>(null);
  const shadowRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);
  const pointer = useRef({ x: 0, y: 0, tx: 0, ty: 0 });

  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap) return;

    const onMove = (e: PointerEvent) => {
      const r = wrap.getBoundingClientRect();
      const nx = ((e.clientX - r.left) / r.width) * 2 - 1;
      const ny = ((e.clientY - r.top) / r.height) * 2 - 1;
      pointer.current.tx = Math.max(-1, Math.min(1, nx));
      pointer.current.ty = Math.max(-1, Math.min(1, ny));
    };
    const onLeave = () => {
      pointer.current.tx = 0;
      pointer.current.ty = 0;
    };

    wrap.addEventListener('pointermove', onMove);
    wrap.addEventListener('pointerleave', onLeave);

    let raf = 0;
    const start = performance.now();
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Scale the orbit to the container so ingredients hug the bowl at any size.
    // Reference container ≈ 760px wide → scale 1.0.
    let scaleFactor = 1;
    const computeScale = () => {
      const w = wrap.getBoundingClientRect().width;
      scaleFactor = Math.max(0.55, Math.min(1.15, w / 760));
    };
    computeScale();
    const ro = new ResizeObserver(computeScale);
    ro.observe(wrap);

    const tick = () => {
      const now = performance.now();
      const t = (now - start) / 1000;

      // Ease pointer toward target (gentle).
      pointer.current.x += (pointer.current.tx - pointer.current.x) * 0.05;
      pointer.current.y += (pointer.current.ty - pointer.current.y) * 0.05;
      const px = pointer.current.x;
      const py = pointer.current.y;

      // Orbit angle — slow, steady. Mouse does NOT speed up the rotation
      // (that felt overpowering); it only adds a gentle parallax shift below.
      const spin = reduce ? 0 : (t / ORBIT_PERIOD) * Math.PI * 2;

      // Bowl float + gentle pointer tilt.
      const bob = reduce ? 0 : Math.sin(t * 0.6) * 8;
      if (bowlRef.current) {
        bowlRef.current.style.transform =
          `translate(-50%, -50%) translate3d(${px * 10}px, ${bob + py * 6}px, 0) rotate(${px * 1.2}deg)`;
      }
      if (shadowRef.current) {
        const s = 1 - Math.abs(bob) / 90;
        shadowRef.current.style.transform =
          `translate(-50%, 0) translate3d(${px * 9}px, 0, 0) scale(${s}, ${s})`;
        shadowRef.current.style.opacity = String(0.30 + (1 - s) * 0.18);
      }

      INGREDIENTS.forEach((ing, i) => {
        const node = itemRefs.current[i];
        if (!node) return;
        const ring = RINGS[ing.ring];
        const a = (ing.angle * Math.PI) / 180 + spin;

        // Point on the flat ellipse (scaled to container).
        const ex = Math.cos(a) * ring.rx * scaleFactor;
        const ey = Math.sin(a) * ring.ry * scaleFactor;

        // Rotate the ellipse by the tilt angle → genuine tilted ellipse.
        const x = ex * COS_T - ey * SIN_T;
        const y = ex * SIN_T + ey * COS_T;

        // Depth from the flat ellipse's vertical term: top of ellipse (sin<0)
        // is "behind", bottom (sin>0) is "in front".
        const depth = Math.sin(a); // -1 .. 1
        const scale = (1 + depth * 0.26) * scaleFactor; // depth + container scale
        const opacity = Math.max(0.72, Math.min(1, 0.86 + depth * 0.16));
        const z = depth > 0 ? BOWL_Z + 1 + Math.round(depth * 100)
                            : BOWL_Z - 1 + Math.round(depth * 100);

        // Parallax: front items react a touch more to the mouse than back ones.
        const par = (depth * 0.5 + 0.5); // 0..1
        const pxShift = px * 7 * par;
        const pyShift = py * 5 * par;

        const baseRot = ing.rotate ?? 0;
        const wob = reduce ? 0 : Math.sin(t * 0.5 + i * 1.7) * 2;

        node.style.transform =
          `translate(-50%, -50%) translate3d(${x + pxShift}px, ${y + pyShift}px, 0) ` +
          `scale(${scale}) rotate(${baseRot + wob}deg)` + (ing.flip ? ' scaleX(-1)' : '');
        node.style.opacity = String(opacity);
        node.style.zIndex = String(z);
      });

      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      wrap.removeEventListener('pointermove', onMove);
      wrap.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  return (
    <div ref={wrapRef} className="relative w-full h-full select-none">
      {/* Warm glow behind the bowl */}
      <div
        className="absolute pointer-events-none"
        style={{
          background:
            'radial-gradient(closest-side, rgba(252,226,184,0.5) 0%, rgba(251,246,236,0) 72%)',
          width: '88%',
          height: '76%',
          top: '8%',
          left: '6%',
          zIndex: 1,
        }}
        aria-hidden
      />

      {/* Faint orbit ring outline (the tilted ellipse path) */}
      <svg
        className="absolute pointer-events-none"
        style={{ inset: 0, width: '100%', height: '100%', zIndex: 2, overflow: 'visible' }}
        aria-hidden
      >
        <ellipse
          cx="50%"
          cy="50%"
          rx="420"
          ry="178"
          fill="none"
          stroke="rgba(15,61,46,0.06)"
          strokeWidth="1.2"
          transform={`rotate(${ORBIT_TILT_DEG} ${0} ${0})`}
          style={{ transformOrigin: 'center', transformBox: 'fill-box' }}
        />
      </svg>

      {/* Soft floor shadow under the bowl */}
      <div
        ref={shadowRef}
        className="absolute pointer-events-none"
        style={{
          left: '50%',
          top: '78%',
          width: '320px',
          height: '46px',
          background:
            'radial-gradient(ellipse at center, rgba(18,28,22,0.42) 0%, rgba(18,28,22,0.18) 45%, rgba(18,28,22,0) 72%)',
          filter: 'blur(9px)',
          willChange: 'transform, opacity',
          zIndex: 3,
        }}
        aria-hidden
      />

      {/* Ingredients — each absolutely positioned at center, moved by JS.
          z-index is set per-frame so back items render behind the bowl and
          front items render on top. */}
      {INGREDIENTS.map((ing, i) => (
        <div
          key={i}
          ref={(el) => {
            itemRefs.current[i] = el;
          }}
          className="absolute pointer-events-none"
          style={{
            left: '50%',
            top: '50%',
            width: `${ing.size}px`,
            height: `${ing.size}px`,
            willChange: 'transform, opacity',
            filter: 'drop-shadow(0 7px 11px rgba(15,40,30,0.22))',
            zIndex: BOWL_Z,
          }}
        >
          <Image
            src={ing.src}
            alt=""
            width={Math.round(ing.size * 2)}
            height={Math.round(ing.size * 2)}
            className="w-full h-full object-contain"
            draggable={false}
          />
        </div>
      ))}

      {/* Bowl — middle layer */}
      <div
        ref={bowlRef}
        className="absolute"
        style={{
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: 'clamp(340px, 39vw, 560px)',
          willChange: 'transform',
          filter:
            'drop-shadow(0 40px 36px rgba(15,40,30,0.26)) drop-shadow(0 14px 20px rgba(15,40,30,0.18))',
          zIndex: BOWL_Z,
        }}
      >
        <Image
          src="/assets/hero/bowl.png"
          alt="Wellness bowl"
          width={1400}
          height={1120}
          priority
          className="w-full h-auto"
          draggable={false}
        />
      </div>
    </div>
  );
}
