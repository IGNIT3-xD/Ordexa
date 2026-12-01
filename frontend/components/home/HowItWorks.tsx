import { useTranslations } from "next-intl";
import StackScroll from "../ui/CardsReveal";

export const HowItWorks = () => {
    const t = useTranslations("HowItWorks")

    return (
        <section className="main-layout py-8 md:py-12">
            <div className="text-center mb-4">
                <h1 className="heading text-color mb-4">
                    {t.rich("heading", {
                        Anim: (chunks) => (
                            <span className="text-shimmer-orange-light dark:text-shimmer-orange-dark">
                                {chunks}
                            </span>
                        ),
                    })}
                </h1>
                <p className="para-color font-light text-sm md:text-[16px]">{t('subheading')}</p>
            </div>

            <StackScroll />
        </section>
    );
};