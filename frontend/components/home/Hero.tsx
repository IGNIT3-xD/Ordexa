import { useTranslations } from 'next-intl';
import LightRays from '../ui/LightRays';
import { Button } from '../ui/button';
import PrimaryButton from '../shared/PrimaryButton';
import SecondaryButton from '../shared/SecondaryButton';

export const Hero = () => {
    const t = useTranslations('Hero');

    return (
        <section className="relative isolate min-h-screen w-full overflow-hidden flex flex-col justify-end py-8">
            {/* LightRays Background */}
            <div className="absolute inset-0 z-0 pointer-events-none">
                <LightRays
                    raysOrigin="top-left"
                    raysColor="#FFE6A6"
                    raysSpeed={1}
                    lightSpread={0.5}
                    rayLength={3}
                    glow={0.4}
                    haze={0.25}
                    followMouse
                    mouseInfluence={0.1}
                    rayDensity={1}
                    tilt={0}
                    raySharpness={0.5}
                    atmosphere={1}
                    intensity={1}
                    fadeDistance={1}
                    saturation={1}
                    noiseAmount={0}
                    distortion={0}
                    pulsating={false}
                    cursorShadow
                    clickPulse
                    intro
                    lightMode={false}
                />
            </div>

            <div className="relative z-10 text-left main-layout">
                <h1 className="font-raleway font-medium text-3xl md:text-4xl lg:text-[42px] text-color mb-5 text-balance leading-[1.2]">
                    {t('title1')}<br />{t('title2')}<br />
                    {t.rich('title3', {
                        Anim: (chunks) => (
                            <span className="text-shimmer-orange-light dark:text-shimmer-orange-dark">
                                {chunks}
                            </span>
                        )
                    })}
                </h1>

                <p className="para-color font-light max-w-2xl mb-5 leading-relaxed">
                    {t('subtitle')}
                </p>

                <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
                    <PrimaryButton btnText={t('btnPrimary')} href="/register" />
                    <SecondaryButton btnText={t('btnSecondary')} href="/login" />
                </div>

                {t.has('trustText') && (
                    <p className="font-light mt-5 text-sm para-color">
                        {t('trustText')}
                    </p>
                )}
            </div>
        </section>
    );
};