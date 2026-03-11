import PolicyLayout from "@/app/components/sections/Privacy/PolicyTemplate";
import { dataOwnershipData, intro, sections, toc } from "@/app/data/policies/data-ownership";

export async function generateMetadata({ params }) {
    const { country, locale } = await params;
    return {
        title: "Data Ownership & Client Rights",
        description:
            "Understand how United Alliances preserves client data ownership, processes data as a service provider, and ensures transparency, security, and CCPA/CPRA compliance.",
        alternates: {
            canonical: `https://ualliances.com/${country}/${locale}/privacy/data-ownership`,
        },
    };
}

export default function DataOwnershipPage() {
    return (
        <PolicyLayout
            title={dataOwnershipData.title}
            lastUpdated={dataOwnershipData.lastUpdated}
            badgeContent={dataOwnershipData.badgeContent}
            toc={toc}
            intro={intro}
            sections={sections}
        />
    );
}
