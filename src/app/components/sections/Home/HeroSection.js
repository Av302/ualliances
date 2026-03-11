"use client";
import { useState, useEffect } from "react";
import Container from "@ui/Container";
import RevealSection from "@ui/RevealSection";
import { ClipboardList, FileCheck, RefreshCcw } from "lucide-react";
import { motion, AnimatePresence, useAnimation } from "framer-motion";
import RotatingWord from "@ui/RotatingWord";
import Typography from "@ui/Typography";
import PulseBadge from "@ui/PulseBadge";
import { useEmailForm, FormMessage, DesktopEmailInput, MobileEmailInput } from "@ui/EmailForm";

const statusCards = [
    {
        title: "Policy Renewals in Progress",
        subtitle: "48 Policies Updated",
        badge: "On Schedule",
        percent: 92,
        icon: <RefreshCcw className="w-9 h-9 sm:w-10 sm:h-10 lg:w-12 lg:h-12 text-primary stroke-[1.5]" />,
    },
    {
        title: "New Business Quotes Processed",
        subtitle: "36 Quotes Submitted",
        badge: "Turn around Optimized",
        percent: 67,
        icon: <ClipboardList className="w-9 h-9 sm:w-10 sm:h-10 lg:w-12 lg:h-12 text-primary stroke-[1.5]" />,
    },
    {
        title: "Policy Servicing & Endorsements",
        subtitle: "52 Requests Completed",
        badge: "Quality Verified",
        percent: 35,
        icon: <FileCheck className="w-9 h-9 sm:w-10 sm:h-10 lg:w-12 lg:h-12 text-primary stroke-[1.5]" />,
    },
];

function StatusCard({ active = false, data }) {
    const controls = useAnimation();
    const [count, setCount] = useState(0);

    useEffect(() => {
        if (active) {
            controls.set({ width: 0 });
            controls.start({ width: `${data.percent}%`, transition: { duration: 1.2, ease: "easeOut" } });
        }
    }, [active, controls, data.percent]);

    useEffect(() => {
        if (!active) return;
        setCount(0);
        let start = 0;
        const stepTime = Math.max(Math.floor(1000 / data.percent), 15);

        const timer = setInterval(() => {
            start += 1;
            setCount(start);
            if (start >= data.percent) clearInterval(timer);
        }, stepTime);

        return () => clearInterval(timer);
    }, [active, data.percent]);

    return (
        <div
            className={`rounded-xl lg:rounded-2xl border transition-all duration-500
      ${active ? "bg-white shadow-2xl border-white" : "bg-white/60 backdrop-blur-md border-white/40"}
      w-full sm:w-[420px] min-h-[150px] sm:min-h-[165px] lg:min-h-[180px] flex flex-col gap-3 lg:gap-4 p-4 sm:p-5 lg:p-6`}
        >
            <div className="flex items-center gap-3 lg:gap-4">
                {/* <FileText className="w-9 h-9 sm:w-10 sm:h-10 lg:w-12 lg:h-12 text-primary stroke-[1.5]" /> */}
                {data.icon}
                <div>
                    <Typography variant="h5" weight="bold" className="tracking-tight">
                        {data.title}
                    </Typography>

                    <Typography variant="h6" weight="medium">
                        {data.subtitle}
                    </Typography>
                </div>
            </div>

            <div className="w-full h-1.5 lg:h-2 bg-gray-200 rounded-full overflow-hidden">
                <motion.div
                    className="h-full rounded-full"
                    style={{
                        background: "linear-gradient(90deg, #F5A623 0%, #FFD27A 50%, #F5A623 100%)",
                        backgroundSize: "200% 100%",
                    }}
                    initial={{ width: 0 }}
                    animate={controls}
                />
            </div>

            <div className="flex justify-between items-center">
                <Typography variant="small" weight="medium" color="text-inverse" className="px-3 lg:px-4 py-1 lg:py-1.5 bg-dark rounded-full">
                    {data.badge}
                </Typography>

                <Typography variant="small" weight="medium" color="text-inverse" className="px-4 lg:px-6 py-1 lg:py-1.5 bg-dark rounded-full">
                    {count}%
                </Typography>
            </div>
        </div>
    );
}

export default function HeroSection() {
    const [index, setIndex] = useState(0);
    const [isHovered, setIsHovered] = useState(false);
    const [isMobile, setIsMobile] = useState(false);
    const form = useEmailForm();

    useEffect(() => {
        const checkMobile = () => setIsMobile(window.innerWidth < 1024);
        checkMobile();
        window.addEventListener("resize", checkMobile);
        return () => window.removeEventListener("resize", checkMobile);
    }, []);

    useEffect(() => {
        if (isHovered) return;
        const interval = setInterval(() => setIndex((prev) => prev + 1), 3000);
        return () => clearInterval(interval);
    }, [isHovered]);

    return (
        <RevealSection>
            <section className="bg-surface py-8 sm:py-10 md:py-12 lg:py-16">
                <Container>
                    <div className="grid lg:grid-cols-[1.2fr_0.8fr] xl:grid-cols-[1.3fr_0.7fr] gap-6 lg:gap-2 items-center">

                        {/* LEFT CONTENT */}
                        <div className="max-w-[720px] mx-auto lg:mx-0 text-left order-1">
                            <PulseBadge normalContent="Trusted by" boldContent="Insurance Agencies" />
                            <Typography variant="h2" weight="bold" className="mb-4 lg:mb-6 leading-[1.1]">
                                Scale Your Agency<br />
                                Without Hiring More Staff<br />
                            </Typography>
                            <Typography variant="h3" weight="medium" className="mb-4 lg:mb-6 leading-[1.1]">
                                Powered By Trained VA&apos;s in <br />
                                <RotatingWord />
                            </Typography>

                            <Typography variant="h5" weight="normal" className="leading-relaxed lg:mb-10 max-w-xl">
                                Our insurance operations specialists handle quotes, renewals, COIs, and admin work—so your agents can focus on selling and serving clients.
                            </Typography>

                            <div className="hidden lg:flex flex-col gap-4">
                                <div className="flex flex-row gap-4">
                                    <DesktopEmailInput {...form} />
                                    <button className="px-8 py-3 cursor-pointer btn-primary text-inverse font-semibold rounded-full">
                                        <Typography variant="h6" color='text-inverse' weight="semibold">Book a Demo</Typography>
                                    </button>
                                </div>
                                <AnimatePresence>
                                    <FormMessage status={form.formStatus} message={form.formMessage} />
                                </AnimatePresence>
                            </div>
                        </div>

                        {/* RIGHT STACK */}
                        <div
                            className="relative min-h-[160px] sm:h-[260px] md:h-[320px] lg:h-[520px] flex mt-2 sm:mt-4 lg:mt-0 items-center justify-center order-2"
                            onMouseEnter={() => setIsHovered(true)}
                            onMouseLeave={() => setIsHovered(false)}
                        >
                            <AnimatePresence mode="popLayout">
                                {(isMobile ? [index] : [index - 1, index, index + 1]).map((i) => {
                                    const isCenter = i === index;
                                    const isTop = i === index - 1;

                                    return (
                                        <motion.div
                                            key={i}
                                            initial={{ y: isMobile ? 20 : 200, opacity: 0, scale: 0.8, x: isMobile ? "-50%" : "0%" }}
                                            animate={{
                                                y: isMobile ? 0 : (isTop ? -130 : isCenter ? 0 : 130),
                                                scale: isCenter ? 1 : 0.9,
                                                opacity: isCenter ? 1 : 0.4,
                                                zIndex: isCenter ? 20 : 10,
                                                x: isMobile ? "-50%" : "0%"
                                            }}
                                            exit={{ y: isMobile ? -20 : -200, opacity: 0, scale: 0.8, x: isMobile ? "-50%" : "0%" }}
                                            transition={{ type: "spring", stiffness: isMobile ? 300 : 400, damping: isMobile ? 30 : 40 }}
                                            className={`absolute ${isMobile ? "w-full max-w-[420px] px-4" : ""} left-1/2 lg:left-auto lg:right-0`}
                                        >
                                            <StatusCard active={isCenter} data={statusCards[((i % statusCards.length) + statusCards.length) % statusCards.length]} />
                                        </motion.div>
                                    );
                                })}
                            </AnimatePresence>
                        </div>

                        {/* MOBILE BUTTONS */}
                        <div className="lg:hidden max-w-[520px] mx-auto order-3 w-full px-4">
                            <div className="flex flex-col gap-4">
                                <MobileEmailInput {...form} />
                                <button className="w-full btn-primary py-3 rounded-full">
                                    <Typography variant="h5" color="text-inverse" weight="semibold">Book a Demo</Typography>
                                </button>
                            </div>
                        </div>

                    </div>
                </Container>
            </section>
        </RevealSection>
    );
}