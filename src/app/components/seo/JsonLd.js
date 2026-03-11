export function OrganizationJsonLd() {
    const jsonLd = {
        "@context": "https://schema.org",
        "@type": "Organization",
        name: "United Alliances",
        url: "https://ualliances.com",
        description:
            "United Alliances provides trained insurance virtual assistants and back-office outsourcing for agencies, brokers, and carriers.",
        contactPoint: {
            "@type": "ContactPoint",
            email: "info@ualliances.com",
            telephone: "+1 (888) 232-6003",
            contactType: "sales",
            availableLanguage: ["English", "Arabic"],
        },

        sameAs: [],
    };

    return (
        <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
    );
}

export function WebSiteJsonLd() {
    const jsonLd = {
        "@context": "https://schema.org",
        "@type": "WebSite",
        name: "United Alliances",
        url: "https://ualliances.com",
    };

    return (
        <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
    );
}

export function FAQPageJsonLd({ faqs }) {
    if (!faqs || faqs.length === 0) return null;

    const jsonLd = {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        name: "FAQ - United Alliances",
        mainEntity: faqs.map((faq) => ({
            "@type": "Question",
            name: faq.q,
            acceptedAnswer: {
                "@type": "Answer",
                text: faq.a,
            },
        })),
    };

    return (
        <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
    );
}
