"use client";
import { useState, useRef, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Container from "@/app/components/ui/Container";
import RevealSection from "@/app/components/ui/RevealSection";
import Typography from "@/app/components/ui/Typography";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import FaqSection from "@/app/components/sections/Shared/FaqSection";
import { useParams } from "next/navigation";
import Link from "next/link";
import { FormMessage } from "@/app/components/ui/EmailForm";

const EMAIL_REGEX = /^[a-zA-Z0-9._%+\-]+@[a-zA-Z0-9.\-]+\.[a-zA-Z]{2,}$/;
const FORM_API_URL = process.env.NEXT_PUBLIC_FORM_API_URL;

const countryCodes = [
    { code: "+1", iso: "us", label: "United States" },
    { code: "+44", iso: "gb", label: "United Kingdom" },
    { code: "+91", iso: "in", label: "India" },
    { code: "+61", iso: "au", label: "Australia" },
    { code: "+49", iso: "de", label: "Germany" },
    { code: "+33", iso: "fr", label: "France" },
    { code: "+39", iso: "it", label: "Italy" },
    { code: "+34", iso: "es", label: "Spain" },
    { code: "+31", iso: "nl", label: "Netherlands" },
    { code: "+46", iso: "se", label: "Sweden" },
    { code: "+47", iso: "no", label: "Norway" },
    { code: "+45", iso: "dk", label: "Denmark" },
    { code: "+41", iso: "ch", label: "Switzerland" },
    { code: "+43", iso: "at", label: "Austria" },
    { code: "+32", iso: "be", label: "Belgium" },
    { code: "+48", iso: "pl", label: "Poland" },
    { code: "+351", iso: "pt", label: "Portugal" },
    { code: "+353", iso: "ie", label: "Ireland" },
    { code: "+358", iso: "fi", label: "Finland" },
    { code: "+30", iso: "gr", label: "Greece" },
    { code: "+420", iso: "cz", label: "Czech Republic" },
    { code: "+36", iso: "hu", label: "Hungary" },
    { code: "+40", iso: "ro", label: "Romania" },
    { code: "+380", iso: "ua", label: "Ukraine" },
    { code: "+7", iso: "ru", label: "Russia" },
    { code: "+90", iso: "tr", label: "Turkey" },
    { code: "+971", iso: "ae", label: "UAE" },
    { code: "+966", iso: "sa", label: "Saudi Arabia" },
    { code: "+974", iso: "qa", label: "Qatar" },
    { code: "+968", iso: "om", label: "Oman" },
    { code: "+965", iso: "kw", label: "Kuwait" },
    { code: "+973", iso: "bh", label: "Bahrain" },
    { code: "+962", iso: "jo", label: "Jordan" },
    { code: "+961", iso: "lb", label: "Lebanon" },
    { code: "+20", iso: "eg", label: "Egypt" },
    { code: "+212", iso: "ma", label: "Morocco" },
    { code: "+234", iso: "ng", label: "Nigeria" },
    { code: "+27", iso: "za", label: "South Africa" },
    { code: "+254", iso: "ke", label: "Kenya" },
    { code: "+233", iso: "gh", label: "Ghana" },
    { code: "+86", iso: "cn", label: "China" },
    { code: "+81", iso: "jp", label: "Japan" },
    { code: "+82", iso: "kr", label: "South Korea" },
    { code: "+65", iso: "sg", label: "Singapore" },
    { code: "+60", iso: "my", label: "Malaysia" },
    { code: "+62", iso: "id", label: "Indonesia" },
    { code: "+63", iso: "ph", label: "Philippines" },
    { code: "+66", iso: "th", label: "Thailand" },
    { code: "+84", iso: "vn", label: "Vietnam" },
    { code: "+852", iso: "hk", label: "Hong Kong" },
    { code: "+886", iso: "tw", label: "Taiwan" },
    { code: "+880", iso: "bd", label: "Bangladesh" },
    { code: "+92", iso: "pk", label: "Pakistan" },
    { code: "+94", iso: "lk", label: "Sri Lanka" },
    { code: "+977", iso: "np", label: "Nepal" },
    { code: "+55", iso: "br", label: "Brazil" },
    { code: "+52", iso: "mx", label: "Mexico" },
    { code: "+54", iso: "ar", label: "Argentina" },
    { code: "+56", iso: "cl", label: "Chile" },
    { code: "+57", iso: "co", label: "Colombia" },
    { code: "+51", iso: "pe", label: "Peru" },
    { code: "+58", iso: "ve", label: "Venezuela" },
    { code: "+64", iso: "nz", label: "New Zealand" },
];

function FlagImg({ iso, size = 20 }) {
    return (
        <img
            src={`https://flagcdn.com/w40/${iso}.png`}
            srcSet={`https://flagcdn.com/w80/${iso}.png 2x`}
            width={size}
            height={Math.round(size * 0.75)}
            alt={iso.toUpperCase()}
            className="rounded-sm object-cover"
            style={{ minWidth: size }}
        />
    );
}

// Custom Dropdown Component
function CustomDropdown({ label, options, value, onChange, placeholder, icon = true, disabled = false, error = false }) {
    const [isOpen, setIsOpen] = useState(false);
    const dropdownRef = useRef(null);

    useEffect(() => {
        const handleClick = (e) => {
            if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
                setIsOpen(false);
            }
        };
        document.addEventListener("mousedown", handleClick);
        return () => document.removeEventListener("mousedown", handleClick);
    }, []);

    const selectedOption = options.find(opt => opt.value === value);

    const borderClass = error
        ? "border-red-400 shadow-[0_0_0_3px_rgba(239,68,68,0.15)]"
        : isOpen ? 'border-primary shadow-[0_0_0_3px_rgba(245,166,35,0.15)]' : 'border-dark-primary';

    return (
        <div className="relative w-full" ref={dropdownRef}>
            <button
                type="button"
                disabled={disabled}
                onClick={() => setIsOpen(!isOpen)}
                className={`w-full px-5 py-2.5 rounded-full bg-white border text-[15px] outline-none transition-all duration-300 flex items-center justify-between cursor-pointer hover:border-primary disabled:opacity-60 disabled:cursor-not-allowed ${borderClass}`}
            >
                <span className={selectedOption ? "text-primary" : "text-primary/40"}>
                    {selectedOption ? selectedOption.label : placeholder}
                </span>
                {icon && <ChevronDown size={18} className={`transition-transform duration-300 text-primary/40 ${isOpen ? "rotate-180 text-primary" : ""}`} />}
            </button>
            <AnimatePresence>
                {isOpen && !disabled && (
                    <motion.div
                        initial={{ opacity: 0, y: -5 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -5 }}
                        transition={{ duration: 0.2 }}
                        className="absolute top-full left-0 right-0 mt-2 bg-white rounded-2xl border border-soft shadow-[0_12px_40px_rgba(0,0,0,0.12)] z-50 overflow-hidden"
                    >
                        <div className="max-h-[220px] overflow-y-auto no-scrollbar">
                            {options.map((option) => (
                                <button
                                    key={option.value}
                                    type="button"
                                    onClick={() => {
                                        onChange(option.value);
                                        setIsOpen(false);
                                    }}
                                    className={`w-full flex items-center gap-3 px-5 py-3 text-[14px] transition-colors duration-150 cursor-pointer border-b border-soft last:border-b-0
                                        ${value === option.value ? "bg-brand/10 text-primary font-semibold" : "text-primary/80 hover:bg-surface/80"}`}
                                >
                                    {option.label}
                                </button>
                            ))}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}

export default function LegalFormPage() {
    const params = useParams();
    const country = params?.country || "usa";
    const locale = params?.locale || "en";

    const [agreed, setAgreed] = useState(false);
    const [selectedCode, setSelectedCode] = useState(countryCodes[0]);
    const [codeDropdownOpen, setCodeDropdownOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState("");
    const codeDropdownRef = useRef(null);
    const searchInputRef = useRef(null);
    const listRef = useRef(null);

    // Form state
    const [relType, setRelType] = useState("");
    const [uaRel, setUaRel] = useState("");
    const [countryRegion, setCountryRegion] = useState("");
    const [formData, setFormData] = useState({
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
        company: "",
        affectedPage: "",
        message: ""
    });

    const [loading, setLoading] = useState(false);
    const [formStatus, setFormStatus] = useState("idle"); // "idle" | "success" | "error" | "validationError"
    const [formMessage, setFormMessage] = useState("");

    // Close country code dropdown on outside click
    useEffect(() => {
        function handleClick(e) {
            if (codeDropdownRef.current && !codeDropdownRef.current.contains(e.target)) {
                setCodeDropdownOpen(false);
                setSearchQuery("");
            }
        }
        document.addEventListener("mousedown", handleClick);
        return () => document.removeEventListener("mousedown", handleClick);
    }, []);

    // Auto-focus search input when country code dropdown opens
    useEffect(() => {
        if (codeDropdownOpen && searchInputRef.current) {
            setTimeout(() => searchInputRef.current.focus(), 50);
        }
    }, [codeDropdownOpen]);

    // Prevent mouse scroll from leaking to the page
    const handleWheel = (e) => {
        const el = listRef.current;
        if (!el) return;
        const { scrollTop, scrollHeight, clientHeight } = el;
        const atTop = scrollTop === 0 && e.deltaY < 0;
        const atBottom = scrollTop + clientHeight >= scrollHeight - 1 && e.deltaY > 0;
        if (atTop || atBottom) {
            e.preventDefault();
        }
        e.stopPropagation();
    };

    const filteredCountries = countryCodes.filter((country) => {
        const q = searchQuery.toLowerCase();
        return (
            country.label.toLowerCase().includes(q) ||
            country.code.includes(q) ||
            country.iso.toLowerCase().includes(q)
        );
    });

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
        if (formStatus === "validationError") {
            setFormStatus("idle");
            setFormMessage("");
        }
    };

    const handleDropdownChange = (setter) => (value) => {
        setter(value);
        if (formStatus === "validationError") {
            setFormStatus("idle");
            setFormMessage("");
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setFormStatus("idle");
        setFormMessage("");

        // Validation
        if (!relType) {
            setFormStatus("validationError");
            setFormMessage("Please select the Relationship Type.");
            return;
        }
        if (!uaRel) {
            setFormStatus("validationError");
            setFormMessage("Please select your Relationship to United Alliances.");
            return;
        }
        if (!formData.firstName.trim() || !formData.lastName.trim()) {
            setFormStatus("validationError");
            setFormMessage("Please enter your first and last name.");
            return;
        }
        if (!formData.phone.trim()) {
            setFormStatus("validationError");
            setFormMessage("Please enter your phone number.");
            return;
        }
        if (!formData.email.trim() || !EMAIL_REGEX.test(formData.email.trim())) {
            setFormStatus("validationError");
            setFormMessage("Please enter a valid email address.");
            return;
        }
        if (!formData.company.trim()) {
            setFormStatus("validationError");
            setFormMessage("Please enter your company name.");
            return;
        }
        if (!countryRegion) {
            setFormStatus("validationError");
            setFormMessage("Please select your Country & Region.");
            return;
        }
        if (!formData.affectedPage.trim()) {
            setFormStatus("validationError");
            setFormMessage("Please enter the Affected Page/System.");
            return;
        }
        if (!agreed) {
            setFormStatus("validationError");
            setFormMessage("Please agree to the Privacy Policy to continue.");
            return;
        }

        setLoading(true);
        try {
            const response = await fetch(FORM_API_URL, {
                method: "POST",
                body: JSON.stringify({
                    sheet: "PrivacyLegal",
                    relationshiptype: relType,
                    relationshipto: uaRel,
                    firstname: formData.firstName.trim(),
                    lastname: formData.lastName.trim(),
                    phone: `${selectedCode.code} ${formData.phone.trim()}`,
                    email: formData.email.trim(),
                    company: formData.company.trim(),
                    country: countryRegion,
                    affectedpage: formData.affectedPage.trim(),
                    message: formData.message.trim(),
                }),
            });

            const data = await response.json();

            if (!data.success) {
                throw new Error(data.error || "API returned failure");
            }

            setFormStatus("success");
            setFormMessage("Your legal request has been sent successfully!");
            setFormData({
                firstName: "",
                lastName: "",
                email: "",
                phone: "",
                company: "",
                affectedPage: "",
                message: ""
            });
            setRelType("");
            setUaRel("");
            setCountryRegion("");
            setAgreed(false);
            setTimeout(() => {
                setFormStatus("idle");
                setFormMessage("");
            }, 5000);
        } catch (error) {
            console.error("Form submission error:", error);
            setFormStatus("error");
            setFormMessage("Something went wrong. Please try again.");
            setTimeout(() => {
                setFormStatus("idle");
                setFormMessage("");
            }, 5000);
        } finally {
            setLoading(false);
        }
    };

    const getInputClass = (fieldName) => {
        let isError = false;
        if (formStatus === "validationError") {
            const msg = formMessage.toLowerCase();
            if ((fieldName === 'firstName' || fieldName === 'lastName') && msg.includes('name')) isError = true;
            if (fieldName === 'phone' && msg.includes('phone')) isError = true;
            if (fieldName === 'email' && msg.includes('email')) isError = true;
            if (fieldName === 'company' && msg.includes('company')) isError = true;
            if (fieldName === 'affectedPage' && msg.includes('page')) isError = true;
        }

        return `w-full px-5 py-2.5 rounded-full bg-white border text-primary text-[15px] outline-none transition-all duration-300 placeholder:text-primary/40 disabled:opacity-60 disabled:cursor-not-allowed ${isError
            ? "border-red-400 focus:border-red-500 focus:shadow-[0_0_0_3px_rgba(239,68,68,0.15)]"
            : "border-dark-primary focus:border-primary focus:shadow-[0_0_0_3px_rgba(245,166,35,0.15)]"
            }`;
    };

    const ALL_POLICIES = [
        { label: "Privacy Policy", href: "/privacy/privacy-policy" },
        { label: "Terms of Service", href: "/privacy/terms-of-service" },
        { label: "Cookie Policy", href: "/privacy/cookie-policy" },
        { label: "Data Ownership & Client Rights", href: "/privacy/data-ownership" },
        { label: "Security & Compliance", href: "/privacy/security-compliance" },
        { label: "Accessibility Statement", href: "/privacy/accessibility-statement" },
        { label: "Legal Form", href: "/privacy/legal-form" },
    ];

    const otherPolicies = ALL_POLICIES
        .filter((p) => p.label !== "Legal Form")
        .map(p => ({
            ...p,
            href: `/${country}/${locale}${p.href}`
        }));

    const relTypeOptions = [
        { label: "Customer", value: "Customer" },
        { label: "Assistant", value: "Assistant" }
    ];

    const uaRelOptions = [
        { label: "Active Client", value: "Client" },
        { label: "Prospective Client", value: "Prospect" }
    ];

    const countryOptions = [
        { label: "United States", value: "US" },
        { label: "India", value: "IN" },
        { label: "United Kingdom", value: "UK" }
    ];

    return (
        <>
            <main className="bg-surface-fade-full min-h-screen">
                <RevealSection>
                    <section className="pt-20 pb-10">
                        <Container>
                            <div className="max-w-4xl mb-12">
                                <Typography variant="h2" weight="bold" className="mb-6 leading-tight">
                                    Privacy & Legal Request Form
                                </Typography>
                                <Typography variant="h5" className="leading-relaxed max-w-2xl">
                                    United Alliances (&ldquo;United Alliances,&rdquo; &ldquo;Company,&rdquo; &ldquo;we,&rdquo; &ldquo;us,&rdquo; or &ldquo;our&rdquo;) is committed to
                                    protecting the privacy, confidentiality, integrity, and security of personal information
                                    collected and processed in the course of our business operations within the United States.
                                </Typography>
                            </div>

                            <div className="flex flex-col lg:flex-row gap-12 items-start">
                                {/* Form Card */}
                                <div className="lg:w-[65%] w-full bg-surface rounded-[28px] p-5 sm:p-8 md:p-10 lg:p-12 border-2 border-primary-dark">
                                    <form className="space-y-5" onSubmit={handleSubmit}>

                                        {/* Relationship Type - Custom Dropdown */}
                                        <CustomDropdown
                                            placeholder="Relationship Type"
                                            options={relTypeOptions}
                                            value={relType}
                                            onChange={handleDropdownChange(setRelType)}
                                            disabled={loading}
                                            error={formStatus === "validationError" && formMessage.includes("Relationship Type")}
                                        />

                                        {/* Relationship to UA - Custom Dropdown */}
                                        <div className="relative group">
                                            <CustomDropdown
                                                placeholder="Relationship to United Alliances"
                                                options={uaRelOptions}
                                                value={uaRel}
                                                onChange={handleDropdownChange(setUaRel)}
                                                disabled={loading}
                                                error={formStatus === "validationError" && formMessage.includes("Relationship to United Alliances")}
                                            />
                                        </div>

                                        {/* Names */}
                                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                            <input
                                                type="text"
                                                name="firstName"
                                                value={formData.firstName}
                                                onChange={handleInputChange}
                                                placeholder="First Name"
                                                className={getInputClass('firstName')}
                                                disabled={loading}
                                            />
                                            <input
                                                type="text"
                                                name="lastName"
                                                value={formData.lastName}
                                                onChange={handleInputChange}
                                                placeholder="Last Name"
                                                className={getInputClass('lastName')}
                                                disabled={loading}
                                            />
                                        </div>

                                        {/* Phone with Country Code */}
                                        <div className="grid grid-cols-1 sm:grid-cols-[auto_1fr] gap-4">
                                            {/* Country Code Dropdown */}
                                            <div className="relative" ref={codeDropdownRef}>
                                                <button
                                                    type="button"
                                                    disabled={loading}
                                                    onClick={() => {
                                                        setCodeDropdownOpen(!codeDropdownOpen);
                                                        if (codeDropdownOpen) setSearchQuery("");
                                                    }}
                                                    className={`flex items-center gap-2.5 px-4 py-2 rounded-full bg-white border border-dark-primary text-primary text-[15px] outline-none transition-all duration-300 hover:border-primary cursor-pointer w-full sm:min-w-[120px] h-[45px] ${loading ? "opacity-60 cursor-not-allowed" : ""}`}
                                                >
                                                    <FlagImg iso={selectedCode.iso} size={24} />
                                                    <span className="font-semibold text-[14px]">{selectedCode.code}</span>
                                                    <svg
                                                        className={`w-3 h-3 ml-auto transition-transform duration-300 ${codeDropdownOpen ? "rotate-180" : ""}`}
                                                        fill="none"
                                                        viewBox="0 0 24 24"
                                                        stroke="currentColor"
                                                        strokeWidth={2.5}
                                                    >
                                                        <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                                                    </svg>
                                                </button>

                                                {/* Dropdown with Search */}
                                                <AnimatePresence>
                                                    {codeDropdownOpen && (
                                                        <motion.div
                                                            initial={{ opacity: 0, y: -8, scale: 0.96 }}
                                                            animate={{ opacity: 1, y: 0, scale: 1 }}
                                                            exit={{ opacity: 0, y: -8, scale: 0.96 }}
                                                            transition={{ duration: 0.2 }}
                                                            className="absolute top-full left-0 mt-2 bg-white rounded-2xl border border-soft shadow-[0_12px_40px_rgba(0,0,0,0.12)] z-50 min-w-[260px] overflow-hidden"
                                                        >
                                                            {/* Search Input */}
                                                            <div className="sticky top-0 bg-white p-2.5 border-b border-soft z-10">
                                                                <div className="relative">
                                                                    <svg
                                                                        className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-primary/40"
                                                                        fill="none"
                                                                        viewBox="0 0 24 24"
                                                                        stroke="currentColor"
                                                                        strokeWidth={2}
                                                                    >
                                                                        <circle cx="11" cy="11" r="8" />
                                                                        <path d="M21 21l-4.35-4.35" />
                                                                    </svg>
                                                                    <input
                                                                        ref={searchInputRef}
                                                                        type="text"
                                                                        placeholder="Search country..."
                                                                        value={searchQuery}
                                                                        onChange={(e) => setSearchQuery(e.target.value)}
                                                                        className="w-full pl-9 pr-3 py-2 rounded-lg bg-surface border border-soft text-[13px] text-primary outline-none transition-all duration-200 placeholder:text-primary/40 focus:border-primary"
                                                                    />
                                                                </div>
                                                            </div>

                                                            {/* Scrollable Country List */}
                                                            <div
                                                                ref={listRef}
                                                                onWheel={handleWheel}
                                                                className="overflow-y-auto max-h-[220px] overscroll-contain no-scrollbar"
                                                                style={{ scrollbarWidth: 'thin', WebkitOverflowScrolling: 'touch' }}
                                                            >
                                                                {filteredCountries.length > 0 ? (
                                                                    filteredCountries.map((c) => (
                                                                        <button
                                                                            key={c.iso}
                                                                            type="button"
                                                                            onClick={() => {
                                                                                setSelectedCode(c);
                                                                                setCodeDropdownOpen(false);
                                                                                setSearchQuery("");
                                                                            }}
                                                                            className={`w-full flex items-center gap-3 px-4 py-2.5 text-[14px] transition-colors duration-150 cursor-pointer border-b border-soft last:border-b-0
                                                                            ${selectedCode.iso === c.iso ? "bg-brand/10 text-primary font-semibold" : "text-primary/80 hover:bg-surface/80"}`}
                                                                        >
                                                                            <FlagImg iso={c.iso} size={22} />
                                                                            <span className="truncate">{c.label}</span>
                                                                            <span className="ml-auto text-primary/40 text-[13px] font-medium">{c.code}</span>
                                                                        </button>
                                                                    ))
                                                                ) : (
                                                                    <div className="px-4 py-6 text-center text-[13px] text-primary/40">
                                                                        No countries found
                                                                    </div>
                                                                )}
                                                            </div>
                                                        </motion.div>
                                                    )}
                                                </AnimatePresence>
                                            </div>

                                            <input
                                                type="tel"
                                                name="phone"
                                                value={formData.phone}
                                                onChange={handleInputChange}
                                                placeholder="Phone Number"
                                                className={getInputClass('phone')}
                                                disabled={loading}
                                            />
                                        </div>

                                        <input
                                            type="email"
                                            name="email"
                                            value={formData.email}
                                            onChange={handleInputChange}
                                            placeholder="Email Address"
                                            className={getInputClass('email')}
                                            disabled={loading}
                                        />
                                        <input
                                            type="text"
                                            name="company"
                                            value={formData.company}
                                            onChange={handleInputChange}
                                            placeholder="Company Name"
                                            className={getInputClass('company')}
                                            disabled={loading}
                                        />

                                        {/* Country & Region - Custom Dropdown */}
                                        <CustomDropdown
                                            placeholder="Country & Region"
                                            options={countryOptions}
                                            value={countryRegion}
                                            onChange={handleDropdownChange(setCountryRegion)}
                                            disabled={loading}
                                            error={formStatus === "validationError" && formMessage.includes("Country & Region")}
                                        />

                                        <input
                                            type="text"
                                            name="affectedPage"
                                            value={formData.affectedPage}
                                            onChange={handleInputChange}
                                            placeholder="Affected Page/System"
                                            className={getInputClass('affectedPage')}
                                            disabled={loading}
                                        />

                                        <textarea
                                            name="message"
                                            value={formData.message}
                                            onChange={handleInputChange}
                                            placeholder="Tell us more (optional)"
                                            rows={4}
                                            className="w-full px-5 py-4 rounded-2xl bg-white border border-dark-primary text-primary text-[15px] outline-none transition-all duration-300 placeholder:text-primary/40 focus:border-primary focus:shadow-[0_0_0_3px_rgba(245,166,35,0.15)] resize-none disabled:opacity-60 disabled:cursor-not-allowed"
                                            disabled={loading}
                                        />

                                        {/* Checkbox */}
                                        <div className="flex items-start gap-3 pt-1">
                                            <button
                                                type="button"
                                                disabled={loading}
                                                onClick={() => {
                                                    setAgreed(!agreed);
                                                    if (formStatus === "validationError" && formMessage.includes("Privacy Policy")) {
                                                        setFormStatus("idle");
                                                        setFormMessage("");
                                                    }
                                                }}
                                                className={`w-5 h-5 mt-0.5 rounded-full border flex-shrink-0 flex items-center justify-center transition-all duration-300 cursor-pointer
                                                ${agreed ? "bg-brand border-primary" : "border-dark-primary bg-white hover:border-primary"} ${loading ? "opacity-60 cursor-not-allowed" : ""}`}
                                            >
                                                {agreed && (
                                                    <svg width="10" height="10" viewBox="0 0 12 12" fill="none">
                                                        <path d="M2 6L5 9L10 3" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                                    </svg>
                                                )}
                                            </button>
                                            <Typography variant="small" className={`leading-relaxed opacity-70 ${formStatus === "validationError" && formMessage.includes("Privacy") ? "text-red-500" : ""}`}>
                                                I agree to be contacted by United Alliances regarding my inquiry and accept the{" "}
                                                <Link href={`/${country}/${locale}/privacy/privacy-policy`} className="text-brand font-semibold cursor-pointer hover:underline">Privacy Policy.</Link>
                                            </Typography>
                                        </div>

                                        <AnimatePresence>
                                            <FormMessage status={formStatus} message={formMessage} />
                                        </AnimatePresence>

                                        {/* Submit Button */}
                                        <div className="flex justify-end pt-4">
                                            <button
                                                type="submit"
                                                disabled={loading}
                                                className="group btn-brand-hover pr-2 pl-4 py-2 border border-dark rounded-full flex items-center gap-3 cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
                                            >
                                                <Typography variant="h6" weight="bold">
                                                    {loading ? "Submitting..." : "Submit"}
                                                </Typography>
                                                <span className="bg-icon-circle w-8 h-8 flex items-center justify-center rounded-full bg-dark text-inverse">
                                                    <ArrowUpRight size={16} className="arrow-icon transition-transform duration-300 ease-in-out" />
                                                </span>
                                            </button>
                                        </div>
                                    </form>
                                </div>

                                {/* Sidebar Policies */}
                                <div className="lg:w-[35%] w-full">
                                    <div className="bg-surface rounded-[28px] p-6 sm:p-8 md:p-10 border-2 border-primary-dark text-center">
                                        <Typography variant="h4" weight="bold" className="mb-8">
                                            Other Policies
                                        </Typography>
                                        <div className="space-y-3">
                                            {otherPolicies.map((policy) => (
                                                <Link
                                                    key={policy.label}
                                                    href={policy.href}
                                                    className="block w-full py-3 px-6 bg-white rounded-full border border-soft hover:border-brand transition-all cursor-pointer shadow-sm hover:scale-[1.02]"
                                                >
                                                    <Typography variant="h6">
                                                        {policy.label}
                                                    </Typography>
                                                </Link>
                                            ))}
                                        </div>
                                    </div>

                                    <div className="flex items-center justify-center gap-2 mt-8 opacity-60">
                                        <div className="w-4 h-4 text-brand">
                                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                                                <rect x="5" y="11" width="14" height="10" rx="2" />
                                                <path d="M8 11V7C8 4.79 9.79 3 12 3C14.21 3 16 4.79 16 7V11" />
                                            </svg>
                                        </div>
                                        <Typography variant="small" weight="medium">
                                            Your information is 100% secure. We never lose our customers by sharing data.
                                        </Typography>
                                    </div>
                                </div>
                            </div>

                            <div className="mt-32 mb-20 text-center lg:text-left">
                                <Typography variant="h1" weight="bold" className="opacity-90 leading-tight">
                                    We don&apos;t <span className="text-brand">sell your data.</span>
                                </Typography>
                            </div>
                        </Container>
                    </section>
                </RevealSection>
            </main>
            <FaqSection />
        </>
    );
}
