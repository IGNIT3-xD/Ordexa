import { useTranslations } from "next-intl";
import { FeatureCard } from "../ui/FeatureCard";

export const Features = () => {
    const t = useTranslations("Features");

    return (
        <section className="main-layout py-8 md:py-12 border">
            <div className="text-center mb-4">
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

            <FeatureCard cards={[]} />
        </section>
    )
}
