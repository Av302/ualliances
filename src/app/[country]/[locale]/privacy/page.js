import AllPrivacySection from "@/app/components/sections/Privacy/AllPrivacySection";
import EnterpriseSection from "@/app/components/sections/Privacy/EnterpriseSection";
import PieceMind from "@/app/components/sections/Privacy/PieceMind";
import PrivacyHero from "@/app/components/sections/Privacy/PrivacyHero";
import QuotationSection from "@/app/components/sections/Privacy/QuotationSection";
import FaqSection from "@/app/components/sections/Shared/FaqSection";
import { FAQPageJsonLd } from "@/app/components/seo/JsonLd";
import { privacyFaqs } from "@/app/data/faq/privacy";

export const dynamic = "force-static";

export async function generateMetadata({ params }) {
    const { country, locale } = await params;

    return {
        title:
            locale === "ar"
                ? "الخصوصية والأمان — حماية بياناتك"
                : "Privacy & Security — Protecting Your Data",
        description:
            locale === "ar"
                ? "تعرف على سياسات الخصوصية والأمان في يونايتد ألاينسز وكيف نحمي بيانات عملائنا."
                : "Learn how United Alliances protects client data with enterprise-grade security, privacy compliance, and transparent data handling practices.",
        alternates: {
            canonical: `https://ualliances.com/${country}/${locale}/privacy`,
            languages: {
                "en-US": "/usa/en/privacy",
                "ar-US": "/usa/ar/privacy",
                "ar-SA": "/sa/ar/privacy",
                "en-SA": "/sa/en/privacy",
            },
        },
        openGraph: {
            title: "Privacy & Security — United Alliances",
            description:
                "Enterprise-grade data protection, privacy compliance, and transparent data handling.",
            url: `https://ualliances.com/${country}/${locale}/privacy`,
        },
    };
}

export default async function PrivacyPage({ params }) {
    const { locale } = await params;

    return (
        <>
            <FAQPageJsonLd faqs={privacyFaqs} />
            <PrivacyHero />
            <AllPrivacySection />
            <QuotationSection />
            <PieceMind />
            <EnterpriseSection />
            <FaqSection faqsData={privacyFaqs} />
        </>
    );
}
