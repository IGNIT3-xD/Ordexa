import { useTranslations } from "next-intl";
import { LogoItem, LogoMarquee } from "../ui/LogoMarquee";

const ORDEXA_INTEGRATIONS: LogoItem[] = [
    {
        name: "bKash",
        logo: (
            <span className="flex items-center gap-2 text-lg font-bold tracking-tight text-zinc-800 dark:text-zinc-100">
                {/* bKash Origami Bird Mark */}
                <svg className="h-6 w-6 shrink-0" viewBox="0 0 24 24" fill="none">
                    <path d="M4 5.5L13.5 11L9.5 14.5L4 5.5Z" fill="#E2136E" />
                    <path d="M13.5 11L20 7.5L15.5 15.5L13.5 11Z" fill="#C40D5D" />
                    <path d="M9.5 14.5L15.5 15.5L11.5 19.5L9.5 14.5Z" fill="#F03E8B" />
                </svg>
                <span>
                    b<span className="text-[#E2136E]">Kash</span>
                </span>
            </span>
        ),
    },
    {
        name: "Pathao",
        logo: (
            <span className="flex items-center gap-2 text-lg font-extrabold tracking-tight text-zinc-800 dark:text-zinc-100">
                <span className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-[#E83330] text-xs font-black text-white shadow-xs">
                    P
                </span>
                <span>Pathao</span>
            </span>
        ),
    },
    {
        name: "Steadfast Courier",
        logo: (
            <span className="flex items-center gap-2 text-base font-bold tracking-tight text-zinc-800 dark:text-zinc-100">
                <svg className="h-6 w-6 shrink-0 text-[#00A88F]" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M3 7.5L12 3l9 4.5v9L12 21l-9-4.5v-9zm9 2.2L6.5 7 12 4.3 17.5 7 12 9.7zm-7 1.8v4.3l6 3v-4.3l-6-3zm14 0l-6 3v4.3l6-3v-4.3z" />
                </svg>
                <span className="leading-none">
                    Steadfast
                    <span className="ml-1 text-xs font-semibold text-[#00A88F]">Courier</span>
                </span>
            </span>
        ),
    },
    {
        name: "Meta",
        logo: (
            <span className="flex items-center gap-2 text-lg font-bold tracking-tight text-zinc-800 dark:text-zinc-100">
                <svg className="h-6 w-6 shrink-0 text-[#0081FB]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3">
                    <path d="M6.5 16.5C4.2 16.5 2.5 14.8 2.5 12.4C2.5 9.6 4.7 7.5 7.2 7.5C9.3 7.5 10.8 9 12 11C13.2 9 14.7 7.5 16.8 7.5C19.3 7.5 21.5 9.6 21.5 12.4C21.5 14.8 19.8 16.5 17.5 16.5C15.5 16.5 14 15.1 12 12.2C10 15.1 8.5 16.5 6.5 16.5Z" />
                </svg>
                <span>Meta</span>
            </span>
        ),
    },
    {
        name: "Facebook",
        logo: (
            <span className="flex items-center gap-2 text-lg font-bold tracking-tight text-zinc-800 dark:text-zinc-100">
                <svg className="h-6 w-6 shrink-0 text-[#1877F2]" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c5.05-.5 9-4.76 9-9.95z" />
                </svg>
                <span>Facebook</span>
            </span>
        ),
    },
    {
        name: "Visa",
        logo: (
            <span className="text-xl font-black italic tracking-wider text-[#1A1F71] dark:text-white">
                VISA
            </span>
        ),
    },
    {
        name: "Mastercard",
        logo: (
            <span className="flex items-center gap-2 text-base font-bold tracking-tight text-zinc-800 dark:text-zinc-100">
                <span className="relative flex items-center">
                    <span className="h-5 w-5 rounded-full bg-[#EB001B]" />
                    <span className="-ml-2 h-5 w-5 rounded-full bg-[#F79E1B]/90" />
                </span>
                <span>mastercard</span>
            </span>
        ),
    },
];
export function TrustedBy() {
    const t = useTranslations("TrustedBy");

    return (
        <section className="main-layout py-14">
            <div className="mb-8 text-center">
                <h1 className="heading text-color mb-4">
                    {t.rich("heading", {
                        Anim: (chunks) => (
                            <span className="text-shimmer-orange-light dark:text-shimmer-orange-dark">
                                {chunks}
                            </span>
                        ),
                    })}
                </h1>
                <p className="para-color font-light">{t("subheading")}</p>
            </div>

            <LogoMarquee items={ORDEXA_INTEGRATIONS} speed={25} />
        </section>
    );
}