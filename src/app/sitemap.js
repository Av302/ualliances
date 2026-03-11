const BASE_URL = "https://ualliances.com";

const COUNTRY_LOCALE_PAIRS = [
    { country: "usa", locale: "en" },
    { country: "usa", locale: "ar" },
    { country: "sa", locale: "ar" },
    { country: "sa", locale: "en" },
];

const PAGES = [
    "",                              // home
    "/about",
    "/services",
    "/calculator",
    "/contact",
    "/privacy",
    "/privacy/privacy-policy",
    "/privacy/terms-of-service",
    "/privacy/security-compliance",
    "/privacy/cookie-policy",
    "/privacy/data-ownership",
    "/privacy/accessibility-statement",
];

export default function sitemap() {
    const entries = [];

    for (const page of PAGES) {
        for (const { country, locale } of COUNTRY_LOCALE_PAIRS) {
            entries.push({
                url: `${BASE_URL}/${country}/${locale}${page}`,
                lastModified: new Date(),
                changeFrequency: page === "" ? "weekly" : "monthly",
                priority: page === "" ? 1.0 : page.startsWith("/privacy") ? 0.4 : 0.8,
            });
        }
    }

    return entries;
}
