"use client";
import Image from "next/image";
import Container from "@ui/Container";
import RevealSection from "@ui/RevealSection";
import Typography from "@ui/Typography";

const features = [
    {
        title: "Dedicated Insurance Talent",
        description:
            "Your Insurance Virtual Assistant works exclusively with your agency, fully aligned with your workflows, service standards, and performance expectations.",
    },
    {
        title: "Insurance-Specific Training",
        description:
            "Every assistant is trained in insurance operations, carrier communication, AMS systems, endorsements, renewals, and compliance from day one.",
    },
    {
        title: "Secure Remote Operations",
        description:
            "We operate with strict data protection, controlled system access, documented workflows, and secure infrastructure across all teams.",
    },
];

export default function ConnectedModel() {
    return (
        <section className="bg-surface-fade-down py-8 sm:py-12 md:py-16 lg:py-20">
            <RevealSection>
                <Container>
                    <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-0">

                        {/* ── Left: Feature list ── */}
                        <div className="flex flex-col gap-10 sm:gap-12 lg:gap-14 lg:w-[35%] text-center lg:text-left">
                            {features.map((feature, index) => (
                                <div key={index}>
                                    <Typography
                                        variant="h4"
                                        weight="bold"
                                        className="mb-2 tracking-tight"
                                    >
                                        {feature.title}
                                    </Typography>
                                    <Typography
                                        variant="h6"
                                        className="leading-relaxed max-w-xs mx-auto lg:mx-0"
                                    >
                                        {feature.description}
                                    </Typography>
                                </div>
                            ))}
                        </div>

                        {/* ── Center: Graphic ── */}
                        <div className="lg:w-[30%] flex items-center justify-center">
                            <div className="relative w-56 h-56 sm:w-64 sm:h-64 md:w-72 md:h-72 lg:w-80 lg:h-80">
                                <Image
                                    src="/images/team/aboutgraphic.png"
                                    alt="Connected Model Graphic"
                                    fill
                                    className="object-contain"
                                />
                            </div>
                        </div>

                        {/* ── Right: Heading ── */}
                        <div className="lg:w-[35%] text-center lg:text-left">
                            <Typography
                                variant="h2"
                                weight="bold"
                                className="tracking-tight leading-tight"
                            >
                                One Connected Model.{" "}
                                <br className="hidden sm:block" />
                                Built for Insurance Scale.
                            </Typography>
                        </div>

                    </div>
                </Container>
            </RevealSection>
        </section>
    );
}