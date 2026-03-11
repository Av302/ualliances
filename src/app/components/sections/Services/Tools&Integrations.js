import Container from "@ui/Container";
import RevealSection from "@ui/RevealSection";
import Typography from "@ui/Typography";
import Image from "next/image";
import { MessageSquare, Video, Phone, PhoneCall, Database, Shield, FileText, Settings } from "lucide-react";

const cardsData = [
    {
        type: "icons",
        pillTitle: "Agency Systems",
        subtitle: "We work directly inside your existing insurance systems no workflow changes required.",
        items: [
            { name: "Database", Icon: Database },
            { name: "Security", Icon: Shield },
            { name: "Documents", Icon: FileText },
            { name: "Settings", Icon: Settings }
        ],
        bottomText: "Our insurance VAs manage AMS systems, handle policy data, endorsements, renewals, and maintain accurate, compliant documentation.",
    },
    {
        type: "icons",
        pillTitle: "Communication & Billing",
        subtitle: "Fully aligned with your agency’s communication and financial workflows.",
        items: [
            { name: "Slack", Icon: MessageSquare },
            { name: "Zoom", Icon: Video },
            { name: "Teams", Icon: Phone },
            { name: "RingCentral", Icon: PhoneCall }
        ],
        bottomText: "From communication tracking to invoicing, reconciliation, and reporting, our team ensures efficient and accurate operations within your tools.",
    }
];

export default function ToolsAndIntegrations() {
    return (
        <RevealSection>
            <section className="bg-surface-fade-down py-16 md:py-20 lg:py-24">
                <Container>
                    {/* Header */}
                    <div className="text-center max-w-4xl mx-auto mb-16 lg:mb-20">
                        <Typography variant="h2" weight="bold" className="mb-6 tracking-tight">
                            Built on the Systems Insurance Agencies Trust
                        </Typography>
                        <Typography variant="h5" className="leading-relaxed text-primary/80 max-w-3xl mx-auto">
                            We integrate seamlessly with leading insurance agency management systems (AMS), CRMs, communication tools, and accounting platforms — ensuring smooth operations without disruption.
                        </Typography>
                    </div>

                    {/* Cards Container */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-10 mx-auto">
                        {cardsData.map((card, idx) => (
                            <div key={idx} className="relative mt-8">
                                {/* Dashed Card Container */}
                                <div className="bg-white rounded-[40px] pt-12 pb-6 w-full relative group">
                                    {/* Animated Dashed SVG Border */}
                                    <svg className="absolute inset-0 w-full h-full pointer-events-none rounded-[40px]" xmlns="http://www.w3.org/2000/svg">
                                        <rect
                                            x="2" y="2" width="calc(100% - 4px)" height="calc(100% - 4px)"
                                            rx="40" ry="40"
                                            fill="none"
                                            stroke="currentColor"
                                            strokeWidth="1.5"
                                            strokeDasharray="12 16"
                                            className="text-primary-dark/30 animate-border-dash transition-colors duration-300 group-hover:text-brand"
                                        />
                                    </svg>

                                    {/* Pill Overlap Header */}
                                    <div className="absolute -top-7 left-1/2 -translate-x-1/2 bg-[#E1E6EB] border border-primary-dark/20 rounded-full px-16 py-3 shadow-md z-10 w-fit">
                                        <Typography variant="h4" weight="bold" className="whitespace-nowrap text-primary">
                                            {card.pillTitle}
                                        </Typography>
                                    </div>

                                    <div className="text-center px-6 lg:px-10 flex flex-col items-center">
                                        <Typography variant="h6" className="mb-6 max-w-md mx-auto">
                                            {card.subtitle}
                                        </Typography>

                                        {/* Inner Solid Box */}
                                        <div className="bg-surface border border-soft rounded-[32px] p-8 sm:p-10 mb-6 w-full flex items-center justify-center">
                                            {card.type === "images" ? (
                                                <div className="grid grid-cols-2 gap-x-6 gap-y-12 items-center justify-items-center w-full">
                                                    {card.logos.map((logo, lIdx) => (
                                                        <div key={lIdx} className="relative w-[120px] sm:w-[150px] h-[35px] sm:h-[45px] transition-transform hover:scale-105 duration-300">
                                                            <Image
                                                                src={logo}
                                                                alt="Integration Logo"
                                                                fill
                                                                className="object-contain"
                                                            />
                                                        </div>
                                                    ))}
                                                </div>
                                            ) : (
                                                <div className="grid grid-cols-2 gap-y-10 gap-x-4 w-full">
                                                    {card.items.map((item, lIdx) => {
                                                        const IconComponent = item.Icon;
                                                        return (
                                                            <div key={lIdx} className="flex flex-col items-center text-center group/icon cursor-pointer hover:-translate-y-1 transition-transform duration-300">
                                                                <div className="w-[60px] h-[60px] rounded-[18px] bg-brand text-white flex items-center justify-center mb-4 transition-transform duration-300 group-hover/icon:scale-110 shadow-sm">
                                                                    <IconComponent size={28} strokeWidth={2} />
                                                                </div>
                                                                <Typography variant="small" weight="medium" className="text-primary/90">
                                                                    {item.name}
                                                                </Typography>
                                                            </div>
                                                        );
                                                    })}
                                                </div>
                                            )}
                                        </div>

                                        <Typography variant="small" weight="normal" className="text-primary/80 leading-relaxed max-w-sm mx-auto">
                                            {card.bottomText}
                                        </Typography>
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
