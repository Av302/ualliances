"use client";
import Container from "@ui/Container";
import PulseBadge from "@ui/PulseBadge";
import RevealSection from "@ui/RevealSection";
import Typography from "@ui/Typography";

const securityFeatures = [
    {
        icon: (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M21 15C21 15.5304 20.7893 16.0391 20.4142 16.4142C20.0391 16.7893 19.5304 17 19 17H7L3 21V5C3 4.46957 3.21071 3.96086 3.58579 3.58579C3.96086 3.21071 4.46957 3 5 3H19C19.5304 3 20.0391 3.21071 20.4142 3.58579C20.7893 3.96086 21 4.46957 21 5V15Z" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
        ),
        text: (<>Data Protection in Transit<br />& At Rest</>),
    },
    {
        icon: (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M21 15C21 15.5304 20.7893 16.0391 20.4142 16.4142C20.0391 16.7893 19.5304 17 19 17H7L3 21V5C3 4.46957 3.21071 3.96086 3.58579 3.58579C3.96086 3.21071 4.46957 3 5 3H19C19.5304 3 20.0391 3.21071 20.4142 3.58579C20.7893 3.96086 21 4.46957 21 5V15Z" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
        ),
        text: (<>Role-Based Access<br />& Workforce Security</>),
    },
    {
        icon: (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M21 15C21 15.5304 20.7893 16.0391 20.4142 16.4142C20.0391 16.7893 19.5304 17 19 17H7L3 21V5C3 4.46957 3.21071 3.96086 3.58579 3.58579C3.96086 3.21071 4.46957 3 5 3H19C19.5304 3 20.0391 3.21071 20.4142 3.58579C20.7893 3.96086 21 4.46957 21 5V15Z" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
        ),
        text: "Compliance-Aligned Operations",
    },
];

export default function PrivacyHero() {
    return (
        <RevealSection>
            <section className="bg-surface-fade-down py-8 sm:py-12 md:py-16 lg:py-20">
                <Container>
                    {/* Badge */}
                    <PulseBadge
                        normalContent="Security & Privacy"
                        boldContent="Compliance"
                        className="mb-8"
                    />

                    {/* Heading */}
                    <Typography variant="h2" weight="bold" className="max-w-4xl mb-8 leading-[1.05] tracking-tight">
                        Keep customer
                        <span className="text-brand"> data safe</span>
                    </Typography>

                    {/* Description */}
                    <Typography variant="h5" className="max-w-xl leading-relaxed mb-8">
                        Protect client and policyholder data end-to-end while meeting U.S. data privacy and regulatory requirements. United Alliances is built to safeguard sensitive insurance information with structured controls, secure remote operations, and compliance-focused workflows..
                    </Typography>

                    {/* Features Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
                        {securityFeatures.map((feature, index) => (
                            <div
                                key={index}
                                className="bg-white rounded-[32px] p-8 border border-soft flex items-center gap-6 transition-all duration-300 hover:shadow-lg hover:-translate-y-1"
                            >
                                <div className="w-14 h-14 sm:w-16 sm:h-16 flex-shrink-0 bg-brand rounded-2xl flex items-center justify-center">
                                    {feature.icon}
                                </div>
                                <Typography variant="h6" weight="bold" className="leading-snug">
                                    {feature.text}
                                </Typography>
                            </div>
                        ))}
                    </div>
                </Container>
            </section>
        </RevealSection>
    );
}