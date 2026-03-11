import { ArrowUpRight } from "lucide-react";
import { SparklesCore } from "@ui/Sparkels";
import Container from "@ui/Container";
import RevealSection from "@ui/RevealSection";
import Typography from "@ui/Typography";

const servicesData = [
    {
        titlePart1: "Insurance",
        titlePart2: "Virtual Assistant",
        description: "Comprehensive insurance back-office support designed to reduce workload, improve turnaround times, and strengthen client servicing operations.",
        features: [
            "Policy Servicing & Endorsements",
            "Quoting & Application Processing",
            "Renewals & Retention Support",
            "Carrier Follow-Ups & Documentation"
        ],
        btnText: "Discover All Services"
    },
    {
        titlePart1: "Insurance",
        titlePart2: "Accounting Services",
        description: "Insurance-focused accounting and financial management support to ensure compliance, reporting accuracy, and operational clarity standards.", features: [
            "Agency Bill & Direct Bill Reconciliation",
            "Commission Tracking & Reporting",
            "Premium Finance Coordination",
            "Financial Data Cleanup & Reporting"
        ],
        btnText: "Discover All Services"
    }
];

export default function CoreService() {
    return (
        <RevealSection>
            <section className="bg-insurance-info-section py-12 md:py-16 lg:py-20">
                <Container>
                    {/* Header */}
                    <div className="text-center max-w-4xl mx-auto mb-12">
                        <Typography variant="h2" weight="bold" className="mb-6 tracking-tight">
                            Explore Our Core Services
                        </Typography>
                        <Typography variant="h5" className="leading-relaxed">
                            We deliver specialized insurance operations support through dedicated virtual assistants and insurance-focused accounting solutions — built to streamline workflows, improve accuracy, and scale agency performance.
                        </Typography>
                    </div>

                    {/* Cards Grid */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                        {servicesData.map((service, idx) => (
                            <div
                                key={idx}
                                className="relative overflow-hidden bg-white rounded-[24px] lg:rounded-[32px] p-8 lg:p-10 border border-soft flex flex-col h-full transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
                            >
                                {/* Sparkles Background */}
                                <div className="absolute inset-0 pointer-events-none">
                                    <SparklesCore
                                        id={`coreServiceSparkles-${idx}`}
                                        background="transparent"
                                        minSize={0.4}
                                        maxSize={1.4}
                                        particleDensity={60}
                                        className="w-full h-full"
                                        particleColor="#0d0d0dff"
                                    />
                                </div>

                                {/* Content Wrapper */}
                                <div className="relative z-10 flex flex-col h-full">
                                    {/* Card Header Area */}
                                    <div className="flex justify-between items-start mb-6">
                                        <div>
                                            <Typography variant="h4" weight="bold" className="leading-tight">
                                                {service.titlePart1}
                                            </Typography>
                                            <Typography variant="h4" weight="bold" className="leading-tight">
                                                {service.titlePart2}
                                            </Typography>
                                        </div>
                                        <div className="w-10 h-10 bg-brand rounded-2xl flex items-center justify-center flex-shrink-0 ml-4">
                                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                <path d="M21 15C21 15.5304 20.7893 16.0391 20.4142 16.4142C20.0391 16.7893 19.5304 17 19 17H7L3 21V5C3 4.46957 3.21071 3.96086 3.58579 3.58579C3.96086 3.21071 4.46957 3 5 3H19C19.5304 3 20.0391 3.21071 20.4142 3.58579C20.7893 3.96086 21 4.46957 21 5V15Z" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                            </svg>
                                        </div>
                                    </div>

                                    {/* Divider Line */}
                                    <hr className="border-t border-soft mb-6" />

                                    {/* Description */}
                                    <Typography variant="h6" weight="normal" className="leading-relaxed text-primary/80 mb-8">
                                        {service.description}
                                    </Typography>

                                    {/* Features List */}
                                    <ul className="space-y-4 mb-10 flex-grow">
                                        {service.features.map((feature, fIdx) => (
                                            <li key={fIdx} className="flex items-center gap-3">
                                                <div className="flex-shrink-0 w-6 h-6 rounded-full bg-brand flex items-center justify-center">
                                                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                        <path d="M20 6L9 17L4 12" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                                                    </svg>
                                                </div>
                                                <Typography variant="h6" weight="medium" className="text-primary/90">
                                                    {feature}
                                                </Typography>
                                            </li>
                                        ))}
                                    </ul>

                                    {/* Action Button */}
                                    <div>
                                        <button className="group btn-brand-hover pr-3 pl-6 py-3 border border-primary-dark rounded-full flex items-center gap-3 cursor-pointer">
                                            <Typography variant="h6" weight="semibold">
                                                {service.btnText}
                                            </Typography>

                                            <span className="bg-icon-circle w-8 h-8 flex items-center justify-center rounded-full bg-dark text-inverse">
                                                <ArrowUpRight size={16} className="arrow-icon transition-transform duration-300 ease-in-out" />
                                            </span>
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </Container>
            </section>
        </RevealSection>
    );
}
