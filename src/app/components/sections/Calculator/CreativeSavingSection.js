"use client";
import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, useMotionValue, useSpring } from "framer-motion";
import Container from "@ui/Container";
import RevealSection from "@ui/RevealSection";
import Typography from "@ui/Typography";
import { ArrowUpRight } from "lucide-react";

// Pill data with scattered positions (top/left %) matching the image layout
const hiringPills = [
    { id: 1, text: "Fixed Headcount Risk", rotation: -15, top: "5%", left: "8%" },
    { id: 2, text: "Ongoing HR Management", rotation: 10, top: "13%", left: "42%" },
    { id: 3, text: "Training & Ramp-Up Time", rotation: -22, top: "25%", left: "2%" },
    { id: 4, text: "Hiring & Recruitment Costs", rotation: 7, top: "33%", left: "35%" },
    { id: 5, text: "Equipment & Infrastructure", rotation: -12, top: "47%", left: "6%" },
    { id: 6, text: "Office Space", rotation: 14, top: "55%", left: "50%" },
    { id: 7, text: "Benefits & Payroll Taxes", rotation: -8, top: "68%", left: "10%" },
    { id: 8, text: "Salary", rotation: 5, top: "78%", left: "48%" },
];

const delegatingPills = [
    { id: 1, text: "Predictable Costs", rotation: -10, top: "5%", left: "10%" },
    { id: 2, text: "Scalable Support", rotation: 12, top: "13%", left: "52%" },
    { id: 3, text: "Faster Onboarding", rotation: -14, top: "25%", left: "5%" },
    { id: 4, text: "Insurance-Trained from Day One", rotation: 8, top: "33%", left: "32%" },
    { id: 5, text: "No Recruitment Hassles", rotation: -10, top: "47%", left: "8%" },
    { id: 6, text: "No Office Space or Equipment", rotation: 11, top: "55%", left: "35%" },
    { id: 7, text: "No Benefits or Payroll Taxes", rotation: -8, top: "68%", left: "6%" },
    { id: 8, text: "Fixed Monthly Cost", rotation: 6, top: "78%", left: "40%" },
];

// Individual draggable pill — absolutely positioned within its card
function DraggablePill({ text, index, totalCount, containerRef, side, rotation, top, left, pillId, pillsState, isVisible }) {
    const [isDragging, setIsDragging] = useState(false);
    const pillRef = useRef(null);
    const rafRef = useRef(null);

    // Direct motion values — no spring wrapping to prevent overshoot
    const x = useMotionValue(0);
    const y = useMotionValue(0);

    // Clamp a pill's offset so it stays inside the container
    const clampToContainer = (offsetX, offsetY, ref) => {
        if (!containerRef.current || !ref) return { x: offsetX, y: offsetY };

        const cRect = containerRef.current.getBoundingClientRect();
        const pRect = ref.getBoundingClientRect();
        const pad = 8;

        // Current CSS-positioned location (before drag offset)
        const baseLeft = pRect.left - cRect.left - offsetX;
        const baseTop = pRect.top - cRect.top - offsetY;

        const minX = pad - baseLeft;
        const maxX = cRect.width - pRect.width - pad - baseLeft;
        const minY = pad - baseTop;
        const maxY = cRect.height - pRect.height - pad - baseTop;

        return {
            x: Math.max(minX, Math.min(maxX, offsetX)),
            y: Math.max(minY, Math.min(maxY, offsetY)),
        };
    };

    // Continuous collision + boundary loop — runs ALWAYS when any pill is being dragged
    useEffect(() => {
        if (!isDragging) return;

        const loop = () => {
            if (!pillRef.current || !containerRef.current) {
                rafRef.current = requestAnimationFrame(loop);
                return;
            }

            const myRect = pillRef.current.getBoundingClientRect();
            const myCx = myRect.left + myRect.width / 2;
            const myCy = myRect.top + myRect.height / 2;

            Object.entries(pillsState.current).forEach(([otherId, other]) => {
                if (otherId === pillId || !other.ref) return;

                const oRect = other.ref.getBoundingClientRect();
                const oCx = oRect.left + oRect.width / 2;
                const oCy = oRect.top + oRect.height / 2;

                const dx = myCx - oCx;
                const dy = myCy - oCy;
                const dist = Math.sqrt(dx * dx + dy * dy);
                const minDist = (myRect.width + oRect.width) / 2 + 6;

                if (dist < minDist && dist > 0) {
                    const angle = Math.atan2(dy, dx);
                    const overlap = minDist - dist;
                    // Gentle push — 25% of overlap per frame
                    const push = overlap * 0.25;
                    const pushX = Math.cos(angle) * push;
                    const pushY = Math.sin(angle) * push;

                    // Push the OTHER pill away, then clamp it inside the box
                    if (other.x && other.y && !other.isDragging) {
                        const newOX = other.x.get() - pushX;
                        const newOY = other.y.get() - pushY;
                        const clamped = clampToContainer(newOX, newOY, other.ref);
                        other.x.set(clamped.x);
                        other.y.set(clamped.y);
                    }
                }
            });

            rafRef.current = requestAnimationFrame(loop);
        };

        rafRef.current = requestAnimationFrame(loop);
        return () => { if (rafRef.current) cancelAnimationFrame(rafRef.current); };
    }, [isDragging, pillId, pillsState, containerRef]);

    // Register pill
    useEffect(() => {
        if (pillRef.current) {
            pillsState.current[pillId] = { ref: pillRef.current, x, y, isDragging };
        }
        return () => { delete pillsState.current[pillId]; };
    }, [pillId, pillsState, x, y, isDragging]);

    useEffect(() => {
        if (pillsState.current[pillId]) pillsState.current[pillId].isDragging = isDragging;
    }, [isDragging, pillId, pillsState]);

    // Bottom pills fall first — longer stagger for distinct stone drops
    const fallDelay = (totalCount - 1 - index) * 0.15;

    return (
        <motion.div
            ref={pillRef}
            initial={{
                y: -800,
                opacity: 0,
                rotate: rotation * 2,
                scale: 0.7,
            }}
            animate={
                isVisible
                    ? { y: 0, opacity: 1, rotate: rotation, scale: 1 }
                    : { y: -800, opacity: 0, rotate: rotation * 2, scale: 0.7 }
            }
            transition={{
                type: "spring",
                damping: 14,
                stiffness: 180,
                delay: isVisible ? fallDelay : 0,
                mass: 2.5,
            }}
            drag
            dragConstraints={containerRef}
            dragElastic={0}
            dragMomentum={false}
            dragTransition={{ bounceStiffness: 800, bounceDamping: 50 }}
            style={{
                position: "absolute",
                top,
                left,
                x,
                y,
                touchAction: "none",
            }}
            onDragStart={() => {
                setIsDragging(true);
            }}
            onDragEnd={() => {
                setIsDragging(false);
                // Final clamp to make sure pill is inside the box
                if (pillRef.current) {
                    const clamped = clampToContainer(x.get(), y.get(), pillRef.current);
                    x.set(clamped.x);
                    y.set(clamped.y);
                }
            }}
            whileDrag={{
                scale: 1.1,
                cursor: "grabbing",
                zIndex: 100,
                boxShadow: "0 25px 50px rgba(0,0,0,0.35)",
                rotate: rotation,
            }}
            whileHover={{
                scale: isDragging ? 1.1 : 1.03,
                transition: { duration: 0.2 },
            }}
            className={` border border-dark-primary
                ${side === "right" ? "bg-white text-primary" : "bg-gray text-primary"}
                px-5 py-2.5 rounded-full shadow-lg cursor-grab select-none
                whitespace-nowrap transition-shadow
                ${isDragging ? "" : "hover:shadow-xl"}
            `}
        >
            <Typography as="span" variant="small" className="leading-tight">
                {text}
            </Typography>
        </motion.div>
    );
}

// Card component — smaller, with absolutely positioned scattered pills
function CostCard({ pills, side, buttonText, isVisible }) {
    const containerRef = useRef(null);
    const pillsState = useRef({});

    return (
        <div className="flex flex-col items-center w-full max-w-sm mx-auto">
            {/* Button */}
            <motion.button
                initial={{ opacity: 0, y: -20 }}
                animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: -20 }}
                transition={{ delay: isVisible ? 0.2 : 0, duration: 0.5 }}
                className={`
                    px-7 py-2 border border-primary-dark rounded-full font-semibold text-sm mb-6
                    transition-all duration-300
                    hover:scale-105 active:scale-95 cursor-pointer
                    ${side === "left"
                        ? "bg-white text-primary"
                        : "bg-brand text-inverse"
                    }
                `}
            >
                <Typography as="span" variant="h6" weight="bold">
                    {buttonText}
                </Typography>
            </motion.button>

            {/* Card — smaller container with relative positioning */}
            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={isVisible ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.95 }}
                transition={{ delay: isVisible ? 0.3 : 0, duration: 0.5 }}
                ref={containerRef}
                className={`
                    rounded-[32px] w-full relative overflow-hidden shadow-xl border border-dark-primary
                    h-[340px] sm:h-[380px] lg:h-[420px]
                    ${side === "right"
                        ? "bg-brand shadow-[0_12px_40px_rgba(245,166,35,0.2)]"
                        : "bg-surface shadow-[0_12px_40px_rgba(0,0,0,0.06)]"
                    }
                `}
            >
                {/* Scattered pills — absolute positioning */}
                <AnimatePresence>
                    {pills.map((pill, index) => (
                        <DraggablePill
                            key={pill.id}
                            text={pill.text}
                            index={index}
                            totalCount={pills.length}
                            containerRef={containerRef}
                            side={side}
                            rotation={pill.rotation}
                            top={pill.top}
                            left={pill.left}
                            pillId={`${side}-${pill.id}`}
                            pillsState={pillsState}
                            isVisible={isVisible}
                        />
                    ))}
                </AnimatePresence>

                {/* Subtle gradient overlay */}
                <div
                    className={`
                        absolute inset-0 rounded-[32px] pointer-events-none
                        ${side === "right"
                            ? "bg-gradient-to-br from-white/15 to-transparent"
                            : "bg-gradient-to-br from-white/40 to-transparent"
                        }
                    `}
                />
            </motion.div>
        </div>
    );
}

export default function CreativeSavingSection() {
    const sectionRef = useRef(null);
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) setIsVisible(true);
            },
            { threshold: 0.2, rootMargin: "0px 0px -100px 0px" }
        );
        if (sectionRef.current) observer.observe(sectionRef.current);
        return () => {
            if (sectionRef.current) observer.unobserve(sectionRef.current);
        };
    }, []);

    return (
        <RevealSection>
            <section
                ref={sectionRef}
                className="bg-surface py-8 sm:py-12 md:py-16 lg:py-20"
            >
                <Container>
                    {/* Header */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                        transition={{ duration: 0.6 }}
                        className="text-center mb-10 sm:mb-12 lg:mb-16"
                    >
                        <Typography variant="h2" weight="bold" className="mb-3 sm:mb-4 leading-tight">
                            The Real Cost of Hiring vs Delegating
                        </Typography>
                        <div className="max-w-4xl mx-auto px-4">
                            <Typography variant="h5" className="leading-relaxed">
                                Hiring in-house includes salary, benefits, infrastructure, and long-term overhead.
                            </Typography>
                            <Typography variant="h5" className="leading-relaxed mt-1">
                                Delegating to a dedicated Insurance Virtual Assistant delivers the same output at a fraction of the cost.
                            </Typography>
                        </div>
                    </motion.div>

                    {/* Two Column Layout */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-10 lg:gap-12 xl:gap-16 mb-10 sm:mb-12 lg:mb-16 max-w-4xl mx-auto">
                        <CostCard
                            pills={hiringPills}
                            buttonText="In-House Hiring"
                            side="left"
                            isVisible={isVisible}
                        />
                        <CostCard
                            pills={delegatingPills}
                            buttonText="Dedicated VA's"
                            side="right"
                            isVisible={isVisible}
                        />
                    </div>

                    {/* Bottom Text */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                        transition={{ delay: isVisible ? 0.8 : 0, duration: 0.6 }}
                        className="text-center px-4"
                    >
                        <Typography variant="h4" weight="bold" className="mb-2 sm:mb-3">
                            Up to 80% compared to in-house hiring
                        </Typography>
                        <Typography variant="h5" className="mb-2 sm:mb-3">
                            Reduce thousands in annual overhead without sacrificing productivity.
                        </Typography>
                        <Typography variant="h5">
                            Same output. Lower cost. Zero compromise.
                        </Typography>
                    </motion.div>
                    {/* BOTTOM CTA */}
                    <div className="mt-12 md:mt-16">
                        <div className="bg-dark text-inverse rounded-2xl px-6 sm:px-10 py-6 flex flex-col sm:flex-row items-center justify-between gap-6">

                            <Typography variant="h3" weight="bold" color="text-inverse" className="text-center sm:text-left">
                                This is just the beginning.
                            </Typography>

                            <button className="group btn-brand-hover pr-3 pl-6 py-3 border border-inverse rounded-full flex items-center gap-3 cursor-pointer">
                                <Typography variant="h6" weight="bold">
                                    Discover All Services
                                </Typography>

                                <span className="bg-icon-circle w-8 h-8 flex items-center justify-center rounded-full bg-dark text-inverse">
                                    <ArrowUpRight size={16} className="arrow-icon transition-transform duration-300 ease-in-out" />
                                </span>
                            </button>
                        </div>
                    </div>
                </Container>
            </section>
        </RevealSection>
    );
}