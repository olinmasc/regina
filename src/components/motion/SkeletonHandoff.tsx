'use client';

import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

interface SkeletonHandoffProps {
  loading: boolean;
  skeleton: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}

export function SkeletonHandoff({
  loading,
  skeleton,
  children,
  className = '',
}: SkeletonHandoffProps) {
  return (
    <div className={`relative ${className}`}>
      <AnimatePresence mode="wait" initial={false}>
        {loading ? (
          <motion.div
            key="skeleton"
            initial={{ opacity: 0.6 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.2 } }}
            aria-busy="true"
            aria-label="Loading content"
          >
            {skeleton}
          </motion.div>
        ) : (
          <motion.div
            key="content"
            initial={{ opacity: 0, scale: 0.985, filter: 'blur(6px)' }}
            animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
            transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
          >
            {children}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

interface ProgressiveImageProps {
  src: string;
  alt: string;
  className?: string;
  wrapperClassName?: string;
  loading?: 'lazy' | 'eager';
  width?: number;
  height?: number;
}

export function ProgressiveImage({
  src,
  alt,
  className = '',
  wrapperClassName = '',
  loading = 'lazy',
  width,
  height,
}: ProgressiveImageProps) {
  const imgRef = useRef<HTMLImageElement>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    if (imgRef.current && imgRef.current.complete && imgRef.current.naturalWidth > 0) {
      setLoaded(true);
    } else {
      setLoaded(false);
    }
  }, [src]);

  return (
    <div className={`relative overflow-hidden bg-blush/50 ${wrapperClassName}`}>
      {!loaded && (
        <div
          aria-hidden="true"
          className="editorial-shimmer absolute inset-0"
        />
      )}
      <motion.img
        ref={imgRef}
        src={src}
        alt={alt}
        width={width}
        height={height}
        loading={loading}
        onLoad={() => setLoaded(true)}
        onError={() => setLoaded(true)}
        initial={false}
        animate={{
          opacity: loaded ? 1 : 0,
          scale: loaded ? 1 : 1.03,
          filter: loaded ? 'blur(0px)' : 'blur(6px)',
        }}
        transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
        className={`h-full w-full ${className}`}
      />
    </div>
  );
}
