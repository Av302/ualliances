import Container from "@ui/Container";
import RevealSection from "@ui/RevealSection";
import Typography from "@ui/Typography";

const certifications = [
    { id: 1, name: "GDPR", src: "/images/enterprise/logo1.png" },
    { id: 2, name: "HIPAA", src: "/images/enterprise/logo2.png" },
    { id: 3, name: "ISO 27001", src: "/images/enterprise/logo3.png" },
    { id: 4, name: "PCI DSS", src: "/images/enterprise/logo4.png" },
    { id: 5, name: "SOC 2", src: "/images/enterprise/logo5.png" },
];

export default function EnterpriseSection() {
    return (
        <RevealSection>
            <section className="bg-surface py-8 sm:py-12 md:py-16 lg:py-20">
                <Container>
                    <div className="mb-12 md:mb-16">
                        <Typography variant="h2" weight="bold" className="mb-4">
                            Enterprise–Grade Security, Built In
                        </Typography>
                        <Typography variant="h5">
                            Certified to Protect Your Data, Workflows, and Reputation
                        </Typography>
                    </div>

                    <div className="flex flex-wrap items-start justify-between gap-8 md:gap-12 lg:gap-16">
                        {certifications.map((logo) => (
                            <div key={logo.id} className="flex items-center justify-center">
                                <img
                                    src={logo.src}
                                    alt={logo.name}
                                    className="max-h-10 sm:max-h-15 md:max-h-25 lg:max-h-35 w-auto object-contain"
                                />
                            </div>
                        ))}
                    </div>
                </Container>
            </section>
        </RevealSection>
    );
}
