"use client";
import Container from "@ui/Container";
import RevealSection from "@ui/RevealSection";
import Typography from "@ui/Typography";

export default function WhoWeAre() {
    return (
        <RevealSection>
            <section className="bg-surface-fade-down py-8 sm:py-12 md:py-16 lg:py-20">
                <Container>
                    <div className="flex flex-col items-center text-center max-w-4xl mx-auto px-4">
                        <Typography
                            variant="h2"
                            weight="bold"
                            className="mb-8 tracking-tight text-primary sm:text-4xl md:text-5xl"
                        >
                            Who We are
                        </Typography>
                        <Typography
                            variant="h3"
                            weight="normal"
                            className="text-primary leading-snug md:leading-relaxed tracking-tight mb-6"
                        >
                            United Alliances empowers Insurance Agencies and Insurance Companies to scale operations efficiently by providing specialized Insurance Virtual Assistant support built exclusively for the insurance industry.

                        </Typography>
                        <Typography
                            variant="h3"
                            weight="normal"
                            className="text-primary leading-snug md:leading-relaxed tracking-tight"
                        >
                            We help agencies streamline quoting, renewals, policy servicing, and back-office workflows while maintaining compliance, accuracy, and service quality.
                        </Typography>
                    </div>
                </Container>
            </section>
        </RevealSection>
    );
}