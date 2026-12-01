"use client";

import React, { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { motion, useMotionValue } from "framer-motion";
import useMeasure from "react-use-measure";

export type InfiniteSliderProps = {
    children: React.ReactNode;
    gap?: number;
    /** Pixels per second */
    speed?: number;
    /** Pixels per second on hover */
    speedOnHover?: number;
    reverse?: boolean;
    pauseOnHover?: boolean;
    className?: string;
};

function wrap(min: number, max: number, value: number): number {
    const range = max - min;
    if (range <= 0) return min;
    return ((((value - min) % range) + range) % range) + min;
}

export function InfiniteSlider({
    children,
    gap = 56,
    speed = 36,
    speedOnHover,
    reverse = false,
    pauseOnHover = false,
    className,
}: InfiniteSliderProps) {
    const [trackRef, { width: trackWidth }] = useMeasure();
    const x = useMotionValue(0);

    const speedRef = useRef(speed);
    const hoverSpeedRef = useRef(speedOnHover);
    const reverseRef = useRef(reverse);
    const pauseRef = useRef(pauseOnHover);
    const hoveredRef = useRef(false);
    const cycleWidthRef = useRef(0);

    const [isHovered, setIsHovered] = useState(false);

    useEffect(() => {
        speedRef.current = speed;
        hoverSpeedRef.current = speedOnHover;
        reverseRef.current = reverse;
        pauseRef.current = pauseOnHover;
    }, [speed, speedOnHover, reverse, pauseOnHover]);

    useEffect(() => {
        cycleWidthRef.current = trackWidth > 0 ? trackWidth + gap : 0;
    }, [trackWidth, gap]);

    useEffect(() => {
        let rafId = 0;
        let lastTime = performance.now();

        const tick = (now: number) => {
            const dt = Math.min((now - lastTime) / 1000, 0.1);
            lastTime = now;

            const cycle = cycleWidthRef.current;
            const shouldPause = pauseRef.current && hoveredRef.current;
            const currentSpeed =
                hoveredRef.current && hoverSpeedRef.current
                    ? hoverSpeedRef.current
                    : speedRef.current;

            if (cycle > 0 && !shouldPause && currentSpeed > 0) {
                const dir = reverseRef.current ? 1 : -1;
                const nextX = x.get() + dir * currentSpeed * dt;
                x.set(wrap(-cycle, 0, nextX));
            }

            rafId = requestAnimationFrame(tick);
        };

        rafId = requestAnimationFrame(tick);
        return () => cancelAnimationFrame(rafId);
    }, [x]);

    return (
        <div
            className={cn("relative w-full overflow-hidden", className)}
            onMouseEnter={() => {
                hoveredRef.current = true;
                setIsHovered(true);
            }}
            onMouseLeave={() => {
                hoveredRef.current = false;
                setIsHovered(false);
            }}
        >
            <motion.div
                style={{ x, gap: `${gap}px` }}
                className="flex w-max items-center will-change-transform"
            >
                <div
                    ref={trackRef}
                    style={{ gap: `${gap}px` }}
                    className="flex shrink-0 items-center"
                >
                    {children}
                </div>
                <div
                    aria-hidden="true"
                    style={{ gap: `${gap}px` }}
                    className="flex shrink-0 items-center"
                >
                    {children}
                </div>
            </motion.div>
        </div>
    );
}