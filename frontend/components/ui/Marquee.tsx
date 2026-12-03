"use client";

import React, { memo, useState, useEffect } from "react";
import { cn } from "@/lib/utils";
import { PlusIcon } from "lucide-react";
import { useMotionValue, animate, motion, HTMLMotionProps } from "motion/react";
import useMeasure from "react-use-measure";

export type Logo = {
    src: string;
    alt: string;
    width?: number;
    height?: number;
};

type InfiniteSliderProps = {
    children: React.ReactNode;
    gap?: number;
    duration?: number;
    durationOnHover?: number;
    direction?: "horizontal" | "vertical";
    reverse?: boolean;
    className?: string;
};

const InfiniteSlider = memo(function InfiniteSlider({
    children,
    gap = 16,
    duration = 25,
    durationOnHover,
    direction = "horizontal",
    reverse = false,
    className,
}: InfiniteSliderProps) {
    const [currentDuration, setCurrentDuration] = useState(duration);
    const [ref, { width, height }] = useMeasure();
    const translation = useMotionValue(0);
    const [isTransitioning, setIsTransitioning] = useState(false);

    useEffect(() => {
        const size = direction === "horizontal" ? width : height;
        if (size === 0) return;
        const distance = (size + gap) / 2;
        const from = reverse ? -distance : 0;
        const to = reverse ? 0 : -distance;

        let controls;

        if (isTransitioning) {
            // Hover transition
            const current = translation.get();
            const remainingDistance = Math.abs(to - current);
            // Adjust duration based on remaining distance to keep speed consistent
            const dynamicDuration = (remainingDistance / distance) * currentDuration;

            controls = animate(translation, [current, to], {
                ease: "linear",
                duration: dynamicDuration,
                onComplete: () => setIsTransitioning(false),
            });
        } else {
            translation.set(from);
            controls = animate(translation, [from, to], {
                ease: "linear",
                duration: currentDuration,
                repeat: Infinity,
                repeatType: "loop",
            });
        }

        return controls?.stop;
    }, [translation, currentDuration, width, height, gap, isTransitioning, direction, reverse]);

    const hoverProps = durationOnHover
        ? {
            onHoverStart: () => {
                setIsTransitioning(true);
                setCurrentDuration(durationOnHover);
            },
            onHoverEnd: () => {
                setIsTransitioning(true);
                setCurrentDuration(duration);
            },
        }
        : {};

    return (
        <div className={cn("overflow-hidden", className)}>
            <motion.div
                ref={ref}
                className="flex w-max"
                style={{
                    ...(direction === "horizontal"
                        ? { x: translation }
                        : { y: translation }),
                    gap: `${gap}px`,
                    flexDirection: direction === "horizontal" ? "row" : "column",
                }}
                {...hoverProps}
            >
                {children}
                {children}
            </motion.div>
        </div>
    );
});

const GRADIENT_ANGLES = { top: 0, right: 90, bottom: 180, left: 270 };

type ProgressiveBlurProps = {
    direction?: keyof typeof GRADIENT_ANGLES;
    blurLayers?: number;
    blurIntensity?: number;
    className?: string;
} & HTMLMotionProps<"div">;

export const ProgressiveBlur = memo(function ProgressiveBlur({
    direction = "bottom",
    blurLayers = 8,
    blurIntensity = 0.25,
    className,
    ...props
}: ProgressiveBlurProps) {
    const layers = Math.max(blurLayers, 2);
    const segmentSize = 1 / (blurLayers + 1);
    const angle = GRADIENT_ANGLES[direction];

    return (
        <div className={cn("relative", className)}>
            {Array.from({ length: layers }).map((_, index) => {
                const gradientStops = [
                    index * segmentSize,
                    (index + 1) * segmentSize,
                    (index + 2) * segmentSize,
                    (index + 3) * segmentSize,
                ]
                    .map(
                        (pos, posIndex) =>
                            `rgba(255,255,255,${posIndex === 1 || posIndex === 2 ? 1 : 0
                            }) ${pos * 100}%`,
                    )
                    .join(", ");

                const gradient = `linear-gradient(${angle}deg, ${gradientStops})`;

                return (
                    <motion.div
                        key={index}
                        className="pointer-events-none absolute inset-0 rounded-[inherit]"
                        style={{
                            maskImage: gradient,
                            WebkitMaskImage: gradient,
                            backdropFilter: `blur(${index * blurIntensity}px)`,
                        }}
                        {...props}
                    />
                );
            })}
        </div>
    );
});

const LogoImage = memo(function LogoImage({ logo }: { logo: Logo }) {
    return (
        <img
            alt={logo.alt}
            src={logo.src}
            width={logo.width ?? "auto"}
            height={logo.height ?? "auto"}
            loading="lazy"
            className="pointer-events-none select-none h-7 dark:brightness-0 dark:invert"
        />
    );
});

export const BlurredMarquee = memo(function BlurredMarquee({
    logos,
    className,
}: {
    logos: Logo[];
    className?: string;
}) {
    return (
        <div
            className={cn(
                "relative main-layout bg-linear-to-r from-background/40 via-transparent to-background/40 py-6 md:border-x",
                className,
            )}
        >
            <div className="-translate-x-1/2 -top-px pointer-events-none absolute left-1/2 w-screen border-t" />

            <InfiniteSlider gap={100} reverse duration={30} durationOnHover={60}>
                {logos.map((logo) => (
                    <LogoImage key={logo.alt} logo={logo} />
                ))}
            </InfiniteSlider>

            <ProgressiveBlur
                blurIntensity={1}
                className="pointer-events-none absolute top-0 left-0 h-full w-30 md:w-40"
                direction="left"
            />
            <ProgressiveBlur
                blurIntensity={1}
                className="pointer-events-none absolute top-0 right-0 h-full w-30 md:w-40"
                direction="right"
            />

            <div className="-translate-x-1/2 -bottom-px pointer-events-none absolute left-1/2 w-screen border-b" />

            <PlusIcon
                className="top-[-12.5px] right-[-12.5px] absolute z-10 hidden size-6 md:block text-slate-800 dark:text-slate-300"
                strokeWidth={1}
            />
            <PlusIcon
                className="bottom-[-12.5px] left-[-12.5px] absolute z-10 hidden size-6 md:block text-slate-800 dark:text-slate-300"
                strokeWidth={1}
            />
        </div>
    );
});

BlurredMarquee.displayName = "BlurredMarquee";
export default BlurredMarquee;