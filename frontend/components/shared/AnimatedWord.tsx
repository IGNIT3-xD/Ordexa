"use client"
import { useEffect, useRef, useState } from "react";
import TechText from "../ui/TechText";

const AnimatedWord = ({ text, color }: { text: string; color?: string }) => {
    const containerRef = useRef<HTMLSpanElement>(null);
    const [fontSize, setFontSize] = useState(48);

    useEffect(() => {
        if (!containerRef.current) return;

        const updateSize = () => {
            const parent = containerRef.current?.parentElement;
            if (parent) {
                const size = parseFloat(window.getComputedStyle(parent).fontSize);
                setFontSize(size);
            }
        };

        updateSize();
        window.addEventListener('resize', updateSize);
        return () => window.removeEventListener('resize', updateSize);
    }, []);

    return (
        <span
            ref={containerRef}
            className="inline-block relative align-baseline mx-1"
            style={{
                height: '1.6em',
                width: 'max-content',
                lineHeight: 1,
                verticalAlign: 'baseline',
                transform: 'translateY(0.12em)',
            }}
        >
            <TechText
                text={text}
                fontWeight={500}
                fontSize={fontSize}
                reveal="letter"
                dashLength={4}
                dashGap={2}
                specks={15}
                intro="assemble"
                introDuration={2}
                clickKick
                guides={false}
                color={color || "currentColor"}
                accentColor={color || "currentColor"}
                reach={200}
                softness={0.7}
                lineStyle="dashed"
                strokeWidth={1.5}
                speed={1}
                bounce={0.4}
                selection
                labels={false}
                align="left"
                draggable
                sweep
                letterSpacing={-0.05}
            />
        </span>
    );
};

export default AnimatedWord;
