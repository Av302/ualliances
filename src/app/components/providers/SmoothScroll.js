"use client";

import { useEffect } from "react";
import Lenis from "@studio-freight/lenis";

export default function SmoothScrollProvider({ children }) {
    useEffect(() => {
        const lenis = new Lenis({
            // 🧠 Core Feel
            duration: 1.2, // slightly longer = more premium, less twitchy
            easing: (t) => 1 - Math.pow(1 - t, 3), // smooth easeOutCubic

            // 🖱 Wheel & Touch
            smoothWheel: true,
            smoothTouch: false, // keep native feel on mobile (better UX)
            wheelMultiplier: 1.3, // reduces aggressive trackpad scroll
            touchMultiplier: 1.2,

            // 🧭 Direction
            direction: "vertical",
            gestureDirection: "vertical",

            // 🎯 Precision
            lerp: 0.08, // adds subtle interpolation for silk feel (pro touch)

            // ⚡ Performance
            infinite: false, // avoid unless you need looping scroll
            syncTouch: false,
        });

        function raf(time) {
            lenis.raf(time);
            requestAnimationFrame(raf);
        }

        requestAnimationFrame(raf);

        // Optional: sync with anchor links
        document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
            anchor.addEventListener("click", (e) => {
                e.preventDefault();
                const target = document.querySelector(anchor.getAttribute("href"));
                if (target) lenis.scrollTo(target);
            });
        });

        return () => {
            lenis.destroy();
        };
    }, []);

    return children;
}
