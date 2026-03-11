"use client";
import { motion, AnimatePresence } from "framer-motion";
import Container from "@ui/Container";
import RevealSection from "@ui/RevealSection";
import Typography from "@ui/Typography";
import PulseBadge from "@ui/PulseBadge";
import Image from "next/image";
import { useEmailForm, FormMessage, DesktopEmailInput, MobileEmailInput } from "@ui/EmailForm";

/**
 * Animated Medal Icon (SVG)
 */
function MedalIcon() {
    return (
        <motion.div
            initial={{ scale: 0.8, rotate: -10 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{
                type: "spring",
                stiffness: 260,
                damping: 20,
                repeat: Infinity,
                repeatType: "reverse",
                duration: 2
            }}
            className="relative w-24 h-24 sm:w-28 sm:h-28"
        >
            {/* The sunburst/ribbon background */}
            <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-lg">
                <path
                    d="M50 5 L58 15 L70 12 L75 24 L88 25 L88 38 L98 46 L90 56 L95 68 L84 72 L82 85 L70 85 L62 95 L50 90 L38 95 L30 85 L18 85 L16 72 L5 68 L10 56 L2 46 L12 38 L12 25 L25 24 L30 12 L42 15 Z"
                    fill="#F5A623"
                />
                <circle cx="50" cy="50" r="30" fill="white" opacity="0.2" />
                <circle cx="50" cy="50" r="25" fill="none" stroke="white" strokeWidth="2" />
                <path
                    d="M50 35 L54 44 L64 44 L56 50 L59 60 L50 54 L41 60 L44 50 L36 44 L46 44 Z"
                    fill="white"
                />
            </svg>
            {/* Lower ribbons */}
            <div className="absolute -bottom-2 sm:-bottom-4 left-1/2 -translate-x-1/2 flex gap-4">
                <div className="w-3 sm:w-4 h-8 sm:h-10 bg-[#F5A623] rounded-b-sm origin-top -rotate-12" />
                <div className="w-3 sm:w-4 h-8 sm:h-10 bg-[#F5A623] rounded-b-sm origin-top rotate-12" />
            </div>
        </motion.div>
    );
}

export default function CalculatorHero() {
    const form = useEmailForm();

    return (
        <RevealSection>
            <section className="bg-surface-fade-down py-8 sm:py-12 md:py-16 lg:py-20 relative overflow-hidden">
                <Container>
                    <div className="grid lg:grid-cols-[1.1fr_0.9fr] gap-12 lg:gap-8 items-start">

                        {/* ─── LEFT CONTENT ─── */}
                        <div className="relative z-20">
                            <PulseBadge
                                normalContent="Insurance Virtual Assistant"
                                boldContent="Savings Calculator"
                                className="mb-6 lg:mb-8"
                            />

                            <Typography
                                variant="h2"
                                weight="bold"
                                className="mb-6 leading-tight tracking-tight"
                            >
                                What Could a <br />
                                <span className="text-brand">Dedicated VA</span> Save <br />
                                Your Agency?
                            </Typography>

                            <Typography
                                variant="h5"
                                className="mb-10 lg:mb-12 max-w-xl leading-relaxed opacity-80"
                            >
                                Compare your current in-house staffing costs with a full-time Insurance Virtual Assistant and uncover the real operational savings for your agency.
                            </Typography>

                            {/* CTA */}
                            <div className="max-w-md">
                                {/* Desktop Input + Btn */}
                                <div className="hidden lg:flex flex-col gap-4">
                                    <DesktopEmailInput {...form} />
                                    <AnimatePresence>
                                        <FormMessage status={form.formStatus} message={form.formMessage} />
                                    </AnimatePresence>
                                </div>

                                {/* Mobile Input + BTN */}
                                <div className="lg:hidden max-w-[520px] mx-auto w-full">
                                    <div className="flex flex-col gap-4">
                                        <MobileEmailInput {...form} />
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* ─── RIGHT CONTENT (MEDIA) ─── */}
                        <div className="relative flex items-start justify-center lg:justify-end">
                            {/* Main Image Container */}
                            <div className="relative w-full max-w-[420px] aspect-[4/5] rounded-[48px] overflow-hidden border border-dark-primary shadow-[0_20px_60_rgba(0,0,0,0.12)] bg-white/50 backdrop-blur-sm">
                                <Image
                                    src="/images/calculator-hero.png"
                                    alt="Virtual Assistant using headset"
                                    fill
                                    className="object-cover"
                                    priority
                                />
                                {/* Bottom vignette/fade */}
                                <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-white/40 to-transparent" />
                            </div>

                            {/* Floating Badges */}

                            {/* Badge 1: Savings Card (Top Left) */}
                            <motion.div
                                initial={{ opacity: 0, x: -30, y: -20 }}
                                animate={{ opacity: 1, x: 0, y: 0 }}
                                transition={{ duration: 0.8, delay: 0.4, type: "spring" }}
                                className="absolute -left-4 sm:-left-8 top-12 sm:top-20 z-30 bg-white border border-primary-dark/80 rounded-xl sm:rounded-2xl p-4 sm:p-5 shadow-2xl min-w-[140px] sm:min-w-[170px]"
                            >
                                <Typography variant="h3" weight="bold" color="text-primary" className="mb-0 sm:mb-1">
                                    ~$45k +
                                </Typography>
                                <Typography variant="small" className="opacity-70">
                                    Annual Savings
                                </Typography>
                            </motion.div>

                            {/* Badge 2: Lower Cost (Bottom Right) */}
                            <motion.div
                                initial={{ opacity: 0, x: 30, y: 20 }}
                                animate={{ opacity: 1, x: 0, y: 0 }}
                                transition={{ duration: 0.8, delay: 0.6, type: "spring" }}
                                className="absolute -right-2 sm:-right-4 bottom-12 sm:bottom-20 z-30 bg-dark rounded-xl sm:rounded-2xl p-4 sm:p-6 shadow-2xl text-center min-w-[120px]"
                            >
                                <Typography variant="h3" weight="bold" color="text-inverse" className="mb-0">
                                    60%
                                </Typography>
                                <Typography variant="small" color="text-inverse" className="opacity-80">
                                    Lower Cost
                                </Typography>
                            </motion.div>

                            {/* Badge 3: Medal Icon (Middle Left Overlay) */}
                            <div className="absolute left-0 sm:-left-12 lg:-left-[-14px] bottom-20 sm:bottom-28 z-40 transform grayscale-0">
                                <MedalIcon />
                            </div>
                        </div>

                    </div>
                </Container>
            </section>
        </RevealSection>
    );
}
