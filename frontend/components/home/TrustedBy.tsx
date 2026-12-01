import { useTranslations } from "next-intl";
import BlurredMarquee from "../ui/Marquee";

const logos = [
    {
        src: "/bkash.svg",
        alt: "Bkash",
    },
    {
        src: "/pathao.svg",
        alt: "Pathao",
    },
    {
        src: "/steadfast.svg",
        alt: "Steadfast",
    },
    {
        src: "/meta.svg",
        alt: "Meta",
    },
    {
        src: "/visa.svg",
        alt: "Visa",
    },
    {
        src: "/mastercard.svg",
        alt: "Mastercard",
    },
];

export function TrustedBy() {
    const t = useTranslations("TrustedBy");

    return (
        <section className="main-layout py-8 md:py-12">
            <div className="mb-12 text-center">
                <h1 className="heading text-color mb-4">
                    {t.rich("heading", {
                        Anim: (chunks) => (
                            <span className="text-shimmer-orange-light dark:text-shimmer-orange-dark">
                                {chunks}
                            </span>
                        ),
                    })}
                </h1>
                <p className="para-color font-light text-sm md:text-[16px]">{t("subheading")}</p>
            </div>

            <BlurredMarquee logos={logos} />
        </section>
    );
}