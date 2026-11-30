"use client";

import { useState, useEffect } from "react";
import { useLocale } from "next-intl";
import { useTheme } from "next-themes";
import { Code2, Menu, X } from "lucide-react";

import GooeyNav from "../ui/GooeyNav";
import { ThemeToggle } from "../ui/ThemeToggle";
import { LocaleSwitcher } from "../ui/LocaleSwitcher";
import Link from "next/link";

const NAV_LABELS = {
    en: ["Home", "About", "Skills", "Projects", "Contact"],
    bn: ["হোম", "সম্পর্কে", "দক্ষতা", "প্রজেক্ট", "যোগাযোগ"],
};

const SECTIONS = ["hero", "about", "skills", "projects", "contact"];

export function Navbar() {
    const locale = useLocale();
    const { resolvedTheme } = useTheme();

    const [mounted, setMounted] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => setMounted(true), []);
    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 16);
        };

        handleScroll();
        window.addEventListener("scroll", handleScroll, { passive: true });
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const labels =
        NAV_LABELS[locale as keyof typeof NAV_LABELS] ?? NAV_LABELS.en;

    const items = SECTIONS.map((section, index) => ({
        label: labels[index],
        href: `/${locale}#${section}`,
    }));

    return (
        <header
            className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${scrolled
                ? "bg-background/10 py-4 backdrop-blur-md"
                : "bg-transparent py-5"
                }`}
        >
            <nav className="mx-auto flex w-full main-layout items-center justify-between">
                {/* Logo */}
                <Link
                    href={`/${locale}`}
                    aria-label="Go to homepage"
                    className="flex items-center gap-2 text-foreground"
                >
                    <Code2 size={25} strokeWidth={2.2} color="#FF6900" />
                    <span className="text-sm font-bold font-raleway tracking-tight">
                        Ordexa
                    </span>
                </Link>

                {/* Desktop Navigation */}
                <div className="hidden md:flex items-center justify-center shadow-2xs rounded-full">
                    <GooeyNav
                        items={items}
                        initialActiveIndex={0}
                        theme={
                            mounted && resolvedTheme === "light" ? "light" : "dark"
                        }
                        color="#FF6900"
                        size="sm"
                        frame
                        particleCount={15}
                        spread={56}
                        animationTime={600}
                        timeVariance={300}
                        gooeyness={0.5}
                        wobble={0.5}
                        hoverEffect
                    />
                </div>

                {/* Desktop Actions */}
                <div className="hidden md:flex items-center gap-2">
                    <ThemeToggle />
                    <LocaleSwitcher />
                </div>

                {/* Mobile Hamburger */}
                <button
                    type="button"
                    onClick={() => setMenuOpen((prev) => !prev)}
                    aria-label={menuOpen ? "Close menu" : "Open menu"}
                    aria-expanded={menuOpen}
                    aria-controls="mobile-navigation"
                    className="flex size-10 items-center justify-center rounded-full border border-border bg-background/80 text-foreground backdrop-blur-md transition-colors hover:bg-muted md:hidden"
                >
                    {menuOpen ? <X size={21} /> : <Menu size={21} />}
                </button>
            </nav>

            {/* Mobile Dropdown */}
            <div
                id="mobile-navigation"
                className={`absolute left-5 right-5 top-[calc(100%+4px)] origin-top rounded-2xl border border-border bg-background/80 p-5 shadow-xl backdrop-blur-2xl transition-all duration-300 md:hidden ${menuOpen
                    ? "visible translate-y-0 scale-100 opacity-100"
                    : "invisible -translate-y-2 scale-95 opacity-0"
                    }`}
            >
                <div className="flex flex-col gap-1">
                    {items.map((item, index) => (
                        <Link
                            key={item.href}
                            href={item.href}
                            onClick={() => setMenuOpen(false)}
                            className="rounded-xl px-4 py-3 text-sm font-medium text-foreground transition-colors hover:bg-muted"
                        >
                            {item.label}
                        </Link>
                    ))}
                </div>

                <div className="my-4 border-t border-border" />

                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <ThemeToggle />
                        <LocaleSwitcher />
                    </div>
                </div>
            </div>
        </header>
    );
}
