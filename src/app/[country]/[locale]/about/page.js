import AboutHero from "@/app/components/sections/About/AboutHero";
import OurStory from "@/app/components/sections/About/OurStory";
import WhoWeAre from "@/app/components/sections/About/WhoWeAre";
import ConnectedModel from "@/app/components/sections/About/ConnectedModel";
import FaqSection from "@/app/components/sections/Shared/FaqSection";
import ReviewSection from "@/app/components/sections/Shared/ReviewSection";
import WhyChooseSection from "@/app/components/sections/Home/WhyChooseSection";
import CoreValue from "@/app/components/sections/About/CoreValue";
import VisionMission from "@/app/components/sections/About/VisionMission";
import { FAQPageJsonLd } from "@/app/components/seo/JsonLd";
import { aboutFaqs } from "@/app/data/faq/about";

export const dynamic = "force-static";

export async function generateMetadata({ params }) {
  const { country, locale } = await params;

  return {
    title:
      locale === "ar"
        ? "من نحن — قصتنا ورؤيتنا"
        : "About Us — Our Story, Mission & Values",
    description:
      locale === "ar"
        ? "تعرف على يونايتد ألاينسز، شريكك في دعم عمليات التأمين بمساعدين افتراضيين مدربين."
        : "Learn about United Alliances — a dedicated insurance outsourcing partner providing trained virtual assistants, operational support, and back-office solutions for agencies.",
    alternates: {
      canonical: `https://ualliances.com/${country}/${locale}/about`,
      languages: {
        "en-US": "/usa/en/about",
        "ar-US": "/usa/ar/about",
        "ar-SA": "/sa/ar/about",
        "en-SA": "/sa/en/about",
      },
    },
    openGraph: {
      title: "About United Alliances",
      description:
        "Insurance outsourcing partner providing trained virtual assistants and operational support for agencies.",
      url: `https://ualliances.com/${country}/${locale}/about`,
    },
  };
}

export default async function AboutPage({ params }) {
  const { locale } = await params;

  return (
    <>
      <FAQPageJsonLd faqs={aboutFaqs} />
      <AboutHero />
      <WhoWeAre />
      <OurStory />
      <VisionMission />
      <CoreValue />
      <ConnectedModel />
      <WhyChooseSection />
      <ReviewSection />
      <FaqSection faqsData={aboutFaqs} />
    </>
  );
}
