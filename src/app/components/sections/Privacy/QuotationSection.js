"use client";
import Container from "@ui/Container";
import PulseBadge from "@ui/PulseBadge";
import RevealSection from "@ui/RevealSection";
import Typography from "@ui/Typography";

export default function QuotationSection() {
    return (
        <RevealSection>
            <section className="bg-surface py-8 sm:py-12 md:py-16 lg:py-20">
                <Container>
                    {/* <div className="mt-32 mb-20 text-center lg:text-left"> */}
                    <Typography variant="h1" weight="bold" className="leading-tight">
                        We don&apos;t <span className="text-brand">sell your data.</span>
                    </Typography>
                    {/* </div> */}
                </Container>
            </section>
        </RevealSection>
    );
}












