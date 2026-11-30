import LightRays from '@/components/ui/LightRays';

export default function HomeLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="relative min-h-screen w-full overflow-hidden">
            <div className="fixed inset-0 z-0 pointer-events-none">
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

            <div className="relative z-10">
                {children}
            </div>
        </div>
    );
}