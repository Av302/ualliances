import "./globals.css";
import { cookies } from "next/headers";
import { DM_Sans } from "next/font/google";

import SmoothScrollProvider from "@components/providers/SmoothScroll";
import GreetingLoaderWrapper from "@components/GreetingLoaderWrapper";
import { OrganizationJsonLd, WebSiteJsonLd } from "@components/seo/JsonLd";


export const metadata = {
  metadataBase: new URL("https://ualliances.com"),
  title: {
    default: "United Alliances — Insurance Virtual Assistants & Back-Office Outsourcing",
    template: "%s | United Alliances",
  },
  description:
    "United Alliances provides trained insurance virtual assistants and back-office outsourcing for agencies, brokers, and carriers. Save up to 70% on staffing costs.",
  keywords: [
    "insurance virtual assistant",
    "insurance outsourcing",
    "virtual assistant for insurance agency",
    "insurance back-office support",
    "insurance BPO",
    "United Alliances",
  ],
  authors: [{ name: "United Alliances" }],
  creator: "United Alliances",
  publisher: "United Alliances",
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "United Alliances",
    title: "United Alliances — Insurance Virtual Assistants & Back-Office Outsourcing",
    description:
      "Trained insurance virtual assistants for agencies, brokers, and carriers. Save up to 70% on staffing costs with dedicated support.",
    url: "https://ualliances.com",
  },
  twitter: {
    card: "summary_large_image",
    title: "United Alliances — Insurance Virtual Assistants",
    description:
      "Trained insurance virtual assistants for agencies, brokers, and carriers.",
  },
};

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export default async function RootLayout({ children }) {
  const cookieStore = await cookies();
  const theme = cookieStore.get("theme")?.value || "";

  return (
    <html lang="en" className={dmSans.variable} data-theme={theme}>
      <head>
        {/* Prevent theme flash on client transitions */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var saved = localStorage.getItem('theme');
                  if (saved) {
                    document.documentElement.dataset.theme = saved;
                  }
                } catch (e) {}
              })();
            `,
          }}
        />
      </head>
      <body>
        <OrganizationJsonLd />
        <WebSiteJsonLd />
        {/* <GreetingLoaderWrapper> */}
        <SmoothScrollProvider>
          {children}
        </SmoothScrollProvider>
        {/* </GreetingLoaderWrapper> */}
      </body>
    </html>
  );
}
