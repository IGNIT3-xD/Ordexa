"use client"
import { useTranslations } from "next-intl";
import {
    AiSecurity01Icon,
    BoxesIcon,
    BubbleChatDoneIcon,
    DeliveryTracking01Icon,
} from "@hugeicons/core-free-icons";
import ReflectiveCard from "../ui/ReflectiveCard";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

const FEATURES = [
    { key: "fraud", icon: AiSecurity01Icon },
    { key: "courier", icon: DeliveryTracking01Icon },
    { key: "messenger", icon: BubbleChatDoneIcon },
    { key: "inventory", icon: BoxesIcon },
] as const;

export const Features = () => {
    const t = useTranslations("Features");
    const { resolvedTheme } = useTheme()

    const [mounted, setMounted] = useState(false)

    useEffect(() => setMounted(true), [])

    const isDark = mounted ? resolvedTheme === "dark" : true;

    return (
        <section className="main-layout py-8 md:py-12">
            <div className="text-center mb-8">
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

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {FEATURES.map(({ key, icon }) => (
                    <ReflectiveCard
                        key={key}
                        name={t(`${key}.title`)}
                        role={t(`${key}.description`)}
                        icon={icon}
                        webcam={false}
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
                        width="100%"
                        height={280}
                        enableTilt
                        intro={false}
                        theme={isDark ? "dark" : "light"}
                    />
                ))}
            </div>
        </section>
    )
}
