"use client"

import { useTranslations } from "next-intl"
import { TiltCard } from "@/components/motion/tilt-card"
import { ProgressiveBlur } from '@/components/ui/Marquee'

const TESTIMONIAL_KEYS = ["t1", "t2", "t3", "t4", "t5"] as const

export const Testimonials = () => {
    const t = useTranslations("Testimonials")

    const cards = TESTIMONIAL_KEYS.map(key => (
        <TiltCard
            key={key}
            className="w-75 shrink-0 rounded-2xl border border-white/15 bg-white/10 p-6 shadow-[0_8px_32px_-16px_rgb(0_0_0/0.35)] backdrop-blur-md backdrop-saturate-150 ring-1 ring-white/20 before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-linear-to-r before:from-transparent before:via-white/30 before:to-transparent md:w-85 dark:border-white/5 dark:bg-background/30 dark:ring-white/5"
        >
            <div className="flex h-full min-h-65 flex-col">
                <div className="mb-3 flex gap-0.5" aria-label="5 out of 5 stars">
                    {[0, 1, 2, 3, 4].map(star => (
                        <span key={star} className="text-sm text-orange-500" aria-hidden="true">★</span>
                    ))}
                </div>

                <p className="flex-1 text-sm leading-relaxed para-color">
                    &ldquo;{t(`${key}.quote`)}&rdquo;
                </p>

                <div className="mt-5 border-t border-border/50 pt-4 dark:border-white/10">
                    <p className="font-raleway text-sm font-medium text-color">
                        {t(`${key}.name`)}
                    </p>
                    <p className="mt-0.5 text-xs para-color">
                        {t(`${key}.brand`)} · {t(`${key}.location`)}
                    </p>
                </div>
            </div>
        </TiltCard>
    ))

    return (
        <section className="overflow-hidden py-8 md:py-12">
            <div className="text-center">
                <h2 className="heading text-color mb-4">
                    {t.rich("heading", {
                        Anim: (chunks) => (
                            <span className="text-shimmer-orange-light dark:text-shimmer-orange-dark">
                                {chunks}
                            </span>
                        ),
                    })}
                </h2>
                <p className="para-color para">
                    {t('subheading')}
                </p>
            </div>

            <div className="group relative mt-8">
                <div
                    className="animate-marquee-ltr"
                    style={{ "--marquee-duration": "55s" } as React.CSSProperties}
                >
                    <div className="flex shrink-0 gap-6 pr-6">
                        {cards}
                    </div>
                    <div className="flex shrink-0 gap-6 pr-6" aria-hidden="true">
                        {cards}
                    </div>
                </div>

                <ProgressiveBlur
                    direction="left"
                    blurIntensity={1}
                    className="pointer-events-none absolute top-0 left-0 z-10 h-full w-24 md:w-30"
                />
                <ProgressiveBlur
                    direction="right"
                    blurIntensity={1}
                    className="pointer-events-none absolute top-0 right-0 z-10 h-full w-24 md:w-30"
                />
            </div>
        </section>
    )
}
