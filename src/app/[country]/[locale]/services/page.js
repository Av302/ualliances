import SolutionSection from "@/app/components/sections/Home/SolutionSection";
import WhyChooseSection from "@/app/components/sections/Home/WhyChooseSection";
import CoreService from "@/app/components/sections/Services/CoreService";
import IndustriesWeServe from "@/app/components/sections/Services/IndustriesWeServe";
import ServicesHero from "@/app/components/sections/Services/ServicesHero";
import SubSection from "@/app/components/sections/Services/SubSection";
import ToolsAndIntegrations from "@/app/components/sections/Services/Tools&Integrations";
import FaqSection from "@/app/components/sections/Shared/FaqSection";
import ReviewSection from "@/app/components/sections/Shared/ReviewSection";
import { FAQPageJsonLd } from "@/app/components/seo/JsonLd";
import { servicesFaqs } from "@/app/data/faq/services";

export const dynamic = "force-static";

export async function generateMetadata({ params }) {
    const { country, locale } = await params;

    return {
        title:
            locale === "ar"
                ? "خدماتنا — مساعدون افتراضيون ودعم مكتبي للتأمين"
                : "Services — Insurance Virtual Assistants & Back-Office Support",
        description:
            locale === "ar"
                ? "استكشف خدمات يونايتد ألاينسز: مساعدون افتراضيون مدربون، دعم عمليات التأمين، وخدمات المحاسبة."
                : "Explore United Alliances services: trained insurance virtual assistants, policy servicing, renewals, endorsements, quoting, accounting, and full back-office outsourcing.",
        alternates: {
            canonical: `https://ualliances.com/${country}/${locale}/services`,
            languages: {
                "en-US": "/usa/en/services",
                "ar-US": "/usa/ar/services",
                "ar-SA": "/sa/ar/services",
                "en-SA": "/sa/en/services",
            },
        },
        openGraph: {
            title: "Insurance Outsourcing Services — United Alliances",
            description:
                "Full-service insurance back-office outsourcing: VA support, policy servicing, renewals, and more.",
            url: `https://ualliances.com/${country}/${locale}/services`,
        },
    };
}

export default async function ServicesPage({ params }) {
    const { locale } = await params;

    return (
        <>
            <FAQPageJsonLd faqs={servicesFaqs} />
            <ServicesHero />
            <SubSection />
            <CoreService />
            <SolutionSection showCta={false} singleLineTitle />
            <IndustriesWeServe />
            <ToolsAndIntegrations />
            <WhyChooseSection />
            <ReviewSection />
            <FaqSection faqsData={servicesFaqs} />
        </>
    );
}
