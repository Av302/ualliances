"use client";
import { useEffect, useRef } from "react";
import { motion, useInView, useMotionValue, useSpring, useTransform } from "framer-motion";
import Container from "@ui/Container";
import PulseBadge from "@ui/PulseBadge";
import RevealSection from "@ui/RevealSection";
import Typography from "@ui/Typography";

const stats = [
    {
        value: "95%",
        label: "Client Retention Rate",
        description: "We support long-term agency partnerships by delivering consistent, structured operational support across quoting, renewals, and policy servicing."
    },
    {
        value: "21 days",
        label: "Average Onboarding Time",
        description: "Our structured transition process allows Insurance Virtual Assistants to integrate quickly into your agency workflows and AMS systems."
    },
    {
        value: "4.9/5",
        label: "Client Satisfaction Rating",
        description: "Insurance Agencies value our compliance-driven processes, documentation accuracy, and measurable operational results."
    },
    {
        value: "40%",
        label: "Less Admin Workload",
        description: "Our Outsourcing Service model helps agencies reclaim time, improve turnaround speed, and scale without increasing in-house staff."
    },
];

function CountUp({ value }) {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, amount: 0.2 });

    // Parse the value: "95%" -> 95, "%"
    const match = value.match(/(\d+)/);
    const target = match ? parseInt(match[0], 10) : 0;
    const prefix = value.slice(0, match.index);
    const suffix = value.slice(match.index + match[0].length);

    const count = useMotionValue(0);
    const springValue = useSpring(count, {
        stiffness: 50,
        damping: 20,
        restDelta: 0.001
    });
    const displayValue = useTransform(springValue, (latest) => Math.round(latest));

    useEffect(() => {
        if (isInView) {
            count.set(target);
        }
    }, [isInView, count, target]);

    return (
        <span ref={ref}>
            {prefix}
            <motion.span>{displayValue}</motion.span>
            {suffix}
        </span>
    );
}

export default function AboutHero() {
    return (
        <RevealSection>
            <section className="bg-surface py-8 sm:py-12 md:py-16 lg:py-20">
                <Container>
                    {/* Trusted Badge */}
                    <div className="mb-8">
                        <PulseBadge
                            normalContent="Trusted by"
                            boldContent="100+ insurance agencies nationwide."
                        />
                    </div>

                    {/* Main Heading */}
                    <div className="max-w-4xl mb-16">
                        <Typography
                            variant="h2"
                            weight="bold"
                            className="leading-[1.1] tracking-tight"
                        >
                            Built for Insurance.<br />
                            Powered by People.
                        </Typography>
                    </div>

                    {/* Stats Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-12">
                        {stats.map((stat, index) => (
                            <div key={index} className="flex flex-col">
                                <Typography
                                    variant="h2"
                                    color="text-brand"
                                    weight="bold"
                                    className="mb-4 text-5xl md:text-6xl"
                                >
                                    <CountUp value={stat.value} />
                                </Typography>
                                <Typography
                                    variant="h4"
                                    weight="bold"
                                    className="text-primary mb-3"
                                >
                                    {stat.label}
                                </Typography>
                                <Typography
                                    variant="h6"
                                    className="leading-relaxed max-w-[280px]"
                                >
                                    {stat.description}
                                </Typography>
                            </div>
                        ))}
                    </div>
                </Container>
            </section>
        </RevealSection>
    );
}