"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import Container from "@ui/Container";
import RevealSection from "@ui/RevealSection";
import { SparklesCore } from "@ui/Sparkels";
import Typography from "@ui/Typography";

export default function InsuranceInfoSection() {
    const [openIndex, setOpenIndex] = useState(null);

    const accordionItems = [
        {
            title: " Insurance-Focused Support",
            content: "We work exclusively with insurance agencies and brokerages. Our team understands quoting workflows, policy servicing, endorsements, COIs, renewals, and carrier documentation requirements—so tasks are completed accurately the first time."
        },
        {
            title: "Specialized Insurance Assistants",
            content: "Our virtual assistants are trained in insurance operations, agency management systems (AMS), and policy workflows, allowing them to support your team with real operational tasks—not just basic admin work."
        },
        {
            title: "Secure & Compliant Operations",
            content: "We operate through structured processes, secure systems, and documented workflows to ensure data accuracy, confidentiality, and consistent turnaround times for every task."
        },
        {
            title: "Flexible & Scalable Support",
            content: " Whether you need help with quoting, renewals, policy servicing, or documentation, our team scales with your agency—helping you handle growth without increasing internal workload."
        },
    ];

    return (
        <RevealSection>
            <section className="bg-insurance-info-section py-8 sm:py-12 md:py-16 lg:py-20">
                <Container>
                    <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">

                        {/* LEFT SIDE */}
                        <motion.div
                            initial={{ opacity: 0, x: -40 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true, amount: 0.4 }}
                            transition={{ duration: 0.8, ease: "easeOut" }}
                            className="max-w-xl"
                        >

                            <Typography variant="h2" weight="bold" className="leading-tight mb-6">
                                Built for{" "}
                                <span className="text-brand">Insurance</span>.
                                <br />
                                Powered by <span className="text-brand">People</span>.
                            </Typography>
                            <Typography variant="h5" weight="normal" className="mb-6">

                                We’re not a general VA company, <br /> we’re built for insurance.
                            </Typography>

                            <motion.div
                                initial="hidden"
                                whileInView="show"
                                viewport={{ once: true }}
                                variants={{
                                    hidden: {},
                                    show: { transition: { staggerChildren: 0.15 } },
                                }}
                                className="space-y-3"
                            >
                                {accordionItems.map((item, i) => {
                                    const isOpen = openIndex === i;
                                    return (
                                        <motion.div
                                            key={i}
                                            variants={{
                                                hidden: { opacity: 0, x: -20 },
                                                show: { opacity: 1, x: 0 },
                                            }}
                                            transition={{ duration: 0.5, ease: "easeOut" }}
                                            className={`border border-soft rounded-2xl overflow-hidden transition-all duration-300`}
                                        >
                                            <button
                                                onClick={() => setOpenIndex(isOpen ? null : i)}
                                                className="w-full flex items-center justify-between py-2 px-2 lg:px-4 text-left"
                                            >
                                                <div className="flex items-center gap-4">
                                                    <Typography variant="h5" weight={isOpen ? "bold" : "medium"} className="flex items-center gap-2 lg:gap-3">

                                                        <div className="flex-shrink-0 w-5 h-5 rounded-full bg-brand flex items-center justify-center">
                                                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                                <path d="M20 6L9 17L4 12" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                                                            </svg>
                                                        </div>

                                                        {item.title}
                                                    </Typography>
                                                </div>
                                                <motion.div
                                                    animate={{ rotate: isOpen ? 180 : 0 }}
                                                    transition={{ duration: 0.3 }}
                                                >
                                                    <ChevronDown className={`w-5 h-5 ${isOpen ? "text-brand" : "text-primary/40"}`} />
                                                </motion.div>
                                            </button>

                                            <AnimatePresence>
                                                {isOpen && (
                                                    <motion.div
                                                        initial={{ height: 0, opacity: 0 }}
                                                        animate={{ height: "auto", opacity: 1 }}
                                                        exit={{ height: 0, opacity: 0 }}
                                                        transition={{ duration: 0.3, ease: "easeInOut" }}
                                                    >
                                                        <div className="px-4 sm:px-5 pb-4 sm:pb-5 pt-0">
                                                            <Typography variant="h6" weight="normal" className="leading-relaxed pl-6">
                                                                {item.content}
                                                            </Typography>
                                                        </div>
                                                    </motion.div>
                                                )}
                                            </AnimatePresence>
                                        </motion.div>
                                    );
                                })}
                            </motion.div>
                        </motion.div>

                        {/* RIGHT SIDE CARD */}
                        <motion.div
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.3 }}
                            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
                            whileHover={{ scale: 1.02 }}   // changed from y to scale
                            style={{ willChange: "transform, opacity" }}
                            className="relative overflow-hidden bg-dark rounded-3xl p-6 sm:p-8 lg:p-10 shadow-sm transform-gpu backface-hidden"
                        >
                            {/* Sparkles Background */}
                            <div className="absolute inset-0">
                                <SparklesCore
                                    id="insuranceSparkles"
                                    background="transparent"
                                    minSize={0.6}
                                    maxSize={1.4}
                                    particleDensity={100}
                                    className="w-full h-full"
                                    particleColor="#F5A623" // your primary color
                                />
                            </div>

                            <div className="relative z-10 space-y-2 leading-relaxed max-w-2xl">
                                <Typography variant="h6" color="text-inverse pt-1">
                                    United Alliances is a specialized insurance outsourcing partner built for agencies that want to scale without increasing operational pressure.
                                </Typography>
                                <Typography variant="h6" color="text-inverse pt-1 first:pt-0">
                                    Our assistants understand the entire insurance lifecycle — from quoting and endorsements to renewals, policy servicing, and document management. Because of this deep industry focus, we integrate seamlessly with your existing workflows and agency management systems.
                                </Typography>
                                <Typography variant="h6" color="text-inverse pt-1 first:pt-0">
                                    Instead of hiring and training new internal staff, agencies use United Alliances to reduce administrative workload, improve turnaround times, and maintain service quality as they grow.
                                </Typography>
                                <Typography variant="h6" color="text-inverse pt-1 first:pt-0">
                                    We don’t replace your team — we extend its capacity, allowing your producers and agents to focus on what drives revenue: selling policies, building relationships, and growing the agency.
                                </Typography>

                            </div>
                        </motion.div>

                    </div>
                </Container>
            </section>
        </RevealSection >
    );
}
