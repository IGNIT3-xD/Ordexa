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
    ctaLabel: string;
    ctaHref: string;
    image: string;
    imageAlt?: string;
    tone: Tone;
};

type Props = {
    sectionTitle?: string;
    cards?: StackCard[];
};

const DEFAULT_CARDS: StackCard[] = [
    {
        title: "Fable", index: "01", lede: "A brand book for a slow-fashion label based in Kyoto.",
        body: "Editorial identity, print system, and a season one lookbook — built for a label that ships four collections a year and takes its time between them.",
        ctaLabel: "View the case", ctaHref: "#",
        image: "https://i.pinimg.com/1200x/c6/55/aa/c655aa60b6f4ddabf2bf277d43c1a0f6.jpg", tone: "1"
    },
    {
        title: "Contour", index: "02", lede: "Motion identity for an eyewear studio.",
        body: "A logotype that opens, closes, and folds like a pair of frames — plus the motion kit for social, retail screens, and short films.",
        ctaLabel: "See the loops", ctaHref: "#",
        image: "https://i.pinimg.com/736x/cd/31/03/cd31039a8e616b2cd2dae9bda9be4160.jpg", tone: "2"
    },
    {
        title: "Ember", index: "03", lede: "Packaging and print for a natural incense line.",
        body: "Six scents, six labels, one folded card that opens into a burn guide. All screen-printed on uncoated stock — the ink smells almost as good as the box.",
        ctaLabel: "Read the case", ctaHref: "#",
        image: "https://i.pinimg.com/736x/d6/d3/c9/d6d3c9cdf076cbfe41366bc5ee34f1ec.jpg", tone: "3"
    },
    {
        title: "Halo", index: "04", lede: "Art direction for a jewelry season.",
        body: "Twenty-four pieces, four sittings, one lookbook — shot in raking daylight across a single week in early spring. Prop-free, colour-graded warm.",
        ctaLabel: "Browse the book", ctaHref: "#",
        image: "https://i.pinimg.com/736x/f3/a6/86/f3a686ce4bc1941f5559a17dafbc17c9.jpg", tone: "4"
    },
    {
        title: "Bloom", index: "05", lede: "Editorial layout for a print quarterly.",
        body: "Issue No. 07 — a 148-page magazine on slow craft, printed once a season on a single Heidelberg. We handle every stage from grid to bindery brief.",
        ctaLabel: "Read Issue 07", ctaHref: "#",
        image: "https://i.pinimg.com/1200x/6e/6e/2f/6e6e2fcce0e3c824f254ed8f9f7cbacd.jpg", tone: "5"
    },
];

const PEEK = 42;
const SCALE_STEP = 0.045;

const toneClasses = {
    "1": "bg-[#d6ef4a] text-[#141414]",
    "2": "bg-[#f4f4f2] text-[#141414]",
    "3": "bg-[#6db5a8] text-[#141414]",
    "4": "bg-[#e8d5c4] text-[#141414]",
    "5": "bg-[#c8b8e8] text-[#141414]",
};

export default function StackScroll({
    cards = DEFAULT_CARDS,
}: Props) {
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

        /* 1. Initial state — pushed down and hidden */
        cardEls.forEach((card, i) => {
            gsap.set(card, {
                zIndex: cardEls.length - i,
                y: "15vh", // Reduced starting offset to close the gap faster
                scale: (1 - i * SCALE_STEP) * 0.85,
                opacity: 0,
                rotate: 0,
                transformOrigin: "50% 0%",
            });
        });

        /* 2. Entrance Reveal — Scrubbed directly with the page scroll */
        // This fills the gap and makes the cards visible BEFORE the section pins.
        gsap.fromTo(cardEls,
            { opacity: 0, y: "15vh" },
            {
                opacity: 1,
                y: "0vh", // Resting at center instead of pushed down by 10vh
                stagger: 0.05,
                ease: "power2.out",
                scrollTrigger: {
                    trigger: "#ss-stack",
                    start: "top bottom", // Starts as soon as the section enters viewport
                    end: "top 30%",      // Fully visible by the time section is 30% up the screen
                    scrub: 1,            // Smooth scrubbing effect
                }
            }
        );

        /* 3. Master pinned timeline for Stacking & Fly-out */
        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: "#ss-stack",
                start: "top top", // Pinning starts when section hits top
                end: () => `+=${cardEls.length * window.innerHeight}`,
                pin: true,
                scrub: true,
                invalidateOnRefresh: true,
            },
        });

        /* Phase 1 — cards slide up into their stack positions */
        cardEls.forEach((card, i) => {
            tl.to(card, {
                ...stackPose(i),
                ease: "power3.out",
                duration: 1.35
            }, i * 0.06);
        });
        tl.to({}, { duration: 0.35 });

        /* Phase 2 — each front card flies out; cards behind advance */
        const flyAt = tl.duration();
        const flying = cardEls.slice(0, -1);

        flying.forEach((card, i) => {
            const time = flyAt + i;
            const behind = cardEls.slice(i + 1);

            tl.to(card, {
                y: () => -window.innerHeight * 1.15,
                rotate: -25,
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
        tl.to({}, { duration: 0.4 });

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
            <style>{`
                @import url('https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=DM+Sans:ital,opsz,wght@0,9..40,100..1000;1,9..40,100..1000&display=swap');
                
                .font-instrument { font-family: "Instrument Serif", serif; }
                .font-dm-sans { font-family: "DM Sans", system-ui, sans-serif; }
                
                @keyframes ss-kenburns {
                    from { transform: scale(1); }
                    to   { transform: scale(1.08); }
                }
            `}</style>

            <section
                id="ss-stack"
                className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden w-full font-dm-sans"
            >
                <div className="relative w-full max-w-5xl mx-auto flex-1 flex items-center justify-center">
                    {/* Removed max-h-135 to let cards be taller on large screens */}
                    <div className="relative w-full h-[70vh] md:h-[80vh]">
                        {cards.map((c, i) => (
                            <article
                                className={`ss-card absolute inset-0 grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 p-4 md:p-8 rounded-sm shadow-2xl will-change-transform overflow-hidden ${toneClasses[c.tone]}`}
                                key={i}
                            >
                                {/* Content */}
                                <div className="flex flex-col min-w-0 justify-between">
                                    <div>
                                        <div className="flex justify-between items-start gap-4 mb-2">
                                            <h3 className="font-instrument text-4xl md:text-5xl lg:text-6xl leading-none tracking-tight m-0">
                                                {c.title}
                                            </h3>
                                            <span className="font-instrument text-2xl md:text-3xl lg:text-4xl opacity-35 leading-none shrink-0">
                                                {c.index}
                                            </span>
                                        </div>
                                        <p className="text-sm md:text-base leading-snug max-w-sm opacity-75 m-0 mt-2">
                                            {c.lede}
                                        </p>
                                        <p className="text-xs md:text-sm leading-relaxed max-w-md opacity-85 mt-4 mb-4">
                                            {c.body}
                                        </p>
                                    </div>

                                    <a
                                        className="inline-flex items-center gap-3 self-start bg-neutral-900 text-white no-underline text-sm py-1.5 pl-4 pr-1.5 transition-transform hover:-translate-y-0.5"
                                        href={c.ctaHref}
                                    >
                                        {c.ctaLabel}
                                        <span className="grid place-items-center w-7 h-7 bg-[#d6ef4a] text-neutral-900 text-sm" aria-hidden="true">
                                            →
                                        </span>
                                    </a>
                                </div>

                                {/* Media */}
                                <div className="relative min-h-0 flex justify-end items-stretch w-full h-full order-first md:order-last">
                                    <div className="w-full h-full overflow-hidden bg-neutral-800 shadow-md">
                                        <img
                                            src={c.image}
                                            alt={c.imageAlt ?? c.title}
                                            referrerPolicy="no-referrer"
                                            className="w-full h-full object-cover object-center block animate-[ss-kenburns_12s_ease-in-out_infinite_alternate]"
                                        />
                                    </div>
                                </div>
                            </article>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}