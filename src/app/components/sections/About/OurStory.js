import Container from "@ui/Container";
import RevealSection from "@ui/RevealSection";
import Typography from "@ui/Typography";
import WorldMap from "@ui/WorldMap";
import InfiniteLogoScroll from "@ui/InfiniteLogoScroll";

export default function OurStory() {
    const logos = [
        {
            name: "ARRY'S",
            style: { color: "rgba(0,0,0,0.25)", fontWeight: "300", letterSpacing: "0.1em" },
        },
        {
            name: "zapier",
            style: { color: "var(--color-secondary)", fontWeight: "600" },
            prefix: "—",
        },
        {
            name: "do yoga",
            style: { color: "var(--color-secondary)", fontWeight: "400" },
        },
        { name: "scale", style: { color: "var(--color-secondary)", fontWeight: "300" } },
        {
            name: "vistapi",
            style: { color: "rgba(0,0,0,0.4)", fontWeight: "400" },
            prefix: "▼",
        },
    ];
    return (
        <section className="bg-surface-fade-up py-8 sm:py-12 md:py-16 lg:py-20 relative overflow-hidden">
            <RevealSection>
                {/* Background Dotted Map */}
                <div className="absolute inset-0 z-0 flex items-center justify-center opacity-[0.1] pointer-events-none">
                    <WorldMap className="w-full h-full max-w-7xl " />
                </div>

                <Container className="relative z-10">
                    <div className="flex flex-col items-center text-center max-w-4xl mx-auto px-4 mb-16">
                        {/* Heading */}
                        <Typography
                            variant="h2"
                            weight="bold"
                            className="mb-10 tracking-tight text-primary sm:text-4xl md:text-5xl lg:text-6xl"
                        >
                            Our Story
                        </Typography>

                        {/* Content */}
                        <div className="space-y-8">
                            <Typography
                                variant="h4"
                                weight="normal"
                                className="text-primary leading-snug md:leading-relaxed"
                            >
                                United Alliances was founded with a clear purpose: to solve the growing operational strain within insurance agencies. As workloads increased and compliance demands intensified, agencies needed more than generic outsourcing. They needed structured, insurance-trained support.

                            </Typography>

                            <Typography
                                variant="h4"
                                weight="normal"
                                className="text-primary leading-snug md:leading-relaxed"
                            >
                                By combining insurance-experienced professionals, documented workflows, and secure remote operations, we built an Outsourcing Service model that integrates seamlessly with agency teams.
                            </Typography>

                            <Typography
                                variant="h4"
                                weight="normal"
                                className="text-primary leading-snug md:leading-relaxed"
                            >
                                Today, we serve as an operational infrastructure partner, helping agencies reduce administrative burden, improve turnaround times, and scale confidently without increasing internal headcount.

                            </Typography>

                            {/*<Typography
                                variant="h4"
                                weight="normal"
                                className="text-primary leading-snug md:leading-relaxed"
                            >
                                From policy servicing and claims support to data management and client communications, our virtual assistants are trained to understand insurance processes, terminology, and timelines so you don’t have to start from scratch.
                            </Typography> */}

                            {/* <Typography
                                variant="h4"
                                weight="normal"
                                className="text-primary leading-snug md:leading-relaxed"
                            >
                                We work quietly in the background, handling the work that slows teams down, so your agents can focus on what matters most: closing business and serving clients.
                            </Typography> */}
                        </div>
                    </div>

                    {/* Logo Slider - Now outside the max-w-4xl but inside Container */}
                    <div className="w-full">
                        <InfiniteLogoScroll logos={logos} />
                    </div>
                </Container>
            </RevealSection>
        </section>
    );
}