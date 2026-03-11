"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Container from "@ui/Container";
import RevealSection from "@ui/RevealSection";
import Typography from "@ui/Typography";

const values = [
    {
        image: "/images/whyChooseSection/image1.png",
        title: "Insurance-Only Focus",
        description:
            "We work exclusively with insurance agencies, ensuring deep industry expertise and operational accuracy.",
    },
    {
        image: "/images/whyChooseSection/image2.png",
        title: "Compliance First",
        description:
            "Data security, privacy, and regulatory compliance are built into every workflow we manage.",
    },
    {
        image: "/images/whyChooseSection/image3.png",
        title: "Operational Excellence",
        description:
            "Structured processes, QA reviews, and AMS proficiency reduce errors and improve turnaround times.",
    },
    {
        image: "/images/whyChooseSection/image4.png",
        title: "Scalable Support",
        description:
            "From one assistant to a full back-office team, we scale with your agency’s growth.",
    },
    {
        image: "/images/whyChooseSection/image5.png",
        title: "Accountability & Ownership",
        description:
            "Dedicated virtual assistants aligned with your workflows, KPIs, and service standards.",
    },
];

export default function CoreValue() {
    const scrollRef = useRef(null);
    const animationRef = useRef(null);
    const isPausedRef = useRef(false);
    const scrollPos = useRef(0);

    useEffect(() => {
        const container = scrollRef.current;
        if (!container) return;

        const speed = 0.5;

        const animate = () => {
            if (!isPausedRef.current) {
                scrollPos.current += speed;
                if (scrollPos.current >= container.scrollWidth / 2) {
                    scrollPos.current = 0;
                }
                container.scrollLeft = scrollPos.current;
            }
            animationRef.current = requestAnimationFrame(animate);
        };

        animationRef.current = requestAnimationFrame(animate);
        return () => cancelAnimationFrame(animationRef.current);
    }, []);

    const loopValues = [...values, ...values];

    return (
        <RevealSection>
            <section className="bg-solution-section py-8 sm:py-12 md:py-16 lg:py-20 overflow-hidden">
                <Container>
                    <div className="text-center mb-10 sm:mb-12 md:mb-16">
                        <Typography
                            variant="h2"
                            weight="bold"
                            className="text-primary mb-4"
                        >
                            Our Core Values
                        </Typography>
                        <Typography
                            variant="h5"
                            className="max-w-lg mx-auto"
                        >
                            Built exclusively for insurance agencies that demand
                            reliability, security, and scale.
                        </Typography>
                    </div>
                </Container>

                <Container>
                    <div
                        className="overflow-hidden"
                        style={{
                            maskImage:
                                "linear-gradient(to right, transparent 0%, black 30%, black 90%, transparent 100%)",
                            WebkitMaskImage:
                                "linear-gradient(to left, transparent 0%, black 30%, black 90%, transparent 100%)",
                        }}
                        onMouseEnter={() => { isPausedRef.current = true; }}
                        onMouseLeave={() => { isPausedRef.current = false; }}
                    >
                        <div
                            ref={scrollRef}
                            className="flex gap-6 sm:gap-8 md:gap-10 lg:gap-12 overflow-x-hidden no-scrollbar pb-4"
                        >
                            {loopValues.map((value, index) => (
                                <div
                                    key={index}
                                    className="flex flex-col items-center flex-shrink-0"
                                >
                                    <div className="w-[140px] h-[140px] sm:w-[160px] sm:h-[160px] md:w-[180px] md:h-[180px] lg:w-[200px] lg:h-[200px] rounded-full overflow-hidden mb-4 sm:mb-5 md:mb-6">
                                        <Image
                                            src={value.image}
                                            alt={value.title}
                                            width={200}
                                            height={200}
                                            className="w-full h-full object-cover"
                                        />
                                    </div>

                                    <Typography
                                        variant="h4"
                                        weight="bold"
                                        className="text-center mb-2"
                                    >
                                        {value.title}
                                    </Typography>

                                    <Typography
                                        variant="small"
                                        className="text-center leading-relaxed max-w-[180px] sm:max-w-[200px]"
                                    >
                                        {value.description}
                                    </Typography>
                                </div>
                            ))}
                        </div>
                    </div>
                </Container>
            </section>
        </RevealSection>
    );
}