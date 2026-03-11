"use client";

import Lottie from "lottie-react";
import { useRef, useEffect } from "react";

export default function LottiePlayer({
    animationData,
    loop = true,
    autoplay = true,
    className = "",
    pauseOnHover = false,
}) {
    const lottieRef = useRef();

    // Pause on hover (optional UX polish)
    useEffect(() => {
        if (!pauseOnHover || !lottieRef.current) return;

        const el = lottieRef.current;
        const container = el?.container;

        if (!container) return;

        const handleMouseEnter = () => el.pause();
        const handleMouseLeave = () => el.play();

        container.addEventListener("mouseenter", handleMouseEnter);
        container.addEventListener("mouseleave", handleMouseLeave);

        return () => {
            container.removeEventListener("mouseenter", handleMouseEnter);
            container.removeEventListener("mouseleave", handleMouseLeave);
        };
    }, [pauseOnHover]);

    return (
        <div className={className}>
            <Lottie
                lottieRef={lottieRef}
                animationData={animationData}
                loop={loop}
                autoplay={autoplay}
            />
        </div>
    );
}