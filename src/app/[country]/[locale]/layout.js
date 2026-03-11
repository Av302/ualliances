import Header from "@layout/Header";
import Footer from "@layout/Footer";
import { getMessages } from "@lib/i18n";

export const dynamic = "force-static";

export function generateStaticParams() {
  return [
    { country: "usa", locale: "en" },
    { country: "usa", locale: "ar" },
    { country: "sa", locale: "ar" },
    { country: "sa", locale: "en" },
  ];
}

export default async function LocaleLayout({ children, params }) {
  const { country, locale } = await params;
  const messages = getMessages(locale);

  return (
    <>
      <Header country={country} locale={locale} messages={messages} />
      <main className="min-h-screen">{children}</main>
      <Footer />
    </>
  );
}