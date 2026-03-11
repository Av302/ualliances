import PolicyLayout from "@/app/components/sections/Privacy/PolicyTemplate";
import { termsOfServiceData, intro, sections, toc } from "@/app/data/policies/terms-of-service";

export async function generateMetadata({ params }) {
    const { country, locale } = await params;
    return {
        title: "Terms of Service",
        description:
            "Read the United Alliances Terms of Service governing access to and use of our virtual assistant, outsourcing, and remote staffing services.",
        alternates: {
            canonical: `https://ualliances.com/${country}/${locale}/privacy/terms-of-service`,
        },
    };
}

export default function TermsOfServicePage() {
    return (
        <PolicyLayout
            title={termsOfServiceData.title}
            lastUpdated={termsOfServiceData.lastUpdated}
            badgeContent={termsOfServiceData.badgeContent}
            toc={toc}
            intro={intro}
            sections={sections}
        />
    );
}
