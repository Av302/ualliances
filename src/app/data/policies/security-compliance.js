export const securityComplianceData = {
    title: "Security & Compliance",
    lastUpdated: "3rd February 2026",
    badgeContent: "Legal & Compliance",
};

export const intro = [
    {
        type: "paragraph",
        text: "Trust & Security at United Alliances",
        bold: true
    },
    {
        type: "paragraph",
        text: "At United Alliances, security, privacy, and compliance are embedded into our operational DNA. As a provider of Virtual Assistant, outsourcing, and remote business support services, we recognize that clients entrust us with sensitive business information, operational access, and personal data. Protecting that trust is a core responsibility we take seriously across our people, processes, and technology."
    },
    {
        type: "paragraph",
        text: "This page outlines how we govern security, protect data, manage risk, comply with applicable U.S. regulations, and maintain accountability across our organization."
    }
];

export const sections = [
    {
        id: "security-governance",
        title: "Security Governance & Organizational Accountability",
        content: [
            { type: "paragraph", text: "United Alliances maintains a structured security governance framework designed to ensure clear ownership, oversight, and continuous improvement." },
            { type: "paragraph", text: "Key governance principles include:" },
            {
                type: "list",
                items: [
                    "Executive accountability for security and compliance",
                    "Clearly defined roles and responsibilities",
                    "Documented policies and procedures",
                    "Formal escalation and incident management processes",
                    "Periodic reviews and updates"
                ],
                columns: 2
            },
            { type: "paragraph", text: "Security decisions are made using a risk-based approach, balancing operational requirements with data protection and regulatory obligations." }
        ]
    },
    {
        id: "data-protection-privacy",
        title: "Data Protection & Privacy Compliance",
        content: [
            { type: "paragraph", text: "United Alliances processes personal and business data in accordance with applicable United States privacy laws, including:" },
            {
                type: "list",
                items: [
                    "California Consumer Privacy Act (CCPA) as amended by the California Privacy Rights Act (CPRA)",
                    "Other applicable U.S. state privacy and consumer protection laws"
                ]
            },
            { type: "paragraph", text: "United Alliances does not target or provide services to individuals located in the United Kingdom or European Union. GDPR and UK privacy regulations do not apply to our operations." },
            {
                type: "subsection",
                title: "Business & Processing Roles",
                content: [
                    {
                        type: "list",
                        items: [
                            "Business / Controller Role: For website visitors, marketing communications, vendor relationships, and corporate contacts.",
                            "Service Provider / Processor Role: When processing client data strictly on behalf of clients and under documented contractual instructions."
                        ]
                    },
                    { type: "paragraph", text: "All data handling follows core privacy and security principles, including:" },
                    {
                        type: "list",
                        items: [
                            "Purpose limitation",
                            "Data minimization",
                            "Confidentiality and integrity",
                            "Storage limitation",
                            "Accountability"
                        ],
                        columns: 2
                    }
                ]
            }
        ]
    },
    {
        id: "client-data-ownership",
        title: "Client Data Ownership & Use Limitation",
        content: [
            {
                type: "list",
                items: [
                    "All client data remains the exclusive property of the client",
                    "United Alliances does not sell, rent, share, or commercially exploit client data",
                    "Client data is accessed only to deliver contracted services",
                    "Access is limited to authorized personnel assigned to the engagement"
                ]
            },
            {
                type: "subsection",
                title: "End of Engagement Handling",
                content: [
                    { type: "paragraph", text: "Upon termination or completion of services:" },
                    {
                        type: "list",
                        items: [
                            "System and tool access is promptly revoked",
                            "Client data is returned or securely deleted upon request",
                            "Data is retained only where required by law or contractual obligation"
                        ]
                    }
                ]
            }
        ]
    },
    {
        id: "information-security-policies",
        title: "Information Security Policies & Framework",
        content: [
            { type: "paragraph", text: "United Alliances maintains documented internal policies and standards covering:" },
            {
                type: "list",
                items: [
                    "Information Security Management",
                    "Data Protection & Privacy",
                    "Access Control & Identity Management",
                    "Remote Work & Device Security",
                    "Incident Response & Breach Management",
                    "Data Retention & Secure Deletion",
                    "Acceptable Use & Confidentiality"
                ],
                columns: 2
            },
            { type: "paragraph", text: "Policies are reviewed periodically to ensure alignment with:" },
            {
                type: "list",
                items: [
                    "Regulatory changes",
                    "Evolving cyber threats",
                    "Business and technology changes"
                ]
            }
        ]
    },
    {
        id: "risk-management",
        title: "Risk Management & Threat Awareness",
        content: [
            { type: "paragraph", text: "We apply a defense-in-depth and risk-based security model, including:" },
            {
                type: "list",
                items: [
                    "Identification of security risks",
                    "Likelihood and impact assessments",
                    "Preventive and detective controls",
                    "Continuous monitoring and review"
                ]
            },
            { type: "paragraph", text: "Key risks addressed include:" },
            {
                type: "list",
                items: [
                    "Unauthorized access",
                    "Data leakage",
                    "Insider threats",
                    "Phishing and social engineering",
                    "Malware and ransomware",
                    "Human error"
                ],
                columns: 2
            }
        ]
    },
    {
        id: "access-control",
        title: "Access Control & Identity Management",
        content: [
            { type: "paragraph", text: "Access to systems, tools, and client data is governed by strict controls:" },
            {
                type: "list",
                items: [
                    "Role-based access (least-privilege principle)",
                    "Unique user credentials (no shared accounts)",
                    "Multi-factor authentication where supported",
                    "Formal access approval and revocation workflows",
                    "Periodic access reviews"
                ],
                columns: 2
            },
            { type: "paragraph", text: "Access is immediately revoked when personnel:" },
            {
                type: "list",
                items: [
                    "Change roles",
                    "No longer require access",
                    "Exit the organization"
                ]
            }
        ]
    },
    {
        id: "remote-work-security",
        title: "Remote Work & Workforce Security",
        content: [
            { type: "paragraph", text: "As a remote-service provider, United Alliances enforces enhanced workforce security measures:" },
            {
                type: "list",
                items: [
                    "Secure and monitored work environments",
                    "Endpoint protection (antivirus, firewall)",
                    "Mandatory screen locking and session timeouts",
                    "Restrictions on public or unsecured Wi-Fi",
                    "Controlled use of external storage devices",
                    "Prohibition of unauthorized data downloads"
                ],
                columns: 2
            },
            { type: "paragraph", text: "All Virtual Assistants receive training on secure handling of:" },
            {
                type: "list",
                items: [
                    "Client systems and credentials",
                    "Confidential information",
                    "Sensitive operational data"
                ]
            }
        ]
    },
    {
        id: "technical-infrastructure",
        title: "Technical & Infrastructure Security",
        content: [
            {
                type: "subsection",
                title: "Network & Infrastructure",
                content: [
                    {
                        type: "list",
                        items: [
                            "Secure cloud infrastructure",
                            "Firewalls and network segmentation",
                            "Intrusion detection and monitoring"
                        ]
                    }
                ]
            },
            {
                type: "subsection",
                title: "Data Protection",
                content: [
                    {
                        type: "list",
                        items: [
                            "Encryption in transit (TLS / HTTPS)",
                            "Secure storage environments",
                            "Controlled data transfer mechanisms"
                        ]
                    }
                ]
            },
            {
                type: "subsection",
                title: "Logging & Monitoring",
                content: [
                    {
                        type: "list",
                        items: [
                            "System and access logging",
                            "Activity monitoring",
                            "Audit trails to support investigations and compliance"
                        ]
                    }
                ]
            }
        ]
    },
    {
        id: "incident-response",
        title: "Incident Response & Data Breach Management",
        content: [
            { type: "paragraph", text: "United Alliances maintains a documented Incident Response and Breach Management Plan." },
            {
                type: "subsection",
                title: "Incident Handling Lifecycle",
                content: [
                    {
                        type: "list",
                        items: [
                            "Detection and identification",
                            "Containment and isolation",
                            "Impact and scope assessment",
                            "Remediation and recovery",
                            "Client notification (where required)",
                            "Regulatory notification (where legally required)",
                            "Post-incident review and improvement"
                        ],
                        columns: 2
                    },
                    { type: "paragraph", text: "Our approach prioritizes containment, transparency, accountability, and prevention of recurrence." }
                ]
            }
        ]
    },
    {
        id: "data-retention-deletion",
        title: "Data Retention & Secure Deletion",
        content: [
            { type: "paragraph", text: "Data is retained only for as long as necessary to:" },
            {
                type: "list",
                items: [
                    "Fulfill contractual obligations",
                    "Meet legal or regulatory requirements",
                    "Resolve disputes or enforce agreements"
                ]
            },
            { type: "paragraph", text: "When data is no longer required:" },
            {
                type: "list",
                items: [
                    "Secure deletion methods are applied",
                    "Access is permanently revoked",
                    "Retention schedules are enforced and documented"
                ]
            }
        ]
    },
    {
        id: "third-party-management",
        title: "Third-Party & Sub-Processor Management",
        content: [
            { type: "paragraph", text: "United Alliances uses vetted third-party vendors to support operations such as:" },
            {
                type: "list",
                items: [
                    "Cloud hosting",
                    "Communication platforms",
                    "Analytics tools",
                    "Payment processing"
                ],
                columns: 2
            },
            { type: "paragraph", text: "Before engagement, vendors undergo:" },
            {
                type: "list",
                items: [
                    "Security and privacy due diligence",
                    "Contractual data protection commitments",
                    "Scope-limited access authorization"
                ]
            },
            { type: "paragraph", text: "Vendors are reviewed periodically for ongoing compliance." }
        ]
    },
    {
        id: "compliance-framework",
        title: "Compliance Framework Alignment",
        content: [
            { type: "paragraph", text: "United Alliances aligns its security and privacy controls with recognized standards and best practices, including:" },
            {
                type: "list",
                items: [
                    "ISO/IEC 27001 information security principles",
                    "Privacy-by-design concepts",
                    "Industry best practices for outsourcing and remote service providers"
                ]
            },
            { type: "paragraph", text: "Relevant documentation may be shared upon request during client due-diligence processes." }
        ]
    },
    {
        id: "training-awareness",
        title: "Training, Awareness & Confidentiality",
        content: [
            { type: "paragraph", text: "All employees and Virtual Assistants are required to:" },
            {
                type: "list",
                items: [
                    "Sign confidentiality and data protection agreements",
                    "Complete security and privacy awareness training",
                    "Follow internal security and acceptable-use policies"
                ]
            },
            { type: "paragraph", text: "Security policy violations are addressed through formal disciplinary procedures." }
        ]
    },
    {
        id: "shared-responsibility",
        title: "Shared Responsibility Model",
        content: [
            { type: "paragraph", text: "Security is a shared responsibility." },
            {
                type: "subsection",
                title: "United Alliances Is Responsible For",
                content: [
                    {
                        type: "list",
                        items: [
                            "Internal security governance and controls",
                            "Workforce management and oversight",
                            "Secure service delivery practices"
                        ]
                    }
                ]
            },
            {
                type: "subsection",
                title: "Clients Are Responsible For",
                content: [
                    {
                        type: "list",
                        items: [
                            "Managing their own systems and credentials",
                            "Granting appropriate access",
                            "Reviewing deliverables",
                            "Maintaining internal compliance programs"
                        ]
                    }
                ]
            }
        ]
    },
    {
        id: "audits-reviews",
        title: "Audits, Reviews & Continuous Improvement",
        content: [
            { type: "paragraph", text: "United Alliances continuously strengthens its security posture through:" },
            {
                type: "list",
                items: [
                    "Policy and control reviews",
                    "Access audits",
                    "Incident simulations",
                    "Vendor reassessments",
                    "Client security feedback"
                ],
                columns: 2
            },
            { type: "paragraph", text: "Security is treated as an ongoing program, not a one-time checklist." }
        ]
    },
    {
        id: "transparency-engagement",
        title: "Transparency & Client Engagement",
        content: [
            { type: "paragraph", text: "We believe trust is built through transparency. United Alliances supports client security and compliance inquiries and due-diligence efforts." },
            { type: "paragraph", text: "Upon request, we may provide:" },
            {
                type: "list",
                items: [
                    "Security and privacy policy summaries",
                    "Data protection confirmations",
                    "Sub-processor disclosures",
                    "Responses to vendor risk and security questionnaires"
                ]
            }
        ]
    }
];

export const toc = sections.map(section => ({
    label: section.title,
    href: `#${section.id}`
}));
