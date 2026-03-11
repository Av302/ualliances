import CalculatorHero from "@/app/components/sections/Calculator/CalculatorHero";
import CalculatorSection from "@/app/components/sections/Calculator/CalculatorSection";
import CreativeSavingSection from "@/app/components/sections/Calculator/CreativeSavingSection";
import QuotationSection from "@/app/components/sections/Calculator/QuotationSection";
import SaveWithUsSection from "@/app/components/sections/Calculator/SaveWithUsSection";
import FaqSection from "@/app/components/sections/Shared/FaqSection";
import ReviewSection from "@/app/components/sections/Shared/ReviewSection";
import { FAQPageJsonLd } from "@/app/components/seo/JsonLd";
import { calculatorFaqs } from "@/app/data/faq/calculator";

export const dynamic = "force-static";

export async function generateMetadata({ params }) {
    const { country, locale } = await params;

    return {
        title:
            locale === "ar"
                ? "حاسبة التوفير — احسب وفورات التوظيف"
                : "Savings Calculator — See How Much Your Agency Can Save",
        description:
            locale === "ar"
                ? "استخدم حاسبة التوفير لمقارنة تكاليف التوظيف الداخلي مع خدمات يونايتد ألاينسز."
                : "Use our free savings calculator to compare in-house hiring costs vs. a dedicated insurance virtual assistant. See your potential weekly, monthly, and annual savings.",
        alternates: {
            canonical: `https://ualliances.com/${country}/${locale}/calculator`,
            languages: {
                "en-US": "/usa/en/calculator",
                "ar-US": "/usa/ar/calculator",
                "ar-SA": "/sa/ar/calculator",
                "en-SA": "/sa/en/calculator",
            },
        },
        openGraph: {
            title: "Insurance Staffing Savings Calculator — United Alliances",
            description:
                "Compare in-house hiring costs vs. a dedicated insurance virtual assistant.",
            url: `https://ualliances.com/${country}/${locale}/calculator`,
        },
    };
}

export default async function CalculatorPage({ params }) {
    const { locale } = await params;

    return (
        <>
            <FAQPageJsonLd faqs={calculatorFaqs} />
            <CalculatorHero />
            <CalculatorSection />
            <CreativeSavingSection />
            <SaveWithUsSection />
            <QuotationSection />
            <ReviewSection />
            <FaqSection faqsData={calculatorFaqs} />
        </>
    );
}
