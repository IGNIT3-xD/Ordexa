"use client";

import { cn } from "@/lib/utils";

export type ProgressiveBlurProps = {
    direction?: "left" | "right";
    blurLayers?: number;
    blurIntensity?: number;
    className?: string;
};

export function ProgressiveBlur({
    direction = "left",
    blurLayers = 5,
    blurIntensity = 1.2,
    className,
}: ProgressiveBlurProps) {
    const isLeft = direction === "left";
    const gradientDir = isLeft ? "to right" : "to left";

    return (
        <div
            aria-hidden="true"
            className={cn(
                "pointer-events-none absolute top-0 bottom-0 z-10 w-24 sm:w-36",
                isLeft ? "left-0" : "right-0",
                className
            )}
        >
            {Array.from({ length: blurLayers }).map((_, idx) => {
                const step = (idx + 1) / blurLayers;
                const blurPx = (step * step * blurIntensity * 4).toFixed(2);
                const startPct = Math.max(0, (1 - step) * 85);
                const endPct = Math.min(100, startPct + 35);

                const mask = `linear-gradient(${gradientDir}, rgba(0,0,0,1) ${startPct}%, rgba(0,0,0,0) ${endPct}%)`;

                return (
                    <div
                        key={idx}
                        className="absolute inset-0"
                        style={{
                            backdropFilter: `blur(${blurPx}px)`,
                            WebkitBackdropFilter: `blur(${blurPx}px)`,
                            maskImage: mask,
                            WebkitMaskImage: mask,
                        }}
                    />
                );
            })}
        </div>
    );
}