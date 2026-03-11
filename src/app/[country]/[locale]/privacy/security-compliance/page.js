import PolicyLayout from "@/app/components/sections/Privacy/PolicyTemplate";
import { securityComplianceData, intro, sections, toc } from "@/app/data/policies/security-compliance";

export async function generateMetadata({ params }) {
    const { country, locale } = await params;
    return {
        title: "Security & Compliance",
        description:
            "Learn about United Alliances' security governance, data protection practices, compliance framework, and how we safeguard client information.",
        alternates: {
            canonical: `https://ualliances.com/${country}/${locale}/privacy/security-compliance`,
        },
    };
}

export default function SecurityCompliancePage() {
    return (
        <PolicyLayout
            title={securityComplianceData.title}
            lastUpdated={securityComplianceData.lastUpdated}
            badgeContent={securityComplianceData.badgeContent}
            toc={toc}
            intro={intro}
            sections={sections}
        />
    );
}
