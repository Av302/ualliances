import Container from "@ui/Container";
import RevealSection from "@ui/RevealSection";
import Typography from "@ui/Typography";

const cardsData = [
    {
        title: "Dedicated Talent Model",
        description: "Each agency gets a full-time insurance-focused virtual assistant aligned with your workflows, carriers, and AMS systems.",
    },
    {
        title: "Industry-Specific Training",
        description: "Our professionals are trained in insurance operations, including quoting, endorsements, renewals, servicing, and compliance.",
    },
    {
        title: "Secure Infrastructure Systems",
        description: "We use secure remote environments with role-based access, encryption, and strict controls to protect client data.",
    },
    {
        title: "Process-Driven Operations",
        description: "Structured workflows, SOPs, quality checks, and tracking ensure consistent, compliant, and reliable operations.",
    }
];

export default function SubSection() {
    return (
        <RevealSection>
            <section className="bg-surface-fade-full py-12 md:py-16 lg:py-20">
                <Container>
                    {/* Header */}
                    <div className="text-center max-w-4xl mx-auto mb-12">
                        <Typography variant="h2" weight="bold" className="mb-6 tracking-tight">
                            Built as the operational backbone for modern insurance agencies
                        </Typography>
                        <Typography variant="h5" className="leading-relaxed">
                            United Alliances delivers structured insurance operations support
                            <br className="hidden md:block" />
                            through a proven service model designed to reduce risk, increase
                            <br className="hidden md:block" />
                            efficiency, and scale agency growth without increasing internal overhead.
                        </Typography>
                    </div>

                    {/* Cards Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
                        {cardsData.map((card, idx) => (
                            <div
                                key={idx}
                                className="bg-white rounded-[24px] lg:rounded-[32px] p-6 lg:p-8 border border-soft transition-all duration-300 hover:shadow-lg hover:-translate-y-1"
                            >
                                <div className="w-14 h-14 bg-brand rounded-2xl flex items-center justify-center mb-6">
                                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M21 15C21 15.5304 20.7893 16.0391 20.4142 16.4142C20.0391 16.7893 19.5304 17 19 17H7L3 21V5C3 4.46957 3.21071 3.96086 3.58579 3.58579C3.96086 3.21071 4.46957 3 5 3H19C19.5304 3 20.0391 3.21071 20.4142 3.58579C20.7893 3.96086 21 4.46957 21 5V15Z" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                </div>
                                <Typography variant="h5" weight="bold" className="mb-3">
                                    {card.title}
                                </Typography>
                                <Typography variant="small" className="leading-relaxed">
                                    {card.description}
                                </Typography>
                            </div>
                        ))}
                    </div>
                </Container>
            </section>
        </RevealSection>
    );
}
