export const privacyPolicyData = {
    title: "Privacy Policy",
    lastUpdated: "25th February 2025",
    badgeContent: "Legal & Compliance",
};

export const intro = [
    {
        type: "paragraph",
        text: 'United Alliances ("United Alliances," "Company," "we," "us," or "our") is committed to protecting the privacy, confidentiality, integrity, and security of personal information collected and processed in the course of our business operations within the United States.',
    },
    {
        type: "paragraph",
        text: "This Privacy Policy describes how we collect, use, disclose, retain, and protect personal information in compliance with applicable United States privacy laws, including but not limited to:",
    },
    {
        type: "list",
        items: [
            "California Consumer Privacy Act (CCPA) as amended by the California Privacy Rights Act (CPRA)",
            "Other applicable U.S. state privacy and consumer protection laws",
        ],
    },
    {
        type: "paragraph",
        text: "United Alliances does not target, offer services to, or intentionally collect personal data from individuals located in the United Kingdom or European Union. GDPR and UK GDPR do not apply to our operations.",
    },
    {
        type: "paragraph",
        text: "This Privacy Policy applies to personal information processed through our websites, systems, tools, communications, and service delivery activities.",
    },
];

export const sections = [
    {
        id: "overview",
        title: "Company Overview & Data Roles",
        content: [
            { type: "paragraph", text: "United Alliances provides Virtual Assistant, outsourcing, staffing, and remote operational support services to business clients." },
            {
                type: "subsection",
                title: "Business Role",
                content: [
                    {
                        type: "list",
                        items: [
                            "United Alliances acts as a Business / Service Provider under U.S. privacy laws when processing personal information for its own business purposes.",
                            "United Alliances acts as a Service Provider / Processor when processing personal information strictly on behalf of clients under written contractual instructions.",
                        ],
                    },
                ],
            },
            {
                type: "subsection",
                title: "Client Data Ownership",
                content: [
                    { type: "paragraph", text: "All data processed on behalf of clients remains the exclusive property of the client. United Alliances does not claim ownership or independent rights over client data." },
                ],
            },
        ],
    },
    {
        id: "collection",
        title: "Information We Collect",
        content: [
            {
                type: "subsection",
                title: "Identification & Business Contact Information",
                content: [
                    { type: "list", items: ["Full name", "Business email address", "Phone number", "Company name", "Job title", "Business mailing address"], columns: 2 },
                ],
            },
            {
                type: "subsection",
                title: "Communication Data",
                content: [
                    { type: "list", items: ["Contact form submissions", "Email communications", "Chat messages", "Support tickets", "Call metadata (where legally permitted)"] },
                ],
            },
            {
                type: "subsection",
                title: "Client-Provided Operational Data",
                content: [
                    { type: "paragraph", text: "When providing services, we may process information authorized by clients, including:" },
                    { type: "list", items: ["Task instructions and workflows", "Business documents and records", "CRM and operational entries", "Administrative or claims-related information (where applicable)", "Work logs and performance notes"] },
                    { type: "paragraph", text: "All such data remains under client control and ownership." },
                ],
            },
            {
                type: "subsection",
                title: "Financial & Transactional Data",
                content: [
                    { type: "list", items: ["Billing contact details", "Invoices", "Payment confirmations"] },
                ],
            },
            {
                type: "subsection",
                title: "Technical & Usage Data",
                content: [
                    { type: "paragraph", text: "Automatically collected information may include:" },
                    { type: "list", items: ["IP address", "Browser type", "Device identifiers", "Operating system", "Date and time of access", "Pages visited", "Referral URLs"] },
                ],
            },
        ],
    },
    {
        id: "sources",
        title: "Sources of Personal Information",
        content: [
            { type: "paragraph", text: "We collect personal information from:" },
            { type: "list", items: ["Individuals directly", "Website technologies and logs", "Clients acting as data controllers", "Authorized service providers", "Publicly available business sources"] },
        ],
    },
    {
        id: "purposes",
        title: "Purposes of Collection & Use",
        content: [
            { type: "paragraph", text: "We collect and use personal information for:" },
            { type: "list", items: ["Service delivery and client account management", "Communication and customer support", "Billing, invoicing, and contract administration", "Security monitoring, fraud prevention, and compliance", "Business operations and service improvement", "Marketing communications (business-to-business only, opt-out available)"] },
        ],
    },
    {
        id: "cookies",
        title: "Cookies & Tracking Technologies",
        content: [
            { type: "paragraph", text: "We use:" },
            { type: "list", items: ["Strictly necessary cookies", "Analytics and performance cookies", "Functional cookies"] },
            { type: "paragraph", text: "Users may control cookies through browser settings. We do not use cookies to sell personal information." },
        ],
    },
    {
        id: "disclosure",
        title: "Disclosure of Personal Information",
        content: [
            {
                type: "subsection",
                title: "Service Providers",
                content: [
                    { type: "paragraph", text: "We may share information with vetted service providers for:" },
                    { type: "list", items: ["Cloud hosting", "CRM and ticketing systems", "Communication tools", "Payment processing", "Security monitoring"], columns: 2 },
                    { type: "paragraph", text: "All providers are contractually bound to protect personal information." },
                ],
            },
            {
                type: "subsection",
                title: "Legal Requirements",
                content: [
                    { type: "paragraph", text: "We may disclose information when required by law, court order, or government authority." },
                ],
            },
            {
                type: "subsection",
                title: " Business Transactions",
                content: [
                    { type: "paragraph", text: "In the event of a merger, acquisition, or restructuring, personal information may be transferred with appropriate safeguards." },
                    { type: "paragraph", text: "We do not sell or share personal information for cross-context behavioral advertising." },
                ],
            },
        ],
    },
    {
        id: "retention",
        title: "Data Retention",
        content: [
            { type: "paragraph", text: "Personal information is retained only as long as necessary for:" },
            { type: "list", items: ["Service delivery", "Legal and regulatory compliance", "Dispute resolution", "Enforcement of agreements"] },
            { type: "paragraph", text: "Client data is returned or securely deleted upon service termination unless legally required otherwise." },
        ],
    },
    {
        id: "security",
        title: "Information Security",
        content: [
            { type: "paragraph", text: "United Alliances maintains an ISO/IEC 27001-aligned Information Security Management System (ISMS)." },
            { type: "paragraph", text: "Security measures include:" },
            { type: "list", items: ["Encryption in transit (TLS/HTTPS)", "Role-based access controls", "Multi-factor authentication", "Secure cloud infrastructure", "Employee confidentiality agreements", "Security awareness training", "Incident response and recovery procedures"], columns: 2 },
        ],
    },
    {
        id: "breach",
        title: "Data Breach Response",
        content: [
            { type: "paragraph", text: "In the event of a security incident:" },
            { type: "list", items: ["The incident is promptly investigated and contained", "Impact assessments are conducted", "Clients and authorities are notified as required by law", "Corrective actions are implemented and documented"] },
        ],
    },
    {
        id: "rights",
        title: "U.S. State Privacy Rights",
        content: [
            {
                type: "subsection",
                title: "California Residents (CCPA / CPRA)",
                content: [
                    { type: "paragraph", text: "California residents have the right to:" },
                    { type: "list", items: ["Know what personal information is collected", "Request access, correction, or deletion", "Opt out of sale or sharing (not applicable)", "Limit use of sensitive personal information (if applicable)", "Non-discrimination for exercising rights"] },
                    { type: "paragraph", text: "Requests may be submitted to: privacy@ualliances.com" },
                ],
            },
        ],
    },
    {
        id: "automated",
        title: "Automated Decision-Making",
        content: [
            { type: "paragraph", text: "United Alliances does not use automated decision-making or profiling that produces legal or similarly significant effects without human involvement." },
        ],
    },
    {
        id: "children",
        title: "Children's Privacy",
        content: [
            { type: "paragraph", text: "Our services are intended for business use only. We do not knowingly collect personal information from individuals under 16 years of age." },
        ],
    },
    {
        id: "third-party",
        title: "Third-Party Websites",
        content: [
            { type: "paragraph", text: "We are not responsible for the privacy practices of third-party websites or services linked from our platforms." },
        ],
    },
    {
        id: "updates",
        title: "Policy Updates",
        content: [
            { type: "paragraph", text: "This Privacy Policy may be updated periodically. The updated version will be posted with a revised effective date." },
        ],
    },
    {
        id: "contact",
        title: "Contact Information",
        content: [
            { type: "paragraph", text: "United Alliances provides Virtual Assistant, outsourcing, staffing, and remote operational support services to business clients." },
        ],
    },
];

export const toc = sections.map(section => ({
    label: section.title,
    href: `#${section.id}`
}));
