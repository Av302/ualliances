export const accessibilityStatementData = {
    title: "Accessibility Statement",
    lastUpdated: "3rd February 2026",
    badgeContent: "Legal & Compliance",
};

export const intro = [
    {
        type: "paragraph",
        text: "At United Alliances, we strive to make our website and digital services reasonably accessible and usable for a broad range of users. We recognize that accessibility is an important part of providing an inclusive online experience and we aim to improve usability over time as our website evolves."
    },
    {
        type: "paragraph",
        text: "This Accessibility Statement explains our general approach to accessibility, current practices, known limitations, and how users can request assistance."
    }
];

export const sections = [
    {
        id: "our-approach",
        title: "Our Approach to Accessibility",
        content: [
            { type: "paragraph", text: "United Alliances is committed to:" },
            {
                type: "list",
                items: [
                    "Making information available in a clear and usable manner",
                    "Supporting users with different abilities and assistive needs where reasonably possible",
                    "Considering accessibility as part of website updates and improvements",
                    "Responding to accessibility-related feedback in good faith"
                ]
            },
            { type: "paragraph", text: "Accessibility is treated as an ongoing improvement effort, not a guaranteed or certified standard." }
        ]
    },
    {
        id: "current-practices",
        title: "Current Accessibility Practices",
        content: [
            { type: "paragraph", text: "While we do not claim compliance with any specific accessibility standard, we make reasonable efforts to support usability, including:" },
            {
                type: "list",
                items: [
                    "Clear and consistent page layouts",
                    "Readable text and logical content structure",
                    "Navigation that works across common browsers and devices",
                    "Avoidance of unnecessary visual or interaction complexity where feasible"
                ]
            },
            { type: "paragraph", text: "Accessibility considerations may be reviewed when new content or features are added." }
        ]
    },
    {
        id: "assistive-technology",
        title: "Assistive Technology & User Tools",
        content: [
            { type: "paragraph", text: "Our website is designed to function with commonly used browsers and devices. Some users may choose to use assistive technologies such as:" },
            {
                type: "list",
                items: [
                    "Screen readers",
                    "Screen magnification tools",
                    "Keyboard navigation",
                    "Browser accessibility features"
                ]
            },
            { type: "paragraph", text: "Compatibility may vary depending on user configuration, browser, device, or third-party software." }
        ]
    },
    {
        id: "known-limitations",
        title: "Known Limitations",
        content: [
            { type: "paragraph", text: "Despite reasonable efforts, accessibility limitations may exist, including:" },
            {
                type: "list",
                items: [
                    "Third-party tools, plugins, or embedded content not fully accessible",
                    "Legacy pages or content not yet reviewed for accessibility",
                    "Dynamic or interactive elements that may not work optimally with all assistive technologies"
                ]
            },
            { type: "paragraph", text: "United Alliances does not guarantee that all content is accessible to all users in all circumstances." }
        ]
    },
    {
        id: "third-party",
        title: "Third-Party Content",
        content: [
            { type: "paragraph", text: "Our website may include links to or integrations with third-party websites or services. United Alliances does not control and is not responsible for the accessibility of third-party content." },
            { type: "paragraph", text: "We encourage users to review accessibility information provided by those third parties directly." }
        ]
    },
    {
        id: "requesting-assistance",
        title: "Requesting Assistance or Alternative Access",
        content: [
            { type: "paragraph", text: "If you experience difficulty accessing any part of our website or need assistance obtaining information, United Alliances will make reasonable efforts to help." },
            { type: "paragraph", text: "This may include:" },
            {
                type: "list",
                items: [
                    "Providing information in an alternative format when feasible",
                    "Assisting with navigation or form-related issues",
                    "Reviewing reported accessibility concerns"
                ]
            }
        ]
    },
    {
        id: "feedback-contact",
        title: "Feedback & Contact",
        content: [
            { type: "paragraph", text: "We welcome feedback regarding website usability and accessibility. Feedback helps us identify potential improvements." },
            { type: "paragraph", text: "If you encounter an accessibility-related issue, please contact us:" }
        ]
    }
];

export const toc = sections.map(section => ({
    label: section.title,
    href: `#${section.id}`
}));
