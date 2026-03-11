"use client";

import { ArrowUpRight, Bolt, ClipboardList, FileCheck, RefreshCcw, Star, UserPlus, UserRoundCheck } from "lucide-react";
import Container from "@ui/Container";
import RevealSection from "@ui/RevealSection";
import Typography from "@/app/components/ui/Typography";

const defaultCardsData = [
    {
        icon: <UserPlus className="text-brand mb-3" size={25} />,
        title: "Client Acquisition & Onboarding",
        description: "We handle prospect intake, ACORD forms, CRM updates, and onboarding workflows to ensure every client is set up accurately and efficiently from day one.",
        tags: ["Insurance", "Agency Support"],
    },
    {
        icon: <ClipboardList className="text-brand mb-3" size={25} />,
        title: "Quoting & Applications",
        description: "From quote preparation and comparison to carrier submissions, our assistants manage the quoting process with speed, accuracy, and organized documentation.",
        tags: ["Insurance", "New Business"],
    },
    {
        icon: <FileCheck className="text-brand mb-3" size={25} />,
        title: "Policy Issuance & Mangement",
        description: "Binder requests, policy changes, endorsements, and coverage updates handled with structured workflows to ensure accuracy and compliance.",
        tags: ["Insurance", "Policy Support"],
    },
    {
        icon: <RefreshCcw className="text-brand mb-3" size={25} />,
        title: "Renewals & Retention",
        description: "We manage renewal reviews, remarketing support, renewal reminders, and follow-ups to help agencies retain clients and avoid missed opportunities.",
        tags: ["Insurance", "Renewals"],
    },
    {
        icon: <Bolt className="text-brand mb-3" size={25} />,
        title: "Back-Office Operations",
        description: "Daily downloads, carrier follow-ups, billing assistance, audits, and data cleanup to keep your agency operations organized and running smoothly.",
        tags: ["Insurance", "Back Office"],
    },
    {
        icon: <UserRoundCheck className="text-brand mb-3" size={25} />,
        title: "Employee Benefits Support",
        description: "Support for employee benefits teams including enrollment processing, documentation management, compliance tracking, and administrative workflows.",
        tags: ["Insurance", "Benefits"],
    }
];

function ServiceCard({ icon, title, description, tags }) {
    return (
        <div className="group bg-white rounded-2xl border border-soft p-5 sm:p-6 flex flex-col justify-between min-h-[210px] transition hover:shadow-xl">

            {/* Top */}
            <div>
                {icon}
                <Typography variant="h4" weight="semibold" className="mb-2">
                    {title}
                </Typography>

                <Typography variant="h6" className="leading-relaxed mb-4">
                    {description}
                </Typography>
            </div>

            {/* Bottom */}
            <div className="flex items-center justify-between mt-4">
                <div className="flex gap-2 flex-wrap">
                    {tags.map((tag, index) => (
                        <Typography key={index} variant="small" className="px-3 py-1 rounded-full bg-gray border border-soft">
                            {tag}
                        </Typography>
                    ))}
                </div>

                <div className="w-8 h-8 rounded-full bg-dark text-inverse flex items-center justify-center transition-all duration-300 group-hover:scale-110 bg-icon-circle">
                    <ArrowUpRight size={16} className="arrow-rotate transition-transform duration-300 ease-in-out" />
                </div>

            </div>
        </div>
    );
}

export default function SolutionSection({ cardsData = defaultCardsData, showCta = true, singleLineTitle = false }) {
    return (
        <RevealSection delay={0.15}>
            <section className="py-8 sm:py-12 md:py-16 lg:py-20 bg-solution-section">
                <Container>

                    {/* HEADER */}
                    <div className={`mb-10 md:mb-14`}>
                        <Typography variant="h2" weight="bold" className={`mb-4`}>
                            Our Insurance Virtual Assistant Solutions
                        </Typography>
                        <Typography variant="h5" weight="normal" className={`leading-relaxed`}>
                            Specialized insurance virtual assistants and back-office support designed to help agencies handle quoting, policy servicing, renewals, and administrative workflows—so your team can focus on selling and client relationships.
                        </Typography>
                    </div>

                    {/* CARDS GRID */}
                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {cardsData.map((card, i) => (
                            <ServiceCard key={i} icon={card.icon} title={card.title} description={card.description} tags={card.tags} />
                        ))}
                    </div>

                    {/* BOTTOM CTA */}
                    {showCta && (
                        <div className="mt-12 md:mt-16">
                            <div className="bg-dark text-inverse rounded-2xl px-6 sm:px-10 py-6 flex flex-col sm:flex-row items-center justify-between gap-6">

                                <Typography variant="h3" weight="bold" color="text-inverse" className="text-center sm:text-left">
                                    This is just the beginning.
                                </Typography>

                                <button className="group btn-brand-hover pr-3 pl-6 py-3 border border-inverse rounded-full flex items-center gap-3 cursor-pointer">
                                    <Typography variant="h6" weight="bold">
                                        Discover All Services
                                    </Typography>

                                    <span className="bg-icon-circle w-8 h-8 flex items-center justify-center rounded-full bg-dark text-inverse">
                                        <ArrowUpRight size={16} className="arrow-icon transition-transform duration-300 ease-in-out" />
                                    </span>
                                </button>


                            </div>
                        </div>
                    )}

                </Container>
            </section>
        </RevealSection>
    );
}
