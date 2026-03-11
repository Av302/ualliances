import PolicyLayout from "@/app/components/sections/Privacy/PolicyTemplate";
import { privacyPolicyData, intro, sections, toc } from "@/app/data/policies/privacy-policy";

export async function generateMetadata({ params }) {
    const { country, locale } = await params;
    return {
        title: "Privacy Policy",
        description:
            "Read the United Alliances Privacy Policy. Learn how we collect, use, protect, and retain personal information in compliance with CCPA/CPRA and U.S. privacy laws.",
        alternates: {
            canonical: `https://ualliances.com/${country}/${locale}/privacy/privacy-policy`,
        },
    };
}

export default function PrivacyPolicyPage() {
    return (
        <PolicyLayout
            title={privacyPolicyData.title}
            lastUpdated={privacyPolicyData.lastUpdated}
            badgeContent={privacyPolicyData.badgeContent}
            toc={toc}
            intro={intro}
            sections={sections}
        />
    );
}