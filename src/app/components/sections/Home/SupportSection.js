'use client';

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useSpring, useScroll, useTransform } from 'framer-motion';
import RevealSection from '@ui/RevealSection';
import Container from '@ui/Container';
import Typography from '@ui/Typography';

// Hook to get responsive arc parameters
function useArcParams() {
    const [params, setParams] = useState({
        radiusX: 46, radiusY: 80, centerY: 95, angleSpacing: 25
    });

    useEffect(() => {
        function update() {
            const w = window.innerWidth;
            if (w < 640) {
                // Mobile
                setParams({ radiusX: 42, radiusY: 70, centerY: 92, angleSpacing: 30 });
            } else if (w < 768) {
                // Small tablet
                setParams({ radiusX: 44, radiusY: 75, centerY: 93, angleSpacing: 28 });
            } else if (w < 1024) {
                // Tablet
                setParams({ radiusX: 45, radiusY: 78, centerY: 94, angleSpacing: 26 });
            } else {
                // Desktop
                setParams({ radiusX: 46, radiusY: 80, centerY: 95, angleSpacing: 25 });
            }
        }
        update();
        window.addEventListener('resize', update);
        return () => window.removeEventListener('resize', update);
    }, []);

    return params;
}

const steps = [
    { id: 1, number: '1', title: 'Strategy', description: 'We assess your agency’s workflow, service gaps, and operational bottlenecks. Our team identifies where a dedicated Insurance Virtual Assistant can reduce workload, improve turnaround times, and protect compliance standards.' },
    { id: 2, number: '2', title: 'Workflow Mapping', description: 'We define task scope, reporting structure, AMS access, and documentation standards. Clear processes ensure smooth integration without disrupting your existing team.' },
    { id: 3, number: '3', title: 'Execution', description: 'Your trained assistant begins handling quoting, renewals, policy servicing, endorsements, and back-office tasks based on defined workflows. We operate with accuracy, structure, and measurable accountability.' },
    { id: 4, number: '4', title: 'Quality Control', description: 'Every task follows compliance-focused checkpoints to reduce errors and E&O exposure. Regular performance reviews and reporting keep operations transparent and consistent.' },
    { id: 5, number: '5', title: 'Scale & Optimize', description: 'As your agency grows, we expand support capacity and refine workflows to improve efficiency and retention. We help you scale operations without adding in-house overhead.' },
];

export default function SupportSection() {
    // Refs for scroll container
    const sectionRef = useRef(null);
    const containerRef = useRef(null);
    const [activeIndex, setActiveIndex] = useState(0);
    const arcParams = useArcParams();

    // Spring physics for smooth slide - Refined for "Premium" momentum
    const springIndex = useSpring(0, {
        stiffness: 45,
        damping: 25,
        mass: 1.2,
        restDelta: 0.001
    });

    // Use Framer Motion's useScroll to track progress through the section
    const { scrollYProgress } = useScroll({
        target: sectionRef,
        offset: ["start start", "end end"]
    });

    // Map scroll progress (0-1) to step index with dwell zones at start/end
    // First 25% of scroll: hold on step 0, Last 25%: hold on last step
    const scrollToIndex = useTransform(
        scrollYProgress,
        [0, 0.25, 0.75, 1],
        [0, 0, steps.length - 1, steps.length - 1]
    );

    // Sync spring with scroll index
    useEffect(() => {
        return scrollToIndex.on("change", (latest) => {
            springIndex.set(latest);
        });
    }, [scrollToIndex, springIndex]);

    // Sync state with spring for React rendering
    useEffect(() => {
        return springIndex.on("change", (latest) => {
            setActiveIndex(latest);
        });
    }, [springIndex]);

    // Handle Click
    const handleStepClick = (index) => {
        springIndex.set(index);

        if (sectionRef.current) {
            const rect = sectionRef.current.getBoundingClientRect();
            const totalScrollableHeight = sectionRef.current.scrollHeight - window.innerHeight;
            const targetScrollY = window.scrollY + rect.top + (index / (steps.length - 1)) * totalScrollableHeight;

            window.scrollTo({
                top: targetScrollY,
                behavior: 'smooth'
            });
        }
    };

    // Top-Arc rotation - Convex Hill Shape - Responsive arc
    const getCircularPosition = (index) => {
        const { radiusX, radiusY, centerY, angleSpacing } = arcParams;
        const stepAngle = 270 + ((index - activeIndex) * angleSpacing);
        const rad = (stepAngle * Math.PI) / 180;
        const centerX = 50;

        const x = centerX + radiusX * Math.cos(rad);
        const y = centerY + radiusY * Math.sin(rad);

        const isVisible = stepAngle >= 180 && stepAngle <= 360;

        const distanceFromTop = Math.abs(270 - stepAngle);
        const opacity = isVisible ? Math.max(0, 1 - (distanceFromTop / 20)) : 0;
        const scale = isVisible ? Math.max(0, 1 - (distanceFromTop / 250)) : 0.5;

        const rotation = (stepAngle - 270) * 0.3;

        return { x, y, opacity, scale, rotation, isVisible };
    };

    // Calculate the nearest integer step for displaying text content
    const currentIntStep = Math.round(activeIndex);
    const safeIntStep = Math.max(0, Math.min(currentIntStep || 0, steps.length - 1));

    // Safety check - ensure we have a valid step
    if (!steps[safeIntStep]) {
        return null;
    }

    // UNIFIED RESPONSIVE LAYOUT - Scroll-based animation for all screen sizes
    return (
        <section ref={sectionRef} className="relative h-[400vh] bg-surface-fade-down">
            <div
                className="sticky top-0 h-screen flex flex-col items-center justify-center"
                style={{
                    clipPath: 'inset(0 0 0 0)',
                }}
            >
                <RevealSection>
                    <Container>
                        <div className="text-primary flex flex-col items-center justify-center relative max-w-7xl mx-auto px-4">
                            {/* Section Header */}
                            <div className="text-center mb-2 sm:mb-4 lg:mb-6 z-30">
                                {/* <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-primary mb-2 sm:mb-2 lg:mb-3 leading-tight">
                                    How Our Virtual Assistants Support?
                                </h2> */}
                                <Typography variant="h2" weight="bold" className="mb-2 sm:mb-2 lg:mb-3 leading-tight">
                                    How Our Virtual Assistants Support?
                                </Typography>

                                <Typography variant="h5" weight="normal" className="leading-relaxed max-w-3xl mx-auto">
                                    Designed to save time, reduce workload, and scale with your agency.
                                    <br className="hidden sm:block" />
                                    <span className="sm:inline"> </span>Getting started is easier than you think.
                                </Typography>

                                {/* <p className="text-sm sm:text-base md:text-lg lg:text-xl text-primary/70 leading-relaxed max-w-3xl mx-auto">
                                    Designed to save time, reduce workload, and scale with your agency.
                                    <br className="hidden sm:block" />
                                    <span className="sm:inline"> </span>Getting started is easier than you think.
                                </p> */}

                            </div>

                            {/* Ambient Background Glow */}
                            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-[1200px] h-[800px] bg-brand opacity-[0.04] blur-[150px] rounded-full pointer-events-none" />

                            <div ref={containerRef} className="relative w-full h-[250px] sm:h-[280px] md:h-[320px] lg:h-[360px] xl:h-[380px] flex justify-center">

                                {/* SVG Arc Track */}
                                <svg className="absolute top-0 left-0 w-full h-full pointer-events-none" viewBox="0 0 1200 800" preserveAspectRatio="none">
                                    <defs>
                                        <linearGradient id="fadeGradient" x1="0" x2="1" y1="0" y2="0">
                                            <stop offset="0%" stopColor="#0A2647" stopOpacity="0" />
                                            <stop offset="15%" stopColor="#0A2647" stopOpacity="0.08" />
                                            <stop offset="50%" stopColor="#0A2647" stopOpacity="0.15" />
                                            <stop offset="85%" stopColor="#0A2647" stopOpacity="0.08" />
                                            <stop offset="100%" stopColor="#0A2647" stopOpacity="0" />
                                        </linearGradient>
                                    </defs>

                                    <path
                                        d="M 48 760 A 552 640 0 0 1 1152 760"
                                        stroke="url(#fadeGradient)"
                                        strokeWidth="2"
                                        fill="none"
                                    />
                                </svg>

                                {/* Moving Badges */}
                                {steps.map((step, index) => {
                                    const { x, y, opacity, scale, rotation, isVisible } = getCircularPosition(index);
                                    const isActive = safeIntStep === index;

                                    if (!isVisible && opacity < 0.01) return null;

                                    return (
                                        <motion.div
                                            key={step.id}
                                            className="absolute z-20 top-0 left-0"
                                            style={{
                                                left: `${x}%`,
                                                top: `${y}%`,
                                                rotate: rotation
                                            }}
                                            animate={{
                                                x: "-50%",
                                                y: "-50%",
                                                opacity: opacity,
                                                scale: scale,
                                                zIndex: isActive ? 50 : 10,
                                            }}
                                            transition={{ duration: 0 }}
                                        >
                                            <button
                                                onClick={() => handleStepClick(index)}
                                                className="group flex flex-col items-center cursor-pointer relative outline-none"
                                                aria-label={`Go to step ${step.number}: ${step.title}`}
                                            >
                                                {/* Dynamic Vertical Line */}
                                                <motion.div
                                                    className="absolute top-full left-1/2 -translate-x-1/2 w-[1.5px] bg-[#0A2647] origin-top opacity-20"
                                                    style={{ height: '30px' }}
                                                    animate={{
                                                        scaleY: isActive ? 1 : 0,
                                                        opacity: isActive ? 0.3 : 0
                                                    }}
                                                />

                                                {/* Circle Badge */}
                                                <motion.div
                                                    animate={{
                                                        borderColor: isActive ? '#0A2647' : '#E2E8F0',
                                                        backgroundColor: isActive ? '#F2A33A' : 'transparent',
                                                        color: isActive ? '#0A2647' : '#94A3B8',
                                                        scale: isActive ? 1.1 : 0.85,
                                                        boxShadow: isActive ? '0 0 30px rgba(242, 163, 58, 0.2)' : 'none',
                                                        opacity: isActive ? 1 : 0.6
                                                    }}
                                                    className={`w-12 h-12 sm:w-16 sm:h-16 md:w-20 md:h-20 lg:w-24 lg:h-24 rounded-full border-2 flex items-center justify-center text-lg sm:text-xl md:text-2xl lg:text-4xl font-bold transition-all duration-300`}
                                                >
                                                    {step.number}
                                                </motion.div>
                                            </button>
                                        </motion.div>
                                    );
                                })}

                                {/* Content Area */}
                                <div className="absolute top-[150px] sm:top-[180px] md:top-[210px] lg:top-[250px] xl:top-[270px] left-0 w-full flex flex-col items-center text-center z-30">
                                    <AnimatePresence mode="wait">
                                        <motion.div
                                            key={safeIntStep}
                                            initial={{ opacity: 0, y: 30, filter: 'blur(8px)' }}
                                            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                                            exit={{ opacity: 0, y: -30, filter: 'blur(8px)' }}
                                            transition={{ duration: 0.4, ease: "easeOut" }}
                                            className="max-w-3xl px-4 sm:px-6"
                                        >
                                            <Typography variant="h4" weight="bold" className="mb-2 lg:mb-2 xl:mb-3 leading-tight tracking-tight uppercase">
                                                {steps[safeIntStep].title}
                                            </Typography>

                                            {/* <h2 className="text-lg sm:text-xl md:text-2xl lg:text-3xl xl:text-4xl font-bold text-[#0A2647] mb-2 lg:mb-2 xl:mb-3 leading-tight tracking-tight uppercase">
                                                {steps[safeIntStep].title}
                                            </h2> */}

                                            <Typography variant="h6" weight="normal" className="leading-relaxed max-w-2xl mx-auto mb-3 lg:mb-4 xl:mb-5">
                                                {steps[safeIntStep].description}
                                            </Typography>

                                            {/* <p className="text-primary/70 text-sm leading-relaxed max-w-2xl mx-auto mb-3 lg:mb-4 xl:mb-5">
                                                {steps[safeIntStep].description}
                                            </p> */}

                                            {safeIntStep === steps.length - 1 && (
                                                <button className="btn-primary text-inverse cursor-pointer font-semibold px-6 py-3 rounded-full">
                                                    <Typography variant="h6" color='text-inverse' weight="semibold">Discover More</Typography>
                                                </button>
                                            )}
                                        </motion.div>
                                    </AnimatePresence>
                                </div>

                            </div>
                        </div>
                    </Container>
                </RevealSection>
            </div>
        </section>
    );
}