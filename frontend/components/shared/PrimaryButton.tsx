"use client"

import SpecularButton from "../ui/SpecularButton"
import { useTheme } from "next-themes"
import { useEffect, useState } from "react"

interface PrimaryButtonProps {
    btnText: string
    href?: string
}

export default function PrimaryButton({ btnText, href }: PrimaryButtonProps) {
    const { resolvedTheme } = useTheme()
    const [mounted, setMounted] = useState(false)

    useEffect(() => setMounted(true), [])

    const isDark = mounted ? resolvedTheme === "dark" : true;

    return (
        <div>
            <SpecularButton
                href={href}
                size="sm"
                radius={20}
                tint="#FF6900"
                tintOpacity={1}
                textColor="#ffffff"
                lineColor="#FFF"
                baseColor="#FF6900"
                intensity={1}
                idleIntensity={0.35}
                shineSize={10}
                shineFade={34}
                thickness={1.2}
                glow={1}
                followMouse
                proximity={250}
                className="font-raleway"
            >
                {btnText}
            </SpecularButton>
        </div>
    )
}