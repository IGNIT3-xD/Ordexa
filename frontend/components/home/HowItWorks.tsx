import { useTranslations } from "next-intl";
import StackScroll, { StackCard } from "../ui/CardsReveal";

export const HowItWorks = () => {
    const t = useTranslations("HowItWorks");

    const cards: StackCard[] = [
        {
            title: t("steps.step1.title"),
            index: "01",
            lede: "Setup your catalog",
            body: t("steps.step1.description"),
            tone: "1",
        },
        {
            title: t("steps.step2.title"),
            index: "02",
            lede: "Reach your customers",
            body: t("steps.step2.description"),
            tone: "2",
        },
        {
            title: t("steps.step3.title"),
            index: "03",
            lede: "Protect your business",
            body: t("steps.step3.description"),
            tone: "3",
        },
        {
            title: t("steps.step4.title"),
            index: "04",
            lede: "Automate delivery",
            body: t("steps.step4.description"),
            tone: "4",
        },
        {
            title: t("steps.step5.title"),
            index: "05",
            lede: "Keep them updated",
            body: t("steps.step5.description"),
            tone: "5",
        },
    ];

    return (
        <section className="main-layout py-8 relative z-10">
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
                <p className="para-color font-inter font-light text-sm md:text-[16px]">
                    {t('subheading')}
                </p>
            </div>

            <StackScroll cards={cards} />
        </section>
    );
};