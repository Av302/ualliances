"use client";

import { useRef, useState } from "react";
import { useMotionValue, useAnimationFrame, motion } from "framer-motion";
import Typography from "@ui/Typography";

export default function InfiniteLogoScroll({ logos, isWhite = false }) {
    const x = useMotionValue(0);
    const containerRef = useRef(null);
    const contentRef = useRef(null);
    const [isPaused, setIsPaused] = useState(false);

    // duplicated twice to ensure enough coverage for circular reset
    const duplicatedLogos = [...logos, ...logos, ...logos, ...logos];

    // speed = px per second
    const SPEED = 50;

    const fadeLeft = isWhite ? "edge-fade-left-white" : "edge-fade-left";
    const fadeRight = isWhite ? "edge-fade-right-white" : "edge-fade-right";

    useAnimationFrame((t, delta) => {
        if (isPaused) return;

        const moveBy = (delta / 1000) * SPEED;
        x.set(x.get() - moveBy);

        if (contentRef.current) {
            const contentWidth = contentRef.current.offsetWidth / 4; // one full cycle width
            if (Math.abs(x.get()) >= contentWidth) {
                x.set(x.get() + contentWidth);
            }
        }
    });

    return (
        <div
            ref={containerRef}
            className="mb-12 md:mb-16 overflow-hidden relative"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
        >
            {/* Edge Fades & Blur */}
            <div className={`${fadeLeft} absolute left-0 top-0 bottom-0 w-16 z-10 pointer-events-none backdrop-blur-[1px]`} />
            <div className={`${fadeRight} absolute right-0 top-0 bottom-0 w-16 z-10 pointer-events-none backdrop-blur-[1px]`} />

            <motion.div
                ref={contentRef}
                style={{ x }}
                className="flex gap-12 md:gap-20 items-center w-max"
            >
                {duplicatedLogos.map((logo, index) => (
                    <motion.div
                        key={index}
                        whileHover={{ scale: 1.1 }}
                        className="cursor-pointer flex-shrink-0 relative pb-3 group"
                    >
                        <Typography
                            as={motion.span}
                            variant="h3"
                            weight="normal"
                            className="whitespace-nowrap transition-all duration-300"
                            style={logo.style}
                        >
                            {logo.prefix && <span className="mr-1">{logo.prefix}</span>}
                            {logo.name}
                        </Typography>

                        <motion.div
                            initial={{ opacity: 0, scaleX: 0 }}
                            whileHover={{ opacity: 1, scaleX: 1 }}
                            transition={{ duration: 0.3 }}
                            className="absolute bottom-0 left-1/2 -translate-x-1/2 w-10 h-1 bg-brand rounded-full shadow-md"
                        />
                    </motion.div>
                ))}
            </motion.div>
        </div>
    );
}
