"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

export type Tone = "1" | "2" | "3" | "4" | "5";

export type StackCard = {
    title: string;
    index: string;
    lede: string;
    body: string;
    tone: Tone;
};

type Props = {
    cards: StackCard[];
};

const PEEK = 24;
const SCALE_STEP = 0.04;

const toneClasses = {
    "1": "bg-[#f4f4f5] text-[#18181b] dark:bg-[#18181b] dark:text-white border border-black/5 dark:border-white/10",
    "2": "bg-[#fff7ed] text-[#18181b] dark:bg-[#1c1005] dark:text-white border border-orange-500/20 dark:border-orange-500/30",
    "3": "bg-[#f4f4f5] text-[#18181b] dark:bg-[#18181b] dark:text-white border border-black/5 dark:border-white/10",
    "4": "bg-white text-[#18181b] dark:bg-[#121212] dark:text-white border border-black/5 dark:border-white/10",
    "5": "bg-[#f4f4f5] text-[#18181b] dark:bg-[#18181b] dark:text-white border border-black/5 dark:border-white/10",
};

export default function StackScroll({ cards }: Props) {
    const rootRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        gsap.registerPlugin(ScrollTrigger);

        const lenis = new Lenis({
            duration: 1.15,
            easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
            smoothWheel: true,
        });
        lenis.on("scroll", ScrollTrigger.update);
        const rafFn = (time: number) => lenis.raf(time * 1000);
        gsap.ticker.add(rafFn);
        gsap.ticker.lagSmoothing(0);

        const cardEls = gsap.utils.toArray<HTMLElement>(rootRef.current?.querySelectorAll(".ss-card") ?? []);
        if (!cardEls.length) return;

        const stackPose = (index: number) => ({
            y: index * PEEK,
            scale: 1 - index * SCALE_STEP,
        });

        /* 1. Initial state */
        cardEls.forEach((card, i) => {
            gsap.set(card, {
                zIndex: cardEls.length - i,
                y: "15vh",
                scale: (1 - i * SCALE_STEP) * 0.85,
                opacity: 0,
                rotate: 0,
                transformOrigin: "50% 0%",
            });
        });

        /* 2. Entrance Reveal */
        gsap.fromTo(cardEls,
            { opacity: 0, y: "15vh" },
            {
                opacity: 1,
                y: "0vh",
                stagger: 0.05,
                ease: "power2.out",
                scrollTrigger: {
                    trigger: "#ss-stack",
                    start: "top bottom",
                    end: "top 60%",
                    scrub: 1,
                }
            }
        );

        /* 3. Master pinned timeline */
        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: "#ss-stack",
                start: "top 20%",
                // 🚨 Reduced the scroll length to be snappier
                end: () => `+=${cardEls.length * window.innerHeight * 0.4}`,
                pin: true,
                pinSpacing: true, // 🚨 CRITICAL: Removes the huge gap after the animation
                scrub: true,
                invalidateOnRefresh: true,
            },
        });

        /* Phase 1 */
        cardEls.forEach((card, i) => {
            tl.to(card, {
                ...stackPose(i),
                ease: "power3.out",
                duration: 1.35
            }, i * 0.06);
        });
        // 🚨 Removed empty tween to prevent dead scrolling

        /* Phase 2 */
        const flyAt = tl.duration();
        const flying = cardEls.slice(0, -1);

        flying.forEach((card, i) => {
            const time = flyAt + i;
            const behind = cardEls.slice(i + 1);

            tl.to(card, {
                y: () => -window.innerHeight * 1.15,
                rotate: -15,
                scale: 0.94,
                opacity: 0,
                ease: "none",
                duration: 1,
            }, time);

            tl.to(behind, {
                y: (index: number) => stackPose(index).y,
                scale: (index: number) => stackPose(index).scale,
                ease: "none",
                duration: 1,
            }, time);
        });
        // 🚨 Removed empty tween to prevent dead scrolling

        const onResize = () => ScrollTrigger.refresh();
        window.addEventListener("resize", onResize);

        return () => {
            window.removeEventListener("resize", onResize);
            gsap.ticker.remove(rafFn);
            lenis.destroy();
            ScrollTrigger.getAll().forEach((st) => st.kill());
            tl.kill();
        };
    }, [cards]);

    return (
        <div ref={rootRef} className="w-full">
            <section
                id="ss-stack"
                className="relative w-ful flex justify-center overflow-hidden"
            >
                <div className="relative w-full max-w-4xl mx-auto px-6">
                    <div className="relative w-full h-80 md:h-95">
                        {cards.map((c, i) => (
                            <article
                                className={`ss-card absolute inset-0 flex flex-col justify-center p-10 md:p-14 rounded-[2rem] shadow-[0_20px_50px_-12px_rgba(0,0,0,0.1)] dark:shadow-[0_20px_50px_-12px_rgba(0,0,0,0.5)] will-change-transform overflow-hidden ${toneClasses[c.tone]}`}
                                key={i}
                            >
                                <span className="absolute -top-12 -right-4 font-raleway text-[160px] md:text-[220px] font-bold leading-none opacity-[0.03] dark:opacity-[0.05] pointer-events-none select-none">
                                    {c.index}
                                </span>

                                <div className="relative z-10 max-w-sm md:max-w-md">
                                    <div className="flex items-center gap-3 mb-4">
                                        <span className="h-px w-8 bg-orange-500"></span>
                                        <span className="font-inter text-xs font-bold tracking-widest uppercase text-orange-500">
                                            Step {c.index}
                                        </span>
                                    </div>
                                    <h3 className="font-raleway text-2xl md:text-4xl font-semibold leading-tight tracking-tight mb-3">
                                        {c.title}
                                    </h3>
                                    <p className="font-inter text-sm md:text-base leading-relaxed opacity-70">
                                        {c.body}
                                    </p>
                                </div>
                            </article>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}