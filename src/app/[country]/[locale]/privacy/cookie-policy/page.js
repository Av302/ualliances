import PolicyLayout from "@/app/components/sections/Privacy/PolicyTemplate";
import { cookiePolicyData, intro, sections, toc } from "@/app/data/policies/cookie-policy";

export async function generateMetadata({ params }) {
    const { country, locale } = await params;
    return {
        title: "Cookie Policy",
        description:
            "Read United Alliances' Cookie Policy. Learn about the cookies and tracking technologies we use, their purpose, and how to manage your preferences.",
        alternates: {
            canonical: `https://ualliances.com/${country}/${locale}/privacy/cookie-policy`,
        },
    };
}

export default function CookiePolicyPage() {
    return (
        <PolicyLayout
            title={cookiePolicyData.title}
            lastUpdated={cookiePolicyData.lastUpdated}
            badgeContent={cookiePolicyData.badgeContent}
            toc={toc}
            intro={intro}
            sections={sections}
        />
    );
}
