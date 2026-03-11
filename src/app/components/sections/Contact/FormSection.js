"use client";
import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Container from "@ui/Container";
import RevealSection from "@ui/RevealSection";
import Typography from "@ui/Typography";
import { ArrowUpRight } from "lucide-react";
import { FormMessage } from "@ui/EmailForm";

const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    visible: (i) => ({
        opacity: 1,
        y: 0,
        transition: { duration: 0.5, delay: i * 0.08, ease: "easeOut" },
    }),
};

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

export default function FormSection() {
    const [agreed, setAgreed] = useState(false);
    const [selectedCode, setSelectedCode] = useState(countryCodes[0]);
    const [dropdownOpen, setDropdownOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState("");

    // Form State
    const [formData, setFormData] = useState({
        firstName: "",
        lastName: "",
        workEmail: "",
        phone: "",
        company: "",
        message: ""
    });

    const [loading, setLoading] = useState(false);
    const [formStatus, setFormStatus] = useState("idle"); // "idle" | "success" | "error" | "validationError"
    const [formMessage, setFormMessage] = useState("");

    const dropdownRef = useRef(null);
    const searchInputRef = useRef(null);
    const listRef = useRef(null);

    // Close dropdown on outside click
    useEffect(() => {
        function handleClick(e) {
            if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
                setDropdownOpen(false);
                setSearchQuery("");
            }
        }
        document.addEventListener("mousedown", handleClick);
        return () => document.removeEventListener("mousedown", handleClick);
    }, []);

    // Auto-focus search input when dropdown opens
    useEffect(() => {
        if (dropdownOpen && searchInputRef.current) {
            setTimeout(() => searchInputRef.current.focus(), 50);
        }
    }, [dropdownOpen]);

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

    const handleSubmit = async (e) => {
        e.preventDefault();
        setFormStatus("idle");
        setFormMessage("");

        // Validation
        if (!formData.firstName.trim() || !formData.lastName.trim()) {
            setFormStatus("validationError");
            setFormMessage("Please enter your first and last name.");
            return;
        }
        if (!formData.workEmail.trim() || !EMAIL_REGEX.test(formData.workEmail.trim())) {
            setFormStatus("validationError");
            setFormMessage("Please enter a valid work email address.");
            return;
        }
        if (!formData.phone.trim()) {
            setFormStatus("validationError");
            setFormMessage("Please enter your phone number.");
            return;
        }
        if (!formData.company.trim()) {
            setFormStatus("validationError");
            setFormMessage("Please enter your company name.");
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
                    sheet: "FullForm",
                    firstname: formData.firstName.trim(),
                    lastname: formData.lastName.trim(),
                    workemail: formData.workEmail.trim(),
                    phone: `${selectedCode.code} ${formData.phone.trim()}`,
                    company: formData.company.trim(),
                    message: formData.message.trim(),
                    page: typeof window !== "undefined" ? window.location.pathname : "/",
                }),
            });

            const data = await response.json();

            if (!data.success) {
                throw new Error(data.error || "API returned failure");
            }

            setFormStatus("success");
            setFormMessage("Your message has been sent successfully!");
            setFormData({
                firstName: "",
                lastName: "",
                workEmail: "",
                phone: "",
                company: "",
                message: ""
            });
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

    const inputClass =
        "w-full px-5 py-2 rounded-full bg-white border border-dark-primary text-primary text-[15px] outline-none transition-all duration-300 placeholder:text-primary/40 focus:border-primary focus:shadow-[0_0_0_3px_rgba(245,166,35,0.15)] disabled:opacity-60 disabled:cursor-not-allowed";

    const errorInputClass =
        "w-full px-5 py-2 rounded-full bg-white border border-red-400 text-primary text-[15px] outline-none transition-all duration-300 placeholder:text-primary/40 focus:border-red-500 focus:shadow-[0_0_0_3px_rgba(239,68,68,0.15)] disabled:opacity-60 disabled:cursor-not-allowed";

    const getInputClass = (fieldName) => {
        // Simple heuristic: if there's a validation error related to this field
        if (formStatus === "validationError") {
            const msg = formMessage.toLowerCase();
            if (fieldName === 'firstName' || fieldName === 'lastName') {
                if (msg.includes('name')) return errorInputClass;
            }
            if (fieldName === 'workEmail' && msg.includes('email')) return errorInputClass;
            if (fieldName === 'phone' && msg.includes('phone')) return errorInputClass;
            if (fieldName === 'company' && msg.includes('company')) return errorInputClass;
        }
        return inputClass;
    };

    return (

        <section className="bg-surface-fade-up py-8 sm:py-12 md:py-16 lg:py-20 relative overflow-hidden">
            <RevealSection>
                <Container>
                    <div className="flex flex-col lg:flex-row gap-12 lg:gap-20 items-start">
                        {/* Left — Heading */}
                        <motion.div
                            className="lg:w-[38%] lg:sticky"
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true, amount: 0.3 }}
                        >
                            <motion.div variants={fadeUp} custom={0}>
                                <Typography variant="h2" weight="bold" className="mb-6 leading-[1.1]">
                                    Tell Us
                                    <br />
                                    About Your
                                    <br />
                                    <span className="text-brand">Requirements</span>
                                </Typography>
                            </motion.div>
                            <motion.div variants={fadeUp} custom={1}>
                                <Typography variant="h5" className="leading-relaxed max-w-[320px]">
                                    Answer a few quick questions and we&rsquo;ll route you to the right team.
                                </Typography>
                            </motion.div>
                        </motion.div>

                        {/* Right — Form */}
                        <motion.div
                            className="lg:w-[62%] w-full"
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true, amount: 0.2 }}
                        >
                            {/* Form Card */}
                            <motion.div
                                variants={fadeUp}
                                custom={0}
                                className="bg-surface rounded-[28px] p-8 md:p-10 lg:p-12 border-2 border-primary-dark"
                            >
                                <form className="space-y-5" onSubmit={handleSubmit}>
                                    {/* First Name + Last Name */}
                                    <motion.div variants={fadeUp} custom={1} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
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
                                    </motion.div>

                                    {/* Work Email */}
                                    <motion.div variants={fadeUp} custom={2}>
                                        <input
                                            type="email"
                                            name="workEmail"
                                            value={formData.workEmail}
                                            onChange={handleInputChange}
                                            placeholder="Work Email"
                                            className={getInputClass('workEmail')}
                                            disabled={loading}
                                        />
                                    </motion.div>

                                    {/* Phone with Country Code */}
                                    <motion.div variants={fadeUp} custom={3} className="grid grid-cols-[auto_1fr] gap-4">
                                        {/* Country Code Dropdown */}
                                        <div className="relative" ref={dropdownRef}>
                                            <button
                                                type="button"
                                                disabled={loading}
                                                onClick={() => {
                                                    setDropdownOpen(!dropdownOpen);
                                                    if (dropdownOpen) setSearchQuery("");
                                                }}
                                                className={`flex items-center gap-2.5 px-4 py-2 rounded-full bg-white border border-dark-primary text-primary text-[15px] outline-none transition-all duration-300 hover:border-primary cursor-pointer min-w-[120px] ${loading ? 'opacity-60 cursor-not-allowed' : ''}`}
                                            >
                                                <FlagImg iso={selectedCode.iso} size={24} />
                                                <span className="font-semibold text-[14px]">{selectedCode.code}</span>
                                                <svg
                                                    className={`w-3 h-3 ml-auto transition-transform duration-300 ${dropdownOpen ? "rotate-180" : ""}`}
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
                                                {dropdownOpen && (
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
                                                            className="overflow-y-auto max-h-[220px] overscroll-contain"
                                                            style={{ scrollbarWidth: 'thin', WebkitOverflowScrolling: 'touch' }}
                                                        >
                                                            {filteredCountries.length > 0 ? (
                                                                filteredCountries.map((country) => (
                                                                    <button
                                                                        key={country.iso}
                                                                        type="button"
                                                                        onClick={() => {
                                                                            setSelectedCode(country);
                                                                            setDropdownOpen(false);
                                                                            setSearchQuery("");
                                                                        }}
                                                                        className={`w-full flex items-center gap-3 px-4 py-2.5 text-[14px] transition-colors duration-150 cursor-pointer border-b border-soft last:border-b-0
                                                                            ${selectedCode.iso === country.iso ? "bg-brand/10 text-primary font-semibold" : "text-primary/80 hover:bg-surface/80"}`}
                                                                    >
                                                                        <FlagImg iso={country.iso} size={22} />
                                                                        <span className="truncate">{country.label}</span>
                                                                        <span className="ml-auto text-primary/40 text-[13px] font-medium">{country.code}</span>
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
                                    </motion.div>

                                    {/* Company Name */}
                                    <motion.div variants={fadeUp} custom={4}>
                                        <input
                                            type="text"
                                            name="company"
                                            value={formData.company}
                                            onChange={handleInputChange}
                                            placeholder="Company Name"
                                            className={getInputClass('company')}
                                            disabled={loading}
                                        />
                                    </motion.div>

                                    {/* Message */}
                                    <motion.div variants={fadeUp} custom={5}>
                                        <textarea
                                            disabled={loading}
                                            name="message"
                                            value={formData.message}
                                            onChange={handleInputChange}
                                            placeholder="Tell us more (optional)"
                                            rows={4}
                                            className="w-full px-5 py-4 rounded-2xl bg-white border border-dark-primary text-primary text-[15px] outline-none transition-all duration-300 placeholder:text-primary/40 focus:border-primary focus:shadow-[0_0_0_3px_rgba(245,166,35,0.15)] resize-none disabled:opacity-60 disabled:cursor-not-allowed"
                                        />
                                    </motion.div>

                                    {/* Checkbox */}
                                    <motion.div variants={fadeUp} custom={6} className="flex items-start gap-3 pt-1">
                                        <button
                                            type="button"
                                            disabled={loading}
                                            onClick={() => {
                                                setAgreed(!agreed);
                                                if (formStatus === "validationError" && formMessage.includes("Privacy")) {
                                                    setFormStatus("idle");
                                                    setFormMessage("");
                                                }
                                            }}
                                            className={`w-5 h-5 mt-0.5 rounded-full border flex-shrink-0 flex items-center justify-center transition-all duration-300 cursor-pointer
                                                ${agreed ? "bg-brand border-primary" : "border-dark-primary bg-white hover:border-primary"} ${loading ? "opacity-60 cursor-not-allowed" : ""}`}
                                        >
                                            {agreed && (
                                                <motion.svg
                                                    initial={{ scale: 0 }}
                                                    animate={{ scale: 1 }}
                                                    transition={{ type: "spring", stiffness: 400, damping: 15 }}
                                                    width="10"
                                                    height="10"
                                                    viewBox="0 0 12 12"
                                                    fill="none"
                                                >
                                                    <path d="M2 6L5 9L10 3" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                                </motion.svg>
                                            )}
                                        </button>
                                        <Typography variant="small" className={`leading-relaxed ${formStatus === "validationError" && formMessage.includes("Privacy") ? "text-red-500" : ""}`}>
                                            I agree to be contacted by United Alliances regarding my inquiry and accept the{" "}
                                            <a href="/privacy-policy" className="text-brand hover:underline font-semibold transition-colors duration-200">
                                                Privacy Policy
                                            </a>
                                            .
                                        </Typography>
                                    </motion.div>

                                    <AnimatePresence>
                                        <FormMessage status={formStatus} message={formMessage} />
                                    </AnimatePresence>

                                    {/* Submit Button */}
                                    <motion.div variants={fadeUp} custom={7} className="flex justify-end pt-4">
                                        <button
                                            type="submit"
                                            disabled={loading}
                                            className="group btn-brand-hover pr-2 pl-4 py-2 border borde-primary rounded-full flex items-center gap-3 cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
                                        >
                                            <Typography variant="h6" weight="bold">
                                                {loading ? "Submitting..." : "Submit"}
                                            </Typography>

                                            <span className="bg-icon-circle w-8 h-8 flex items-center justify-center rounded-full bg-dark text-inverse">
                                                <ArrowUpRight size={16} className="arrow-icon transition-transform duration-300 ease-in-out" />
                                            </span>
                                        </button>
                                    </motion.div>
                                </form>
                            </motion.div>

                            {/* Security Note */}
                            <motion.div
                                variants={fadeUp}
                                custom={8}
                                initial="hidden"
                                whileInView="visible"
                                viewport={{ once: true }}
                                className="flex items-center justify-center gap-2 mt-8"
                            >
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" className="text-brand flex-shrink-0">
                                    <rect x="5" y="11" width="14" height="10" rx="2" stroke="currentColor" strokeWidth="2" />
                                    <path d="M8 11V7C8 4.79 9.79 3 12 3C14.21 3 16 4.79 16 7V11" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                                </svg>
                                <Typography variant="small" className="opacity-50">
                                    Your information is 100% secure. We never lose our customers by sharing data.
                                </Typography>
                            </motion.div>
                        </motion.div>
                    </div>
                </Container>
            </RevealSection>
        </section>
    );
}
