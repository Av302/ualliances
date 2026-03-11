"use client";
import Container from "@ui/Container";
import RevealSection from "@ui/RevealSection";
import Typography from "@ui/Typography";

const PieceMindCard = ({ number, image, title, description }) => (
    <div className="bg-white rounded-[30px] border border-dark flex flex-col h-full overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
        {/* Image Container with Floating Badge and Fade Gradient */}
        <div className="relative w-full h-[200px] sm:h-[250px] md:h-[300px] lg:h-[350px]">
            <img
                src={image}
                alt={title}
                className="w-full h-full object-cover"
            />
            {/* White Fade Gradient at Bottom to blend with content area */}
            <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-white via-white/40 to-transparent" />
        </div>

        {/* Content Area */}
        <div className="px-6 pb-6 pt-4">
            <Typography variant="h4" weight="bold" className="mb-3">
                {title}
            </Typography>
            <Typography variant="small" className="leading-relaxed text-primary/80">
                {description}
            </Typography>
        </div>
    </div>
);

export default function PieceMind() {
    const assistantCards = [
        {
            image: "/images/PrivacyPage/image1.jpeg",
            title: "Secure Workforce Infrastructure",
            description: "All United Alliances team members operate within controlled, monitored remote environments. Access is role-based, device-restricted, and governed by strict confidentiality agreements."
        },
        {
            image: "/images/PrivacyPage/image2.jpeg",
            title: "Encrypted Data Handling",
            description: "Client information is protected using encryption protocols for data in transit and at rest. We implement secure access controls to prevent unauthorized exposure."
        },
        {
            image: "/images/PrivacyPage/image3.jpeg",
            title: "Compliance-Driven Operations",
            description: "Our workflows are designed to align with CCPA principles, industry best practices, and documented security frameworks to support responsible data processing."
        }
    ];

    return (
        <RevealSection>
            <section className="bg-surface py-8 sm:py-12 md:py-16 lg:py-20">
                <Container>
                    {/* Header */}
                    <div className="mb-16">
                        <Typography variant="h2" weight="bold" className="mb-6">
                            Greater peace of mind
                        </Typography>
                        <Typography variant="h5" className="max-w-3xl leading-relaxed mb-8">
                            Protect customer data end to end with structured safeguards, secure systems, and compliance-driven operations built specifically for insurance agencies.
                        </Typography>
                        <a href="/privacy/privacy-policy" className="inline-block px-6 py-2 bg-gray border border-dark rounded-full text-[13px] font-semibold cursor-pointer hover:bg-gray/10 transition-colors">
                            <Typography variant="h6" weight="bold">
                                Review Privacy Statement
                            </Typography>
                        </a>
                    </div>

                    {/* Cards Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {assistantCards.map((card, index) => (
                            <PieceMindCard key={index} {...card} />
                        ))}
                    </div>
                </Container>
            </section>
        </RevealSection>
    );
}
