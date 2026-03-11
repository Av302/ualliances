import ContactHero from "@/app/components/sections/Contact/ContactHero";
import FormSection from "@/app/components/sections/Contact/FormSection";
import MapSection from "@/app/components/sections/Contact/MapSection";
import FaqSection from "@/app/components/sections/Shared/FaqSection";
import ReviewSection from "@/app/components/sections/Shared/ReviewSection";
import { FAQPageJsonLd } from "@/app/components/seo/JsonLd";
import { contactFaqs } from "@/app/data/faq/contact";

export const dynamic = "force-static";

export async function generateMetadata({ params }) {
  const { country, locale } = await params;

  return {
    title:
      locale === "ar"
        ? "اتصل بنا — تواصل مع فريقنا"
        : "Contact Us — Get in Touch With United Alliances",
    description:
      locale === "ar"
        ? "تواصل مع يونايتد ألاينسز لمناقشة احتياجات وكالتك التأمينية واحصل على استشارة مجانية."
        : "Contact United Alliances for a free consultation. Discuss your insurance agency's operational needs and discover how our virtual assistants can help you scale.",
    alternates: {
      canonical: `https://ualliances.com/${country}/${locale}/contact`,
      languages: {
        "en-US": "/usa/en/contact",
        "ar-US": "/usa/ar/contact",
        "ar-SA": "/sa/ar/contact",
        "en-SA": "/sa/en/contact",
      },
    },
    openGraph: {
      title: "Contact United Alliances",
      description:
        "Get in touch for a free consultation on insurance outsourcing and virtual assistant services.",
      url: `https://ualliances.com/${country}/${locale}/contact`,
    },
  };
}

export default async function ContactPage({ params }) {
  const { locale } = await params;

  return (
    <>
      <FAQPageJsonLd faqs={contactFaqs} />
      <ContactHero />
      <FormSection />
      <MapSection />
      <ReviewSection />
      <FaqSection faqsData={contactFaqs} />
    </>
  );
}
