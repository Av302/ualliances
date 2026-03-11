"use client";
import { motion } from "framer-motion";
import Container from "@ui/Container";
import RevealSection from "@ui/RevealSection";
import Typography from "@ui/Typography";
import AutoScrollList from "@ui/AutoScrollList";
import { GlowingEffect } from "@ui/GlowingEffect";
import { BadgeDollarSign, GraduationCap, Lock, Server, ShieldCheck } from "lucide-react";

const benefits = [
    {
        icon: <ShieldCheck />,
        title: "Up to 60% Lower Operational Cost",
        description: "Compared to in-house hiring, without payroll burden or overhead expenses.",
    },
    {
        icon: <Server />,
        title: "Dedicated, Full-Time Insurance VA",
        description: "Your assistant works exclusively within your agency’s workflows and systems.",
    },
    {
        icon: <GraduationCap />,
        title: "Flexible, Scalable Engagement",
        description: "Increase or adjust support as your agency grows.",
    },
    {
        icon: <Lock />,
        title: "No Recruitment or HR Management",
        description: "We handle hiring, onboarding, training, and performance oversight.",
    },
    {
        icon: <BadgeDollarSign />,
        title: "Transparent, Predictable Pricing",
        description: "One fixed monthly investment. No hidden costs.",
    },
];

const complianceItems = [
    "Ongoing Compliance Training",
    "Data Privacy–First Framework",
    "ISO 27001–Aligned Practices",
    "NDA-Protected Insurance Assistants",
    "Secure Remote Infrastructure",
];

export default function SaveWithUsSection() {
    return (
        <RevealSection>
            {/* 🔝 TOP SECTION WITH GRADIENT BACKGROUND */}
            <section
                className="bg-solution-section py-8 sm:py-12 md:py-16 lg:py-20 relative overflow-hidden"
            >
                <Container>
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
                        {/* LEFT — HEADING + BENEFITS */}
                        <div className="lg:col-span-7">
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5 }}
                                viewport={{ once: true }}
                            >
                                <Typography
                                    variant="h2"
                                    weight="bold"
                                    className="mb-4 leading-tight"
                                >
                                    Why Agencies Save With United Alliances?
                                </Typography>
                                <Typography variant="h5" className="mb-12 max-w-xl leading-relaxed">
                                    Built to reduce operational costs, increase efficiency, and scale insurance agencies without adding headcount.
                                    Getting started is simple and risk-free.
                                </Typography>
                            </motion.div>

                            <div className="space-y-8">
                                {benefits.map((benefit, index) => (
                                    <motion.div
                                        key={index}
                                        initial={{ opacity: 0, x: -20 }}
                                        whileInView={{ opacity: 1, x: 0 }}
                                        transition={{ duration: 0.5, delay: index * 0.1 }}
                                        viewport={{ once: true }}
                                        className="flex items-start gap-6 group"
                                    >
                                        {/* Circle Icon - Large White Circle */}
                                        <div className="flex-shrink-0 w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-white flex text-primary items-center justify-center shadow-sm transition-transform duration-300 group-hover:scale-110">
                                            {benefit.icon}
                                        </div>

                                        {/* Text Content */}
                                        <div>
                                            <Typography variant="h4" weight="bold" className="mb-1">
                                                {benefit.title}
                                            </Typography>
                                            <Typography variant="h6" className="opacity-80">
                                                {benefit.description}
                                            </Typography>
                                        </div>
                                    </motion.div>
                                ))}
                            </div>
                        </div>

                        {/* RIGHT — TRUST & COMPLIANCE CARD (Using WhyChooseSection pattern) */}
                        <div className="lg:col-span-5 lg:sticky lg:top-32">
                            <Card>
                                <Typography variant="h4" weight="bold" className="mb-4">
                                    Trust & Compliance
                                </Typography>

                                <Typography variant="h5" className="mb-6">
                                    Security and confidentiality are foundational in insurance operations.
                                </Typography>

                                <Typography variant="h6" className="mb-6 opacity-70">
                                    Our processes protect client data, policies, and agency systems at every stage.
                                </Typography>

                                {/* Auto Scrolling Compliance List */}
                                <AutoScrollList items={complianceItems} />
                            </Card>
                        </div>
                    </div>
                </Container>
            </section>
        </RevealSection>
    );
}

/**
 * Reusable Card component from WhyChooseSection pattern
 */
function Card({ children, className = "" }) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className={`bg-surface relative border border-primary-dark/10 rounded-[32px] p-8 sm:p-10 md:p-12 shadow-sm ${className}`}
        >
            {/* <GlowingEffect
                blur={1}
                borderWidth={3}
                spread={80}
                glow={true}
                disabled={false}
                proximity={64}
                inactiveZone={0.01}
            /> */}
            <div className="relative z-10">{children}</div>
        </motion.div>
    );
}