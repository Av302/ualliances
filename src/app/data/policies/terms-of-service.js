export const termsOfServiceData = {
    title: "Terms of Service",
    lastUpdated: "3rd February 2026",
    badgeContent: "Legal & Compliance",
};

export const intro = [
    {
        type: "paragraph",
        text: "These Terms of Service / Terms & Conditions (\u201CTerms,\u201D \u201CAgreement\u201D) govern all access to, use of, and engagement with the services, websites, platforms, personnel, and deliverables provided by United Alliances (\u201CUnited Alliances,\u201D \u201CCompany,\u201D \u201Cwe,\u201D \u201Cus,\u201D or \u201Cour\u201D).",
    },
    {
        type: "paragraph",
        text: "By accessing our website, submitting an inquiry, executing a Statement of Work (\u201CSOW\u201D), engaging a Virtual Assistant, or otherwise using our services (collectively, the \u201CServices\u201D), you (\u201CClient,\u201D \u201CCustomer,\u201D \u201Cyou,\u201D or \u201Cyour\u201D) acknowledge that you have read, understood, and agree to be legally bound by these Terms.",
    },
    {
        type: "paragraph",
        text: "If you do not agree to these Terms, you must not access or use the Services.",
    }
];

export const sections = [
    {
        id: "legal-status",
        title: "Legal Status & Authority",
        content: [
            { type: "paragraph", text: "You represent and warrant that:" },
            {
                type: "list",
                items: [
                    "You are at least 18 years of age;",
                    "You have full legal capacity to enter into binding agreements; and",
                    "If acting on behalf of an organization, you are duly authorized to bind such organization."
                ]
            },
            { type: "paragraph", text: "Any unauthorized use of the Services is strictly prohibited." }
        ]
    },
    {
        id: "definitions",
        title: "Definitions",
        content: [
            { type: "paragraph", text: "For purposes of this Agreement:" },
            {
                type: "list",
                items: [
                    "\u201CServices\u201D means Virtual Assistant services, outsourcing, offshoring, remote staffing, administrative, operational, insurance support, back-office, and related business services.",
                    "\u201CVirtual Assistant\u201D or \u201CVA\u201D means any employee, contractor, or assigned resource of United Alliances.",
                    "\u201CClient Data\u201D means all data, credentials, instructions, documents, content, systems access, and materials provided by or on behalf of the Client.",
                    "\u201CDeliverables\u201D means work product, outputs, reports, or results produced during the Services.",
                    "\u201CConfidential Information\u201D means all non-public or proprietary information disclosed by either party.",
                    "\u201CStatement of Work (SOW)\u201D means any written service scope, proposal, or engagement document.",
                    "\u201CWebsite\u201D means all websites, portals, and domains operated by United Alliances."
                ]
            }
        ]
    },
    {
        id: "scope-nature",
        title: "Scope & Nature of Services",
        content: [
            {
                type: "subsection",
                title: "Business Support Services Only",
                content: [
                    { type: "paragraph", text: "United Alliances provides administrative, operational, and support services only." },
                    { type: "paragraph", text: "United Alliances does NOT provide:" },
                    {
                        type: "list",
                        items: [
                            "Legal advice",
                            "Financial, tax, or accounting advice",
                            "Medical or healthcare advice",
                            "Regulatory, licensing, or compliance determinations",
                            "Fiduciary or professional advisory services"
                        ],
                        columns: 2
                    },
                    { type: "paragraph", text: "All Deliverables are supportive in nature and require independent review and approval by the Client." }
                ]
            },
            {
                type: "subsection",
                title: "No Delegation of Legal Responsibility",
                content: [
                    { type: "paragraph", text: "Engaging United Alliances does not:" },
                    {
                        type: "list",
                        items: [
                            "Transfer legal responsibility",
                            "Satisfy regulatory obligations",
                            "Replace internal controls",
                            "Substitute professional judgment"
                        ],
                        columns: 2
                    },
                    { type: "paragraph", text: "The Client remains solely responsible for all business decisions, filings, communications, and compliance obligations." }
                ]
            }
        ]
    },
    {
        id: "client-responsibilities",
        title: "Client Responsibilities",
        content: [
            { type: "paragraph", text: "The Client agrees to:" },
            {
                type: "list",
                items: [
                    "Provide accurate, lawful, and complete instructions;",
                    "Ensure lawful authority to share Client Data;",
                    "Maintain internal oversight and supervision;",
                    "Grant only minimum necessary system access;",
                    "Review, validate, and approve all Deliverables;",
                    "Implement appropriate security controls;",
                    "Comply with all applicable U.S. laws and regulations."
                ]
            },
            { type: "paragraph", text: "United Alliances shall not be liable for failures caused by:" },
            {
                type: "list",
                items: [
                    "Inaccurate or incomplete instructions;",
                    "Client delays or inaction;",
                    "Client-controlled system failures;",
                    "Unauthorized access granted by the Client."
                ]
            }
        ]
    },
    {
        id: "client-data",
        title: "Client Data, Ownership & Data Processing",
        content: [
            {
                type: "subsection",
                title: "Ownership",
                content: [
                    { type: "paragraph", text: "All Client Data remains the exclusive property of the Client." }
                ]
            },
            {
                type: "subsection",
                title: "Processing Role",
                content: [
                    { type: "paragraph", text: "United Alliances processes Client Data solely as a service provider / processor, unless expressly agreed otherwise in writing." }
                ]
            },
            {
                type: "subsection",
                title: "Credentials & Access",
                content: [
                    { type: "paragraph", text: "The Client is solely responsible for:" },
                    {
                        type: "list",
                        items: [
                            "Issuing and managing credentials;",
                            "Granting and revoking permissions;",
                            "Securing systems and accounts."
                        ]
                    },
                    { type: "paragraph", text: "United Alliances is not responsible for damages resulting from Client-managed access failures." }
                ]
            }
        ]
    },
    {
        id: "confidentiality",
        title: "Confidentiality",
        content: [
            {
                type: "subsection",
                title: "Mutual Obligations",
                content: [
                    { type: "paragraph", text: "Each party shall:" },
                    {
                        type: "list",
                        items: [
                            "Protect Confidential Information using reasonable safeguards;",
                            "Restrict disclosure to authorized personnel;",
                            "Use Confidential Information solely for permitted purposes."
                        ]
                    }
                ]
            },
            {
                type: "subsection",
                title: "Survival",
                content: [
                    { type: "paragraph", text: "Confidentiality obligations survive termination of this Agreement indefinitely, except where prohibited by law." }
                ]
            }
        ]
    },
    {
        id: "security-risks",
        title: "Security, Remote Work & Technology Risks",
        content: [
            { type: "paragraph", text: "United Alliances maintains reasonable administrative, technical, and organizational safeguards, including:" },
            {
                type: "list",
                items: [
                    "Access controls",
                    "Confidentiality agreements",
                    "Security training",
                    "Incident response procedures"
                ],
                columns: 2
            },
            { type: "paragraph", text: "The Client acknowledges that:" },
            {
                type: "list",
                items: [
                    "No system is completely secure;",
                    "Cyber risks cannot be fully eliminated;",
                    "Client-side security remains the Client\u2019s responsibility."
                ]
            }
        ]
    },
    {
        id: "fees",
        title: "Fees, Billing & Payment",
        content: [
            {
                type: "subsection",
                title: "Fees",
                content: [
                    { type: "paragraph", text: "Fees are defined in:" },
                    {
                        type: "list",
                        items: [
                            "Statements of Work",
                            "Written proposals",
                            "Invoices"
                        ]
                    }
                ]
            },
            {
                type: "subsection",
                title: "Payment Terms",
                content: [
                    {
                        type: "list",
                        items: [
                            "Fees are due as invoiced;",
                            "Late payments may result in suspension of Services;",
                            "Fees are non-refundable unless expressly agreed in writing."
                        ]
                    }
                ]
            },
            {
                type: "subsection",
                title: "Taxes",
                content: [
                    { type: "paragraph", text: "The Client is responsible for all applicable taxes, duties, and levies." }
                ]
            }
        ]
    },
    {
        id: "term",
        title: "Term, Suspension & Termination",
        content: [
            {
                type: "subsection",
                title: "Term",
                content: [
                    { type: "paragraph", text: "This Agreement remains in effect until terminated." }
                ]
            },
            {
                type: "subsection",
                title: "Suspension",
                content: [
                    { type: "paragraph", text: "United Alliances may suspend Services for:" },
                    {
                        type: "list",
                        items: [
                            "Non-payment;",
                            "Security risks;",
                            "Legal or regulatory concerns."
                        ]
                    }
                ]
            },
            {
                type: "subsection",
                title: "Termination",
                content: [
                    { type: "paragraph", text: "Either party may terminate:" },
                    {
                        type: "list",
                        items: [
                            "With agreed written notice;",
                            "Immediately for material breach;",
                            "Immediately if required by law."
                        ]
                    }
                ]
            }
        ]
    },
    {
        id: "termination-effect",
        title: "Effect of Termination",
        content: [
            { type: "paragraph", text: "Upon termination:" },
            {
                type: "list",
                items: [
                    "Services cease;",
                    "Access is revoked;",
                    "Outstanding fees remain payable;",
                    "Confidentiality, limitation of liability, and indemnification provisions survive."
                ]
            }
        ]
    },
    {
        id: "intellectual-property",
        title: "Intellectual Property",
        content: [
            {
                type: "subsection",
                title: "Client Materials",
                content: [
                    { type: "paragraph", text: "The Client retains all rights to Client Data." }
                ]
            },
            {
                type: "subsection",
                title: "Work Product",
                content: [
                    { type: "paragraph", text: "Unless otherwise agreed:" },
                    {
                        type: "list",
                        items: [
                            "Deliverables created exclusively for the Client belong to the Client;",
                            "United Alliances retains ownership of pre-existing tools, templates, methodologies, and know-how."
                        ]
                    }
                ]
            }
        ]
    },
    {
        id: "third-party",
        title: "Third-Party Services",
        content: [
            { type: "paragraph", text: "Services may rely on third-party platforms or tools." },
            { type: "paragraph", text: "United Alliances is not responsible for:" },
            {
                type: "list",
                items: [
                    "Third-party outages;",
                    "Platform policy changes;",
                    "Third-party security incidents."
                ]
            }
        ]
    },
    {
        id: "warranties",
        title: "Warranties & Disclaimers",
        content: [
            { type: "paragraph", text: "Services are provided \u201CAS IS\u201D and \u201CAS AVAILABLE.\u201D" },
            { type: "paragraph", text: "United Alliances disclaims all warranties, including:" },
            {
                type: "list",
                items: [
                    "Accuracy;",
                    "Fitness for a particular purpose;",
                    "Non-infringement;",
                    "Uninterrupted availability."
                ],
                columns: 2
            }
        ]
    },
    {
        id: "liability",
        title: "Limitation of Liability",
        content: [
            { type: "paragraph", text: "To the maximum extent permitted by law:" },
            {
                type: "list",
                items: [
                    "United Alliances shall not be liable for indirect, incidental, consequential, or punitive damages;",
                    "Total liability shall not exceed the fees paid by the Client in the preceding twelve (12) months."
                ]
            }
        ]
    },
    {
        id: "indemnification",
        title: "Indemnification",
        content: [
            { type: "paragraph", text: "The Client agrees to indemnify, defend, and hold harmless United Alliances from claims arising out of:" },
            {
                type: "list",
                items: [
                    "Client misuse of Services;",
                    "Client Data infringement;",
                    "Violation of law;",
                    "Unauthorized system access caused by the Client."
                ]
            }
        ]
    },
    {
        id: "compliance",
        title: "Compliance with Laws",
        content: [
            { type: "paragraph", text: "Both parties shall comply with applicable United States laws, including:" },
            {
                type: "list",
                items: [
                    "Data protection and privacy laws;",
                    "Employment and labor laws;",
                    "Anti-bribery and anti-corruption laws;",
                    "Export control and sanctions laws."
                ]
            }
        ]
    },
    {
        id: "force-majeure",
        title: "Force Majeure",
        content: [
            { type: "paragraph", text: "Neither party is liable for failure caused by events beyond reasonable control, including natural disasters, government actions, infrastructure failures, labor disputes, or internet outages." }
        ]
    },
    {
        id: "subcontracting",
        title: "Subcontracting & Assignment",
        content: [
            { type: "paragraph", text: "United Alliances may subcontract Services while retaining responsibility." },
            { type: "paragraph", text: "The Client may not assign this Agreement without prior written consent." }
        ]
    },
    {
        id: "governing-law",
        title: "Governing Law & Jurisdiction",
        content: [
            { type: "paragraph", text: "This Agreement is governed by the laws of the State of Ohio, United States, without regard to conflict-of-law principles." },
            { type: "paragraph", text: "Exclusive jurisdiction lies with the state and federal courts located in Ohio." }
        ]
    },
    {
        id: "dispute-resolution",
        title: "Dispute Resolution",
        content: [
            { type: "paragraph", text: "The parties agree to attempt good-faith resolution of disputes prior to initiating litigation." }
        ]
    },
    {
        id: "modifications",
        title: "Modifications to Terms",
        content: [
            { type: "paragraph", text: "United Alliances may update these Terms at any time. Continued use of the Services constitutes acceptance of the updated Terms." }
        ]
    },
    {
        id: "severability",
        title: "Severability",
        content: [
            { type: "paragraph", text: "If any provision is held invalid or unenforceable, the remaining provisions remain in full force and effect." }
        ]
    },
    {
        id: "entire-agreement",
        title: "Entire Agreement",
        content: [
            { type: "paragraph", text: "These Terms constitute the entire agreement between the parties unless superseded by a written contract or SOW." }
        ]
    },
    {
        id: "contact",
        title: "Contact Information",
        content: [
            { type: "paragraph", text: "United Alliances provides Virtual Assistant, outsourcing, staffing, and remote operational support services to business clients." },
        ],
    }
];

export const toc = sections.map(section => ({
    label: section.title,
    href: `#${section.id}`
}));
