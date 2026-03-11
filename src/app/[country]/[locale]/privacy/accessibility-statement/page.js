import PolicyLayout from "@/app/components/sections/Privacy/PolicyTemplate";
import { accessibilityStatementData, intro, sections, toc } from "@/app/data/policies/accessibility-statement";

export async function generateMetadata({ params }) {
    const { country, locale } = await params;
    return {
        title: "Accessibility Statement",
        description:
            "Read United Alliances' Accessibility Statement. Learn about our commitment to digital accessibility, WCAG conformance, and inclusive design practices.",
        alternates: {
            canonical: `https://ualliances.com/${country}/${locale}/privacy/accessibility-statement`,
        },
    };
}

export default function AccessibilityStatementPage() {
    return (
        <PolicyLayout
            title={accessibilityStatementData.title}
            lastUpdated={accessibilityStatementData.lastUpdated}
            badgeContent={accessibilityStatementData.badgeContent}
            toc={toc}
            intro={intro}
            sections={sections}
        />
    );
}
