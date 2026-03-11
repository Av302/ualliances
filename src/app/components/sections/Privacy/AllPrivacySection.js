import Container from "@ui/Container";
import RevealSection from "@ui/RevealSection";
import Typography from "@ui/Typography";
import { ChevronRight } from "lucide-react";

const PrivacyCard = ({ icon, title, description, buttonText, onButtonClick }) => (
    <div className="bg-white rounded-[32px] p-6 md:p-8 border border-dark flex flex-col h-full transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
        {/* Icon Container */}
        <div className="w-14 h-14 bg-dark rounded-2xl flex items-center justify-center text-inverse mb-6 flex-shrink-0">
            {icon}
        </div>

        {/* Title */}
        <Typography variant="h4" weight="bold" className="mb-4">
            {title}
        </Typography>

        {/* Description */}
        <Typography variant="h6" className="leading-relaxed mb-6 flex-grow">
            {description}
        </Typography>

        {/* Action Button */}
        <a
            href="/privacy/privacy-policy"
            className="w-full flex items-center cursor-pointer justify-center gap-2 py-3 px-6 rounded-full bg-gray border border-dark hover:bg-surface transition-colors"
        >
            <Typography variant="h6">
                {buttonText}
            </Typography>
            <ChevronRight size={16} />
        </a>
    </div>
);

export default function AllPrivacySection() {
    const privacyCards = [
        {
            title: "Protect personal data",
            description: "We outline how client and user information is collected, processed, stored, and protected across all United Alliances services.",
            buttonText: "Review Our Privacy Policy",
            icon: (
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M21 15C21 15.5304 20.7893 16.0391 20.4142 16.4142C20.0391 16.7893 19.5304 17 19 17H7L3 21V5C3 4.46957 3.21071 3.96086 3.58579 3.58579C3.96086 3.21071 4.46957 3 5 3H19C19.5304 3 20.0391 3.21071 20.4142 3.58579C20.7893 3.96086 21 4.46957 21 5V15Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
            )
        },
        {
            title: "Clear data ownership standards",
            description: "Clients retain ownership of their data. We define access rights, data usage boundaries, and procedures for retrieval or deletion.",
            buttonText: "View Data Ownership & Rights",
            icon: (
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M21 15C21 15.5304 20.7893 16.0391 20.4142 16.4142C20.0391 16.7893 19.5304 17 19 17H7L3 21V5C3 4.46957 3.21071 3.96086 3.58579 3.58579C3.96086 3.21071 4.46957 3 5 3H19C19.5304 3 20.0391 3.21071 20.4142 3.58579C20.7893 3.96086 21 4.46957 21 5V15Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
            )
        },
        {
            title: "Enterprise-level safeguards",
            description: "Our security framework includes encryption, role-based access, workforce NDAs, secure remote operations, and compliance-driven workflows.",
            buttonText: "Explore Security & Compliance",
            icon: (
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M21 15C21 15.5304 20.7893 16.0391 20.4142 16.4142C20.0391 16.7893 19.5304 17 19 17H7L3 21V5C3 4.46957 3.21071 3.96086 3.58579 3.58579C3.96086 3.21071 4.46957 3 5 3H19C19.5304 3 20.0391 3.21071 20.4142 3.58579C20.7893 3.96086 21 4.46957 21 5V15Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
            )
        },
        {
            title: "Healthcare and sensitive data protection",
            description: "We apply structured safeguards when handling regulated or sensitive information in accordance with industry requirements.",
            buttonText: "View HIPAA & Safeguards",
            icon: (
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M21 15C21 15.5304 20.7893 16.0391 20.4142 16.4142C20.0391 16.7893 19.5304 17 19 17H7L3 21V5C3 4.46957 3.21071 3.96086 3.58579 3.58579C3.96086 3.21071 4.46957 3 5 3H19C19.5304 3 20.0391 3.21071 20.4142 3.58579C20.7893 3.96086 21 4.46957 21 5V15Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
            )
        },
        {
            title: "Inclusive and accessible design",
            description: "We are committed to maintaining digital accessibility standards to ensure equal access to our services and resources.",
            buttonText: "Read Accessibility Statement",
            icon: (
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M21 15C21 15.5304 20.7893 16.0391 20.4142 16.4142C20.0391 16.7893 19.5304 17 19 17H7L3 21V5C3 4.46957 3.21071 3.96086 3.58579 3.58579C3.96086 3.21071 4.46957 3 5 3H19C19.5304 3 20.0391 3.21071 20.4142 3.58579C20.7893 3.96086 21 4.46957 21 5V15Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
            )
        },
        {
            title: "Clear service guidelines",
            description: "Our Terms define service scope, responsibilities, acceptable use, and contractual protections for both parties.",
            buttonText: "Review Terms of Service",
            icon: (
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M21 15C21 15.5304 20.7893 16.0391 20.4142 16.4142C20.0391 16.7893 19.5304 17 19 17H7L3 21V5C3 4.46957 3.21071 3.96086 3.58579 3.58579C3.96086 3.21071 4.46957 3 5 3H19C19.5304 3 20.0391 3.21071 20.4142 3.58579C20.7893 3.96086 21 4.46957 21 5V15Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
            )
        },
    ];

    return (
        <RevealSection>
            <section className="bg-surface-fade-up py-8 sm:py-12 md:py-16 lg:py-20">
                <Container>
                    {/* Upper Header */}
                    <div className="mb-15">
                        <Typography variant="h2" weight="bold" className="mb-8">
                            Greater peace of mind
                        </Typography>
                        <Typography variant="h5" className="leading-relaxed mb-8">
                            United Alliances protects sensitive insurance data with structured safeguards, documented compliance controls, and secure operational infrastructure designed to scale with your agency.

                        </Typography>
                        <button className="px-6 py-2 bg-gray border border-dark rounded-full cursor-pointer">
                            <Typography variant="h6" weight="bold">
                                Review Privacy Statement
                            </Typography>
                        </button>
                    </div>

                    {/* Top Cards Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-15">
                        {privacyCards.map((card, idx) => (
                            <PrivacyCard key={idx} {...card} />
                        ))}
                    </div>

                    {/* Middle Call-out Banner */}
                    <div className="bg-surface border border-dark rounded-[32px] p-8 md:p-10 lg:p-12 mb-15 relative overflow-hidden">
                        <Typography variant="h5" className="leading-relaxed">
                            United Alliances builds its operations with privacy and data protection at the core. Our systems, workforce controls, and documented processes align with the {" "}
                            <span className="text-brand"> California Consumer Privacy Act (CCPA) </span>
                            and industry security standards, reinforcing our commitment to responsible data handling, transparency, and client trust.

                        </Typography>
                    </div>

                </Container>
            </section>
        </RevealSection>
    );
}