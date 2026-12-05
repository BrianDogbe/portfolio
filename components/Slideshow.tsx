"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import type { Shot } from "@/lib/data";

type Props = {
  shots: Shot[];
  projectName: string;
  /** Which screenshot to show first. */
  initialIndex?: number;
  /** Delay before the first change, so neighbouring slideshows don't all change at once. */
  startDelay?: number;
  interval?: number;
  sizes: string;
  className?: string;
};

// Cycles through a project's screenshots continuously, including while the pointer is over it.
// The dots jump to a screenshot and the cycle carries on from there.
// It only stays still for visitors whose device is set to reduce motion.
export function Slideshow({
  shots,
  projectName,
  initialIndex = 0,
  startDelay = 0,
  interval = 3750,
  sizes,
  className,
}: Props) {
  const [index, setIndex] = useState(() => Math.min(Math.max(initialIndex, 0), shots.length - 1));
  const [reduceMotion, setReduceMotion] = useState(false);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduceMotion(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  const running = !reduceMotion && shots.length > 1;

  useEffect(() => {
    if (!running) return;
    let timer: ReturnType<typeof setInterval> | undefined;
    const start = setTimeout(() => {
      setIndex((i) => (i + 1) % shots.length);
      timer = setInterval(() => setIndex((i) => (i + 1) % shots.length), interval);
    }, interval + startDelay);
    return () => {
      clearTimeout(start);
      if (timer) clearInterval(timer);
    };
  }, [running, interval, startDelay, shots.length]);

  const current = shots[index];

  return (
    <div className={className ? `slideshow ${className}` : "slideshow"}>
      <div className="slideshow-frame">
        {shots.map((shot, i) => (
          <Image
            key={shot.src}
            src={shot.src}
            width={shot.width}
            height={shot.height}
            alt={i === index ? `${projectName}: ${shot.caption}` : ""}
            aria-hidden={i === index ? undefined : true}
            sizes={sizes}
            className={i === index ? "slide is-active" : "slide"}
          />
        ))}
      </div>
      <div className="slideshow-bar">
        <p className="slideshow-caption">{current.caption}</p>
        <div className="slideshow-dots">
          {shots.map((shot, i) => (
            <button
              key={shot.src}
              type="button"
              className={i === index ? "dot is-active" : "dot"}
              aria-label={`Show screenshot ${i + 1} of ${shots.length}: ${shot.caption}`}
              aria-pressed={i === index}
              onClick={() => setIndex(i)}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
