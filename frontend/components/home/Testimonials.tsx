"use client"

import { useTranslations } from "next-intl"
import { useTheme } from "next-themes"
import { useEffect, useState } from "react"
import TestimonialsReflectiveCard from '@/components/ui/TestimonialCard'

const TESTIMONIAL_KEYS = ["t1", "t2", "t3", "t4", "t5"] as const

export const Testimonials = () => {
    const t = useTranslations("Testimonials")
    const { resolvedTheme } = useTheme()
    const [mounted, setMounted] = useState(false)

    useEffect(() => setMounted(true), [])

    const isDark = mounted ? resolvedTheme !== "light" : true

    const makeCard = (key: string, webgl: boolean) => (
        <TestimonialsReflectiveCard
            key={key}
            quote={t(`${key}.quote`)}
            name={t(`${key}.name`)}
            role={t(`${key}.brand`)}
            location={t(`${key}.location`)}
            webcam={false}
            enableWebGL={webgl}
            tint={isDark ? "#322F3C" : "#ffffff"}
            metalness={0.7}
            roughness={0.3}
            blurStrength={6}
            shine={0.7}
            glare={0.5}
            grayscale={1}
            warp={0.6}
            warpScale={1}
            bevel={2}
            tiltStrength={12}
            radius={16}
            width={320}
            height={380}
            enableTilt={webgl}
            intro={false}
            theme={isDark ? "dark" : "light"}
        />
    )

    const primaryCards = TESTIMONIAL_KEYS.map(key => makeCard(key, true))
    const duplicateCards = TESTIMONIAL_KEYS.map(key => makeCard(key, false))

    return (
        <section className="overflow-hidden py-8 md:py-12">
            <div className="text-center main-layout">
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

            <div className="group mt-8">
                <div
                    className="animate-marquee-ltr"
                    style={{ "--marquee-duration": "55s" } as React.CSSProperties}
                >
                    <div className="flex shrink-0 gap-6 pr-6">
                        {primaryCards}
                    </div>
                    <div className="flex shrink-0 gap-6 pr-6" aria-hidden="true">
                        {duplicateCards}
                    </div>
                </div>
            </div>
        </section>
    )
}
