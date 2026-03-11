"use client";
import { useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import Container from "@ui/Container";
import Typography from "@ui/Typography";
import PulseBadge from "@ui/PulseBadge";

/* ═══════════════════════════════════════════════════════════
   SHARED DATA — single source of truth for sidebar links
   ═══════════════════════════════════════════════════════════ */
const ALL_POLICIES = [
    { label: "Privacy Policy", href: "/privacy/privacy-policy" },
    { label: "Terms of Service", href: "/privacy/terms-of-service" },
    { label: "Cookie Policy", href: "/privacy/cookie-policy" },
    { label: "Data Ownership & Client Rights", href: "/privacy/data-ownership" },
    { label: "Security & Compliance", href: "/privacy/security-compliance" },
    { label: "Accessibility Statement", href: "/privacy/accessibility-statement" },
    { label: "Legal Form", href: "/privacy/legal-form" },
];

/* ═══════════════════════════════════════════════════════════
   CONTENT RENDERER
   Turns a plain data array into styled JSX.
   
   Supported block types:
     "paragraph"   → { type:"paragraph", text:"…", bold?:bool }
     "list"        → { type:"list", items:["…"] }
     "subsection"  → { type:"subsection", title:"…", content:[…blocks] }
     "divider"     → { type:"divider" }
   ═══════════════════════════════════════════════════════════ */
function renderBlock(block, idx) {
    switch (block.type) {
        case "paragraph":
            return (
                <Typography
                    key={idx}
                    variant="h6"
                    className={`${block.bold}`}
                // className={` ${block.bold ? "font-semibold" : ""}`}
                >
                    {block.text}
                </Typography>
            );

        case "list":
            return (
                <ul
                    key={idx}
                    className="list-disc pl-6 space-y-2"
                >
                    {block.items.map((item, i) => (
                        <li key={i}>
                            <Typography variant="small" as="span">{item}</Typography>
                        </li>
                    ))}
                </ul>
            );

        case "subsection":
            return (
                <div key={idx} className="space-y-2">
                    <Typography variant="h4" weight="bold">
                        {block.title}
                    </Typography>
                    {block.content.map((b, i) => renderBlock(b, i))}
                </div>
            );

        case "divider":
            return <div key={idx} className="h-px" style={{ background: "linear-gradient(to right, var(--color-text-primary), transparent)" }} />;

        default:
            return null;
    }
}

function ContentRenderer({ blocks }) {
    if (!blocks || blocks.length === 0) return null;
    return <>{blocks.map((block, idx) => renderBlock(block, idx))}</>;
}

/* ═══════════════════════════════════════════════════════════
   SECTION RENDERER
   Renders each numbered section with id, heading, and content.
   ═══════════════════════════════════════════════════════════ */
function SectionRenderer({ sections }) {
    if (!sections || sections.length === 0) return null;
    return (
        <>
            {sections.map((section, idx) => (
                <div key={idx}>
                    <div id={section.id} className="space-y-2 scroll-mt-60 mt-6">
                        <Typography variant="h3" weight="bold">
                            {section.title}
                        </Typography>
                        <ContentRenderer blocks={section.content} />
                    </div>
                    {idx < sections.length - 1 && <div className="h-px mt-6" style={{ background: "linear-gradient(to right, var(--color-text-primary), transparent)" }} />}
                </div>
            ))}
        </>
    );
}

/* ═══════════════════════════════════════════════════════════
   POLICY HEADER
   ═══════════════════════════════════════════════════════════ */
const PolicyHeader = ({ title, lastUpdated, badgeContent }) => (
    <div className="mb-8 md:mb-10">
        {/* <PulseBadge
            normalContent="Virtual Assistant"
            boldContent="Savings Calculator"
            className="mb-6 lg:mb-8"
        /> */}
        <Typography variant="h2" weight="bold" className="mb-4">
            {title}
        </Typography>
        <Typography variant="h6">
            Last Updated on {lastUpdated}
        </Typography>
    </div>
);

/* ═══════════════════════════════════════════════════════════
   SIDEBAR CONTENT — reused in both desktop sidebar and mobile drawer
   ═══════════════════════════════════════════════════════════ */
const SidebarContent = ({ toc, otherPolicies, onLinkClick }) => (
    <>
        {/* One outer card */}
        <div className="bg-surface border border-dark rounded-[25px]">
            {/* ToC — inner rounded card creates the curved border separator */}
            <div className="bg-surface border border-dark rounded-[25px] m-[-1px] py-4 px-7">
                <Typography variant="h5" weight="bold" className="text-center mb-2">
                    Table of Content
                </Typography>
                <nav
                    className="toc-scroll overflow-y-auto"
                    style={{
                        maxHeight: 'calc(100vh - 470px)',
                        minHeight: '10px',
                        scrollbarWidth: 'none',
                        msOverflowStyle: 'none'
                    }}
                    onWheel={(e) => {
                        e.stopPropagation();
                        e.preventDefault();
                        e.currentTarget.scrollTop += e.deltaY;
                    }}
                >
                    <style>{`.toc-scroll::-webkit-scrollbar { display: none; }`}</style>
                    <ul className="space-y-1">
                        {toc.map((item, idx) => (
                            <li key={idx} className="flex items-baseline gap-1.5">
                                {/* <Typography variant="small" weight="medium" as="span">{idx + 1}.</Typography> */}
                                <p className="text-[12px]">{idx + 1}</p>
                                <a
                                    href={item.href}
                                    onClick={onLinkClick}
                                    className="hover:text-brand transition-colors underline decoration-dark underline-offset-4"
                                >

                                    {/* <Typography variant="small" weight="medium" as="span">
                                        {item.label}
                                    </Typography> */}
                                    <p className="text-[12px]">{item.label}</p>
                                </a>
                            </li>
                        ))}
                    </ul>
                </nav>
            </div>

            {/* Other Policies — below, inside the same outer card */}
            <div className="px-7 py-4">
                <Typography variant="h5" weight="bold" className="text-center mb-2">
                    Other Policies
                </Typography>

                <div className="flex flex-col gap-1">
                    {otherPolicies.map((policy, idx) => (
                        <Link
                            key={idx}
                            href={policy.href}
                            onClick={onLinkClick}
                            className="block px-4 py-1 bg-white border border-gray rounded-full text-center hover:border-brand hover:text-brand transition-all"
                        >
                            <Typography variant="small" weight="medium" as="span">
                                {policy.label}
                            </Typography>
                        </Link>
                    ))}
                </div>
            </div>
        </div>

        {/* Back to top */}
        <button
            onClick={() => { window.scrollTo({ top: 0, behavior: "smooth" }); onLinkClick?.(); }}
            className="w-full flex items-center justify-center gap-2 cursor-pointer text-primary hover:text-brand transition-colors"
        >
            <Typography variant="small" weight="bold" as="span">Back to top</Typography>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="rotate-[-45deg]">
                <path d="M3 11L22 2L13 21L11 13L3 11Z" />
            </svg>
        </button>
    </>
);

/* ═══════════════════════════════════════════════════════════
   DESKTOP SIDEBAR — visible only on lg+
   ═══════════════════════════════════════════════════════════ */
const PolicySidebar = ({ toc, otherPolicies }) => (
    <aside className="space-y-4 sticky top-24 self-start">
        <SidebarContent toc={toc} otherPolicies={otherPolicies} />
    </aside>
);

/* ═══════════════════════════════════════════════════════════
   MOBILE SIDEBAR DRAWER — visible only below lg
   Slides in from the right with backdrop overlay.
   ═══════════════════════════════════════════════════════════ */
const MobileSidebarDrawer = ({ isOpen, onClose, toc, otherPolicies }) => (
    <>
        {/* Backdrop */}
        <div
            className={`fixed inset-0 bg-black/40 z-40 transition-opacity duration-300 ${isOpen ? "opacity-100" : "opacity-0 pointer-events-none"}`}
            onClick={onClose}
        />

        {/* Drawer panel */}
        <div
            className={`fixed top-0 right-0 h-full w-[85%] max-w-sm bg-surface z-50 shadow-2xl transform transition-transform duration-300 ease-out ${isOpen ? "translate-x-0" : "translate-x-full"}`}
        >
            {/* Header with close button */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-gray">
                <Typography variant="h5" weight="bold">Navigation</Typography>
                <button
                    onClick={onClose}
                    className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-gray transition-colors"
                >
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M18 6L6 18" />
                        <path d="M6 6L18 18" />
                    </svg>
                </button>
            </div>

            {/* Scrollable content */}
            <div className="overflow-y-auto h-[calc(100%-64px)] px-5 py-5 space-y-5">
                <SidebarContent toc={toc} otherPolicies={otherPolicies} onLinkClick={onClose} />
            </div>
        </div>
    </>
);

/* ═══════════════════════════════════════════════════════════
   MOBILE FLOATING BUTTON — visible only below lg
   ═══════════════════════════════════════════════════════════ */
const MobileTocButton = ({ onClick }) => (
    <button
        onClick={onClick}
        className="xl:hidden fixed bottom-6 right-6 z-30 w-14 h-14 bg-brand rounded-full shadow-lg flex items-center justify-center hover:scale-105 active:scale-95 transition-transform"
    >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M3 12H21" />
            <path d="M3 6H21" />
            <path d="M3 18H21" />
        </svg>
    </button>
);

/* ═══════════════════════════════════════════════════════════
   CONTACT CARD
   ═══════════════════════════════════════════════════════════ */
const ContactCard = () => (
    <div className="mt-16 bg-white border border-gray rounded-[32px] p-8 flex flex-col md:flex-row items-center justify-between gap-8">
        <div className="flex items-center gap-6">
            <div className="w-16 h-16 bg-brand rounded-2xl flex items-center justify-center shrink-0">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" className="text-inverse">
                    <path d="M21 15C21 15.5304 20.7893 16.0391 20.4142 16.4142C20.0391 16.7893 19.5304 17 19 17H7L3 21V5C3 4.46957 3.21071 3.96086 3.58579 3.58579C3.96086 3.21071 4.46957 3 5 3H19C19.5304 3 20.0391 3.21071 20.4142 3.58579C20.7893 3.96086 21 4.46957 21 5V15Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
            </div>
            <div>
                <Typography variant="h5" weight="bold">United Alliances</Typography>
                <Typography variant="small">
                    1468 W 9th St, Suite 2003, Cleveland, OH 44118, USA
                </Typography>
            </div>
        </div>
        <div className="flex flex-col gap-3 shrink-0">
            <a href="mailto:privacy@ualliances.com" className="px-8 py-3 bg-gray border border-dark rounded-full hover:bg-surface transition-colors whitespace-nowrap">
                <Typography variant="small" weight="bold" as="span">privacy@ualliances.com</Typography>
            </a>
            <a href="tel:888-232-6003" className="px-8 py-3 bg-gray border border-dark rounded-full hover:bg-surface transition-colors whitespace-nowrap">
                <Typography variant="small" weight="bold" as="span">888-232-6003</Typography>
            </a>
        </div>
    </div>
);

/* ═══════════════════════════════════════════════════════════
   POLICY LAYOUT — the ONLY export pages need.

   Props the page passes (pure data, zero JSX):
     title        — string
     lastUpdated  — string
     badgeContent — string
     toc          — [{ label, href }]
     intro        — [block] (optional intro paragraphs / lists)
     sections     — [{ id, title, content: [block] }]
   ═══════════════════════════════════════════════════════════ */
export default function PolicyLayout({ title, lastUpdated, badgeContent, toc, intro, sections }) {
    const params = useParams();
    const country = params?.country || "usa";
    const locale = params?.locale || "en";

    const otherPolicies = ALL_POLICIES
        .filter((p) => p.label.toLowerCase() !== title.toLowerCase())
        .map(p => ({
            ...p,
            href: `/${country}/${locale}${p.href}`
        }));

    const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);

    return (
        <section className="bg-surface-fade-down py-8 sm:py-12 md:py-16 lg:py-20  rounded-b-[30px] lg:rounded-b-[60px] mb-[-60px] relative z-10 min-h-screen">
            {/* <section className="py-8 sm:py-12 md:py-16 lg:py-20 bg-surface rounded-b-[30px] lg:rounded-b-[60px] mb-[-60px] relative z-10"> */}

            <Container>
                <PolicyHeader title={title} lastUpdated={lastUpdated} badgeContent={badgeContent} />

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24">
                    {/* Main Content */}
                    <div className="lg:col-span-8 space-y-12">
                        <div className="max-w-none text-primary leading-relaxed space-y-8">
                            {/* Intro blocks */}
                            {intro && intro.length > 0 && (
                                <div className="space-y-3">
                                    <ContentRenderer blocks={intro} />
                                </div>
                            )}

                            {/* Divider between intro and sections */}
                            {intro && intro.length > 0 && sections && sections.length > 0 && (
                                <div className="h-px" style={{ background: "linear-gradient(to right, var(--color-text-primary), transparent)" }} />
                            )}

                            {/* Sections */}
                            <SectionRenderer sections={sections} />
                        </div>

                        <ContactCard />

                        <Typography variant="h6" className="pt-8">
                            Still if you have concern submit the complain form here,{" "}
                            <Link href={`/${country}/${locale}/privacy/legal-form`} className="font-bold border-b-2 border-dark">
                                by clicking here...
                            </Link>
                        </Typography>
                    </div>

                    {/* Desktop Sidebar — hidden below lg */}
                    <div className="hidden xl:block xl:col-span-4">
                        <PolicySidebar toc={toc} otherPolicies={otherPolicies} />
                    </div>
                </div>
            </Container>

            {/* Mobile floating button + drawer — visible below lg only */}
            <MobileTocButton onClick={() => setMobileDrawerOpen(true)} />
            <MobileSidebarDrawer
                isOpen={mobileDrawerOpen}
                onClose={() => setMobileDrawerOpen(false)}
                toc={toc}
                otherPolicies={otherPolicies}
            />
        </section>
    );
}
