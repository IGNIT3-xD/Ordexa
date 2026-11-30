import Image from 'next/image';
import { InfiniteSlider } from '../ui/InfiniteSlider';
import { ProgressiveBlur } from '../ui/ProgressiveBlur';
import { useTranslations } from 'next-intl';

export type Logo = {
    src: string;
    alt: string;
}[];

const logos: Logo = [
    {
        src: "/steadfast.png",
        alt: "Steadfast Courier Logo",
    },
    {
        src: "/pathao.svg",
        alt: "Pathao Logo",
    },
    {
        src: "/meta.svg",
        alt: "Meta Logo",
    },
    {
        src: "/bkash.png",
        alt: "Bkash Logo",
    }
]

export function TrustedBy() {
    const t = useTranslations('TrustedBy');

    return (
        <section className='py-14 main-layout'>
            <div className='text-center mb-8'>
                <h1 className='heading text-color mb-4'>{t.rich('heading', {
                    Anim: (chunks) => (
                        <span className="text-shimmer-orange-light dark:text-shimmer-orange-dark">
                            {chunks}
                        </span>
                    )
                })}</h1>
                <p className='para-color font-light'>{t('subheading')}</p>
            </div>
            <div className={`relative main-layout py-4 md:border-x overflow-hidden border border-black/15 dark:border-white/10`}>
                <div className="-translate-x-1/2 -top-px pointer-events-none absolute left-1/2 w-screen" />
                <InfiniteSlider gap={60} reverse speed={40} speedOnHover={80}>
                    {logos.map((logo) => (
                        <div key={`logo-${logo.alt}`} className="flex items-center justify-center px-3">
                            <Image
                                alt={logo.alt}
                                height={64}
                                width={64}
                                className={`pointer-events-none select-none opacity-75 hover:opacity-100 transition-opacity`}
                                loading="lazy"
                                src={logo.src}
                            />
                        </div>
                    ))}
                </InfiniteSlider>

                <ProgressiveBlur
                    blurIntensity={1}
                    className="pointer-events-none absolute top-0 left-0 h-full w-30 sm:w-40"
                    direction="left"
                />
                <ProgressiveBlur
                    blurIntensity={1}
                    className="pointer-events-none absolute top-0 right-0 h-full w-30 sm:w-40"
                    direction="right"
                />

                <div className="-translate-x-1/2 -bottom-px pointer-events-none absolute left-1/2 w-screen border-b border-slate-200/80" />
            </div>
        </section>
    );
}