"use client";

import React, { useCallback, useEffect, useMemo, useRef, type RefObject } from "react";
import { motion, useAnimationControls } from "framer-motion";
import { v4 as uuidv4 } from "uuid";

import { cn } from "@/lib/utils";
import { useDimensions } from "@/components/hooks/use-debounced-dimensions";

interface PixelTrailProps {
  pixelSize: number;
  fadeDuration?: number;
  delay?: number;
  className?: string;
  pixelClassName?: string;
  /** Listen for mouse movement on this element (e.g. page wrapper above content). */
  trackRef?: RefObject<HTMLElement | null>;
}

type AnimatePixelElement = HTMLDivElement & {
  __animatePixel?: () => void;
};

const PixelTrail: React.FC<PixelTrailProps> = ({
  pixelSize = 20,
  fadeDuration = 500,
  delay = 0,
  className,
  pixelClassName,
  trackRef,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const dimensions = useDimensions(containerRef);
  const trailId = useRef(uuidv4());

  const activatePixelAt = useCallback(
    (clientX: number, clientY: number) => {
      if (!containerRef.current) return;

      const rect = containerRef.current.getBoundingClientRect();
      const x = Math.floor((clientX - rect.left) / pixelSize);
      const y = Math.floor((clientY - rect.top) / pixelSize);

      const pixelElement = document.getElementById(
        `${trailId.current}-pixel-${x}-${y}`,
      );
      if (pixelElement) {
        const animatePixel = (pixelElement as AnimatePixelElement).__animatePixel;
        if (animatePixel) animatePixel();
      }
    },
    [pixelSize],
  );

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      activatePixelAt(e.clientX, e.clientY);
    },
    [activatePixelAt],
  );

  useEffect(() => {
    const trackEl = trackRef?.current;
    if (!trackEl) return;

    const onMove = (e: MouseEvent) => activatePixelAt(e.clientX, e.clientY);

    trackEl.addEventListener("mousemove", onMove);
    return () => trackEl.removeEventListener("mousemove", onMove);
  }, [trackRef, activatePixelAt]);

  const columns = useMemo(
    () => Math.ceil(dimensions.width / pixelSize),
    [dimensions.width, pixelSize],
  );
  const rows = useMemo(
    () => Math.ceil(dimensions.height / pixelSize),
    [dimensions.height, pixelSize],
  );

  return (
    <div
      ref={containerRef}
      data-testid="pixel-trail"
      className={cn(
        "absolute inset-0 w-full h-full",
        trackRef ? "pointer-events-none" : "pointer-events-auto",
        className,
      )}
      onMouseMove={trackRef ? undefined : handleMouseMove}
    >
      {Array.from({ length: rows }).map((_, rowIndex) => (
        <div key={rowIndex} className="flex">
          {Array.from({ length: columns }).map((_, colIndex) => (
            <PixelDot
              key={`${colIndex}-${rowIndex}`}
              id={`${trailId.current}-pixel-${colIndex}-${rowIndex}`}
              size={pixelSize}
              fadeDuration={fadeDuration}
              delay={delay}
              className={pixelClassName}
            />
          ))}
        </div>
      ))}
    </div>
  );
};

interface PixelDotProps {
  id: string;
  size: number;
  fadeDuration: number;
  delay: number;
  className?: string;
}

const PixelDot: React.FC<PixelDotProps> = React.memo(
  ({ id, size, fadeDuration, delay, className }) => {
    const controls = useAnimationControls();

    const animatePixel = useCallback(() => {
      controls.start({
        opacity: [1, 0],
        transition: { duration: fadeDuration / 1000, delay: delay / 1000 },
      });
    }, [controls, fadeDuration, delay]);

    const ref = useCallback(
      (node: HTMLDivElement | null) => {
        if (node) {
          (node as AnimatePixelElement).__animatePixel = animatePixel;
        }
      },
      [animatePixel],
    );

    return (
      <motion.div
        id={id}
        ref={ref}
        className={cn(className)}
        style={{
          width: `${size}px`,
          height: `${size}px`,
        }}
        initial={{ opacity: 0 }}
        animate={controls}
        exit={{ opacity: 0 }}
      />
    );
  },
);

PixelDot.displayName = "PixelDot";
export { PixelTrail };
