import {
    BedSingle, Store, BriefcaseMedical, Radio,
    ShoppingCart, Factory, Utensils, Code,
    Pickaxe, Landmark, Video, Link, ArrowUpRight
} from "lucide-react";
import Container from "@ui/Container";
import RevealSection from "@ui/RevealSection";
import Typography from "@ui/Typography";
import { GlowingEffect } from "@ui/GlowingEffect";

const industries = [
    { name: "Hospitality", Icon: BedSingle, color: "text-[#4A85F6]", bg: "bg-[#F0F5FE]" },
    { name: "Retail", Icon: Store, color: "text-[#22C55E]", bg: "bg-[#F0FDF4]" },
    { name: "Health", Icon: BriefcaseMedical, color: "text-[#EF4444]", bg: "bg-[#FEF2F2]" },
    { name: "Telecommunication", Icon: Radio, color: "text-[#8B5CF6]", bg: "bg-[#F5F3FF]" },
    { name: "E-commerce", Icon: ShoppingCart, color: "text-[#EAB308]", bg: "bg-[#FEFCE8]" },
    { name: "Manufacturing", Icon: Factory, color: "text-[#475569]", bg: "bg-[#F8FAFC]" },
    { name: "Food", Icon: Utensils, color: "text-[#F97316]", bg: "bg-[#FFF7ED]" },
    { name: "IT Industry", Icon: Code, color: "text-[#0EA5E9]", bg: "bg-[#F0F9FF]" },
    { name: "Mining", Icon: Pickaxe, color: "text-[#78716C]", bg: "bg-[#FAF7F5]" },
];

export default function IndustriesWeServe() {
    return (
        <RevealSection>
            <section className="bg-surface py-12 md:py-16 lg:py-24">
                <Container>
                    <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.1fr] gap-12 lg:gap-20 items-center">

                        {/* LEFT CONTENT */}
                        <div className="max-w-xl">
                            <Typography variant="h2" weight="bold" className="leading-[1.15] mb-8">
                                {/* Custom IT Solutions <br className="hidden lg:block" />
                                For <span className="text-brand">70+ Industries</span> */}

                                Insurance-Focused. <br className="hidden lg:block" />
                                <span className="text-brand">Growth-Driven</span>.

                            </Typography>

                            <div className="space-y-6 text-primary/80 mb-10">
                                <Typography variant="h6" weight="normal" className="leading-relaxed">
                                    United Alliances exclusively supports the insurance ecosystem — delivering specialized virtual assistant and back-office operations services tailored to the unique workflows, compliance requirements, and carrier standards of each segment.
                                </Typography>

                                <Typography variant="h6" weight="normal" className="leading-relaxed">
                                    We understand the operational complexity of insurance agencies, brokers, carriers, and benefits firms. Our services are structured to align with AMS systems, regulatory frameworks, renewal cycles, and policy servicing demands.
                                </Typography>

                                <Typography variant="h6" weight="normal" className="leading-relaxed">
                                    From independent agencies to multi-location brokerages, we provide scalable operational support that improves turnaround time, reduces administrative burden, and strengthens client retention.
                                </Typography>

                                <Typography variant="h6" weight="normal" className="leading-relaxed">
                                    With deep insurance expertise and structured operational frameworks, we become a long-term infrastructure partner — not just a staffing provider.
                                </Typography>
                            </div>

                            <button className="group btn-brand-hover pr-3 pl-6 py-3 border border-primary-dark rounded-full flex items-center gap-4 cursor-pointer">
                                <Typography variant="h6" weight="bold">
                                    Explore Industries
                                </Typography>

                                <span className="bg-icon-circle w-10 h-10 flex items-center justify-center rounded-full bg-dark text-inverse">
                                    <ArrowUpRight size={18} className="arrow-icon transition-transform duration-300 ease-in-out" />
                                </span>
                            </button>
                        </div>

                        {/* RIGHT CONTENT (INDUSTRIES GRID) */}
                        <div className="bg-white rounded-[40px] p-6 sm:p-8 lg:p-10 shadow-sm border border-soft">

                            {/* Blue Banner */}
                            <div className="bg-surface border border-soft rounded-2xl p-6 text-center mb-10">
                                <Typography variant="h6" weight="medium" color="text-brand" className="max-w-sm mx-auto leading-relaxed">
                                    We exclusively support insurance agencies with structured operations, secure workflows, and scalable back-office solutions built for growth.
                                </Typography>
                            </div>

                            {/* 3x4 Grid */}
                            <div className="grid grid-cols-2 md:grid-cols-3 gap-y-6 gap-x-4 mt-8">
                                {industries.map((industry, idx) => {
                                    const IconComponent = industry.Icon;
                                    return (
                                        <div key={idx} className="relative flex flex-col items-center p-4 rounded-3xl text-center group cursor-pointer hover:-translate-y-1 transition-transform duration-300 border border-transparent hover:border-soft/50">
                                            <GlowingEffect
                                                blur={1}
                                                borderWidth={2}
                                                spread={60}
                                                glow={true}
                                                disabled={false}
                                                proximity={64}
                                                inactiveZone={0.01}
                                            />

                                            <div className={`relative z-10 w-[60px] h-[60px] rounded-[18px] ${industry.bg} ${industry.color} flex items-center justify-center mb-4 transition-transform duration-300 group-hover:scale-110`}>
                                                <IconComponent size={28} strokeWidth={2} />
                                            </div>
                                            <Typography variant="small" weight="medium" className="relative z-10 text-primary/90">
                                                {industry.name}
                                            </Typography>
                                        </div>
                                    );
                                })}
                            </div>

                        </div>
                    </div>
                </Container>
            </section>
        </RevealSection>
    );
}
