'use client';

import React, { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';

interface VelocityTiltProps {
  children: React.ReactNode;
  className?: string;
  maxTilt?: number;
  glare?: boolean;
}

export function VelocityTilt({
  children,
  className = '',
  maxTilt = 8,
  glare = true,
}: VelocityTiltProps) {
  const ref = useRef<HTMLDivElement>(null);
  const lastRef = useRef<{ x: number; y: number; t: number } | null>(null);
  const idleTimerRef = useRef<number | null>(null);
  const [isDesktopFine, setIsDesktopFine] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia(
      '(pointer: fine) and (hover: hover) and (min-width: 768px)'
    );
    const rm = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setIsDesktopFine(mq.matches && !rm.matches);
    update();
    mq.addEventListener('change', update);
    rm.addEventListener('change', update);
    return () => {
      mq.removeEventListener('change', update);
      rm.removeEventListener('change', update);
    };
  }, []);

  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const glareX = useMotionValue(50);
  const glareY = useMotionValue(50);
  const glareOpacity = useMotionValue(0);

  const springConfig = { stiffness: 260, damping: 24, mass: 0.45 };
  const sRotateX = useSpring(rotateX, springConfig);
  const sRotateY = useSpring(rotateY, springConfig);
  const sGlareX = useSpring(glareX, { stiffness: 220, damping: 26 });
  const sGlareY = useSpring(glareY, { stiffness: 220, damping: 26 });
  const sGlareOpacity = useSpring(glareOpacity, { stiffness: 220, damping: 28 });

  const glareBg = useTransform(
    [sGlareX, sGlareY],
    ([x, y]) =>
      `radial-gradient(280px circle at ${x}% ${y}%, rgba(255,255,255,0.28), rgba(245,236,232,0.08) 45%, transparent 72%)`
  );

  useEffect(() => {
    return () => {
      if (idleTimerRef.current !== null) {
        window.clearTimeout(idleTimerRef.current);
      }
    };
  }, []);

  const canTilt = () =>
    typeof window !== 'undefined' &&
    window.matchMedia('(pointer: fine)').matches &&
    !window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current || !canTilt()) return;
    const rect = ref.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;

    const now = performance.now();
    let vx = 0;
    let vy = 0;
    if (lastRef.current) {
      const dt = Math.max(8, now - lastRef.current.t);
      vx = (e.clientX - lastRef.current.x) / dt; // px/ms
      vy = (e.clientY - lastRef.current.y) / dt;
    }
    lastRef.current = { x: e.clientX, y: e.clientY, t: now };

    const clamp = (v: number, lim: number) => Math.max(-lim, Math.min(lim, v));
    const offsetRotY = (px - 0.5) * (maxTilt * 1.15);
    const offsetRotX = (0.5 - py) * (maxTilt * 1.15);
    const velRotY = clamp(vx * 3.8, maxTilt * 0.75);
    const velRotX = clamp(-vy * 3.8, maxTilt * 0.75);

    rotateY.set(clamp(offsetRotY + velRotY, maxTilt));
    rotateX.set(clamp(offsetRotX + velRotX, maxTilt));
    glareX.set(px * 100);
    glareY.set(py * 100);
    glareOpacity.set(1);

    if (idleTimerRef.current !== null) {
      window.clearTimeout(idleTimerRef.current);
    }
    idleTimerRef.current = window.setTimeout(() => {
      rotateX.set(offsetRotX * 0.65);
      rotateY.set(offsetRotY * 0.65);
    }, 110);
  };

  const handleMouseLeave = () => {
    if (idleTimerRef.current !== null) {
      window.clearTimeout(idleTimerRef.current);
    }
    lastRef.current = null;
    rotateX.set(0);
    rotateY.set(0);
    glareOpacity.set(0);
  };

  if (!isDesktopFine) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div style={{ perspective: 950 }} className={className}>
      <motion.div
        ref={ref}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX: sRotateX,
          rotateY: sRotateY,
          transformStyle: 'preserve-3d',
        }}
        className="relative h-full will-change-transform"
      >
        {children}
        {glare && (
          <motion.div
            aria-hidden="true"
            style={{ background: glareBg, opacity: sGlareOpacity }}
            className="pointer-events-none absolute inset-0 rounded-[inherit]"
          />
        )}
      </motion.div>
    </div>
  );
}
