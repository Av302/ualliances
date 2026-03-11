"use client";
import Image from "next/image";
import Container from "@ui/Container";
import RevealSection from "@ui/RevealSection";
import Typography from "@ui/Typography";

const sections = [
    {
        heading: "Our Vision",
        description:
            "Our vision is to become the leading Insurance Operations Infrastructure Partner for Insurance Agencies and Insurance Companies worldwide. We aim to redefine how agencies scale by delivering structured Insurance Virtual Assistant support that strengthens compliance, improves efficiency, and protects long- term client relationships.",
        card: {
            image: "/images/aboutPage/ourvision.jpg",
            title: "Operational Excellence",
            description:
                "We build scalable systems, trained teams, and compliance-driven workflows that support sustainable agency growth.",
        },
    },
    {
        heading: "Our Mission",
        description:
            "Our mission is to reduce operational pressure inside insurance agencies by providing specialized outsourcing solutions built exclusively for the insurance industry. Through trained professionals, documented processes, and secure remote operations, we help agencies improve turnaround times, reduce errors, and scale without increasing internal overhead.",
        card: {
            image: "/images/aboutPage/ourmission.png",
            title: "Insurance-Only Focus",
            description:
                "Every assistant is trained in insurance workflows, terminology, and policy lifecycle management.",
        },
    },
];

export default function VisionMission() {
    return (
        <RevealSection>
            <section className="bg-surface py-8 sm:py-12 md:py-16 lg:py-20">
                <div className="flex flex-col gap-20 sm:gap-24 lg:gap-32">

                    {/* ── Section 1: Who We Are ────────────────── */}
                    {/* Heading left on light, card right overlapping into dark */}
                    <div className="relative">
                        {/* Light heading area */}
                        <div className="relative z-10 pb-50 sm:pb-55 lg:pb-20">
                            <Container>
                                <Typography
                                    variant="h2"
                                    weight="bold"
                                    className="tracking-tight text-center lg:text-left"
                                >
                                    {sections[0].heading}
                                </Typography>
                            </Container>

                            {/* Card — Right side */}
                            <div className="absolute bottom-0 translate-y-1/2 z-30 left-1/2 -translate-x-1/2 lg:translate-x-0 lg:left-auto lg:right-[calc(50%-560px)]">
                                <InfoCard {...sections[0].card} />
                            </div>
                        </div>

                        {/* Dark band with description */}
                        <div className="bg-dark pt-44 pb-8 sm:pt-48 sm:pb-10 lg:pt-10 lg:pb-10">
                            <Container>
                                <div className="max-w-xl text-center mx-auto lg:text-left lg:mx-0">
                                    <Typography
                                        variant="h5"
                                        weight="normal"
                                        color="text-inverse"
                                        className="opacity-90 leading-relaxed"
                                    >
                                        {sections[0].description}
                                    </Typography>
                                </div>
                            </Container>
                        </div>
                    </div>

                    {/* ── Section 2: Who We Serve ────────────────── */}
                    {/* Card left overlapping, heading right on light */}
                    <div className="relative">
                        {/* Light heading area */}
                        <div className="relative z-10 pb-50 sm:pb-55 lg:pb-20">
                            <Container>
                                <div className="flex justify-center lg:justify-end">
                                    <Typography
                                        variant="h2"
                                        weight="bold"
                                        className="tracking-tight text-center lg:text-right"
                                    >
                                        {sections[1].heading}
                                    </Typography>
                                </div>
                            </Container>

                            {/* Card — Left side */}
                            <div className="absolute bottom-0 translate-y-1/2 z-30 left-1/2 -translate-x-1/2 lg:translate-x-0 lg:left-[calc(50%-560px)]">
                                <InfoCard {...sections[1].card} />
                            </div>
                        </div>

                        {/* Dark band with description */}
                        <div className="bg-dark pt-44 pb-8 sm:pt-48 sm:pb-10 lg:pt-10 lg:pb-10">
                            <Container>
                                <div className="max-w-xl text-center mx-auto lg:text-right lg:ml-auto lg:mr-0">
                                    <Typography
                                        variant="h5"
                                        weight="normal"
                                        color="text-inverse"
                                        className="opacity-90 leading-relaxed"
                                    >
                                        {sections[1].description}
                                    </Typography>
                                </div>
                            </Container>
                        </div>
                    </div>

                </div>
            </section>
        </RevealSection>
    );
}

function InfoCard({ number, image, title, description }) {
    return (
        <div className="w-64 sm:w-72 md:w-80 bg-[#FFFFFF] rounded-2xl lg:mt-65 overflow-hidden shadow-xl border border-dark-primary">
            {/* Image */}
            <div className="relative h-50 sm:h-60 md:h-70 overflow-hidden">
                <Image
                    src={image}
                    alt={title}
                    // width={400}
                    // height={900}
                    fill
                    className="object-cover"
                />
                {/* Bottom fade */}
                <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-white via-white/70 to-transparent" />
            </div>

            {/* Content */}
            <div className="px-5 pb-5 pt-2 sm:px-6 sm:pb-6">
                <Typography
                    variant="h4"
                    weight="bold"
                    className="mb-1.5"
                >
                    {title}
                </Typography>
                <Typography
                    variant="small"
                    weight="normal"
                    className="opacity-60 leading-relaxed"
                >
                    {description}
                </Typography>
            </div>
        </div>
    );
}
