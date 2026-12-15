'use client';

import React, { useRef } from 'react';
import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from 'framer-motion';

const TICKER_TEXT =
  'IMAGE MANAGEMENT • EXECUTIVE PRESENCE • SILHOUETTE ARCHITECTURE • PERSONAL STYLING • FIRST IMPRESSIONS • ';

export function KineticMarquee() {
  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, {
    damping: 50,
    stiffness: 400,
  });
  const velocityFactor = useTransform(smoothVelocity, [0, 1000], [0, 2.5], {
    clamp: false,
  });

  const directionRef = useRef<number>(-1);

  useAnimationFrame((_t, delta) => {
    const dt = Math.min(delta, 48) / 1000;
    const vel = velocityFactor.get();
    if (vel < -0.1) directionRef.current = 1;
    else if (vel > 0.1) directionRef.current = -1;

    const speed = 2.4 + Math.min(Math.abs(vel) * 1.4, 8);
    let next = baseX.get() + directionRef.current * speed * dt;
    if (next <= -50) next += 50;
    if (next >= 0) next -= 50;
    baseX.set(next);
  });

  const xTransform = useTransform(baseX, (v) => `${v}%`);

  return (
    <div className="relative w-full overflow-hidden border-y border-burgundy/40 bg-wine py-4 select-none">
      <motion.div
        style={{ x: xTransform }}
        className="flex w-max whitespace-nowrap"
      >
        {[0, 1, 2, 3].map((idx) => (
          <span
            key={idx}
            className="font-serif text-sm uppercase tracking-[0.28em] text-dusty md:text-base"
          >
            {TICKER_TEXT}
          </span>
        ))}
      </motion.div>
    </div>
  );
}
