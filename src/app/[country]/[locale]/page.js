import FaqSection from "@/app/components/sections/Shared/FaqSection";
import HeroSection from "@/app/components/sections/Home/HeroSection";
import InsuranceInfoSection from "@/app/components/sections/Home/InsuranceInfoSection";
import ReviewSection from "@/app/components/sections/Shared/ReviewSection";
import SolutionSection from "@/app/components/sections/Home/SolutionSection";
import SupportSection from "@/app/components/sections/Home/SupportSection";
import TrustSection from "@/app/components/sections/Home/TrustSection";
import WhyChooseSection from "@/app/components/sections/Home/WhyChooseSection";
import { FAQPageJsonLd } from "@/app/components/seo/JsonLd";
import { homeFaqs } from "@/app/data/faq/home";
import { getMessages } from "@lib/i18n";

export const dynamic = "force-static";

export async function generateMetadata({ params }) {
  const { country, locale } = await params;

  return {
    title:
      locale === "ar"
        ? "مساعدون افتراضيون للتأمين وخدمات الدعم المكتبي"
        : "Insurance Virtual Assistants & Back-Office Support",
    description:
      locale === "ar"
        ? "يوفر يونايتد ألاينسز مساعدين افتراضيين مدربين لوكالات التأمين. وفّر حتى 70% من تكاليف التوظيف مع دعم مخصص."
        : "United Alliances provides trained insurance virtual assistants for agencies, brokers, and carriers. Save up to 70% on staffing costs with dedicated back-office support.",
    alternates: {
      canonical: `https://ualliances.com/${country}/${locale}`,
      languages: {
        "en-US": "/usa/en",
        "ar-US": "/usa/ar",
        "ar-SA": "/sa/ar",
        "en-SA": "/sa/en",
      },
    },
    openGraph: {
      title: "United Alliances — Insurance Virtual Assistants",
      description:
        "Trained insurance virtual assistants for agencies, brokers, and carriers.",
      url: `https://ualliances.com/${country}/${locale}`,
    },
  };
}

export default async function HomePage({ params }) {
  const { locale } = await params;
  const messages = getMessages(locale);

  return (
    <>
      <FAQPageJsonLd faqs={homeFaqs} />
      <HeroSection />
      <InsuranceInfoSection />
      <SolutionSection />
      <SupportSection />
      <WhyChooseSection />
      <TrustSection />
      <ReviewSection />
      <FaqSection faqsData={homeFaqs} />
    </>
  );
}
