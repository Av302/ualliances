"use client";
import Container from "@ui/Container";
import PulseBadge from "@ui/PulseBadge";
import RevealSection from "@ui/RevealSection";
import Typography from "@ui/Typography";
import { BriefcaseBusiness, Headset, MessageSquareText } from "lucide-react";

const contactCards = [
  {
    icon: <MessageSquareText />,
    title: "Talk to Sales",
    description:
      "Discuss your agency’s goals and discover how our Insurance Virtual Assistant solutions can improve efficiency and scalability.",
    email: "sales@ualliances.com",
    note: "Free consultation • No obligation",
  },
  {
    icon: <Headset />,
    title: "Contact Support",
    description:
      "Have questions about onboarding, workflows, or existing services? Our support team is ready to assist you.",
    email: "support@ualliances.com",
    note: "Response during business hours",
  },
  {
    icon: <BriefcaseBusiness />,
    title: "Work With Us",
    description:
      "Interested in joining our team or exploring partnership opportunities within the insurance industry?",
    email: "careers@ualliances.com",
    note: "Remote opportunities available",
  },
];

export default function ContactHero() {
  return (
    <RevealSection>
      <section className="bg-surface-fade-down py-8 sm:py-12 md:py-16 lg:py-20">
        <Container>
          {/* Trusted Badge */}
          <PulseBadge normalContent="Trusted by" boldContent="100+ insurance agencies nationwide." className="mt-4 md:mt-6" />

          {/* Heading */}
          <Typography variant="h2" weight="bold" className="mb-6 leading-[1.1]">
            Let&rsquo;s Talk
            <br />
            About Your Agency Support Needs
          </Typography>

          {/* Subtext */}
          <Typography variant="h5" className="leading-relaxed max-w-[570px] mb-14">
            Tell us about your insurance agency and the operational support you&rsquo;re looking for.
            Our team will guide you through the next steps with clarity and structure.
          </Typography>

          {/* Cards Grid */}
          <div className="grid grid-cols-[repeat(auto-fit,minmax(300px,1fr))] gap-6 max-w-[1200px]">
            {contactCards.map((card, index) => (
              <div
                key={index}
                className="group bg-white rounded-4xl border border-soft p-8 sm:p-10 flex flex-col justify-between min-h-[360px] transition-all duration-300 hover:shadow-xl hover:-translate-y-1.5"
              >
                <div>
                  {/* Icon */}
                  <div className="w-16 h-16 rounded-2xl bg-primary text-inverse flex items-center justify-center mb-7">
                    {card.icon}
                  </div>

                  {/* Title */}
                  <Typography variant="h4" weight="bold" className="mb-3">
                    {card.title}
                  </Typography>

                  {/* Description */}
                  <Typography variant="h6" className="leading-relaxed mb-7">
                    {card.description}
                  </Typography>
                </div>

                <div>
                  {/* Email Button */}
                  <a
                    href={`mailto:${card.email}`}
                    className="block text-center py-3 px-7 rounded-full btn-primary text-inverse font-semibold text-[15px] no-underline transition-all duration-300 mb-4"
                  >
                    <Typography as="span" variant="small" color="text-inverse">
                      {card.email}
                    </Typography>
                  </a>

                  {/* Note */}
                  <Typography variant="small" className="text-center block opacity-50">
                    {card.note}
                  </Typography>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>
    </RevealSection>
  );
}