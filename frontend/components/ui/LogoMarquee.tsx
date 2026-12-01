import React from "react";
import { ProgressiveBlur } from "@/components/ui/ProgressiveBlur";

export interface LogoItem {
    name: string;
    logo: React.ReactNode;
    href?: string;
}

interface LogoMarqueeProps {
    items: LogoItem[];
    /** Duration in seconds for one full loop */
    speed?: number;
    blurLayers?: number;
    blurIntensity?: number;
    className?: string;
}

export function LogoMarquee({
    items,
    speed = 32,
    blurLayers = 5,
    blurIntensity = 1.2,
    className = "",
}: LogoMarqueeProps) {
    return (
        <div className={`w-full ${className}`}>
            <div
                className={[
                    "group relative main-layout backdrop-blur-md overflow-hidden rounded-sm py-6 transition-colors duration-300",
                    "border border-black/10",
                    "dark:border-white/12 dark:bg-transparent",
                ].join(" ")}
                style={{ "--marquee-duration": `${speed}s` } as React.CSSProperties}
            >
                {/* Left Progressive Blur (No tint) */}
                <ProgressiveBlur
                    direction="left"
                    blurLayers={blurLayers}
                    blurIntensity={blurIntensity}
                />

                {/* Right Progressive Blur (No tint) */}
                <ProgressiveBlur
                    direction="right"
                    blurLayers={blurLayers}
                    blurIntensity={blurIntensity}
                />

                {/* Seamless Infinite Track (Left -> Right) */}
                <div className="animate-marquee-ltr">
                    {[0, 1].map((trackIndex) => (
                        <div
                            key={trackIndex}
                            aria-hidden={trackIndex === 1}
                            className="flex shrink-0 items-center gap-12 pr-12 sm:gap-26 sm:pr-16"
                        >
                            {items.map((item) => {
                                const content = (
                                    <div className="flex items-center justify-center opacity-85 transition-all duration-300 hover:scale-105 hover:opacity-100">
                                        {item.logo}
                                    </div>
                                );

                                return item.href ? (
                                    <a
                                        key={`${trackIndex}-${item.name}`}
                                        href={item.href}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        tabIndex={trackIndex === 1 ? -1 : 0}
                                        aria-label={item.name}
                                        className="rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500/70"
                                    >
                                        {content}
                                    </a>
                                ) : (
                                    <div key={`${trackIndex}-${item.name}`}>{content}</div>
                                );
                            })}
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}