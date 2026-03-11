"use client";
import { useState, useCallback, useEffect, useRef, useMemo } from "react";
import { motion, useSpring, useMotionValue, useTransform, animate } from "framer-motion";
import Container from "@ui/Container";
import RevealSection from "@ui/RevealSection";
import Typography from "@ui/Typography";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import { SparklesCore } from "../../ui/Sparkels";

/**
 * A helper component to animate numbers smoothly
 */
function AnimatedNumber({ value, suffix = "", prefix = "", decimals = 2, className = "" }) {
    // Start at the current value immediately to avoid jumping from 0
    const [display, setDisplay] = useState(
        prefix + value.toLocaleString("en-US", {
            minimumFractionDigits: decimals,
            maximumFractionDigits: decimals,
        }) + suffix
    );

    // We use a motion value to track the target value
    const motionValue = useMotionValue(value);

    // We use a spring to interpolate towards the motion value
    const springValue = useSpring(motionValue, {
        stiffness: 70,
        damping: 20,
        restDelta: 0.001
    });

    useEffect(() => {
        // When the parent value changes, update the target motion value
        motionValue.set(value);
    }, [value, motionValue]);

    useEffect(() => {
        // Listen to the spring changes and update the string state
        return springValue.on("change", (latest) => {
            setDisplay(
                prefix +
                latest.toLocaleString("en-US", {
                    minimumFractionDigits: decimals,
                    maximumFractionDigits: decimals,
                }) +
                suffix
            );
        });
    }, [springValue, decimals, prefix, suffix]);

    return <span className={className}>{display}</span>;
}

export default function CalculatorSection() {
    // Default values from the screenshot
    const [hourlyRate, setHourlyRate] = useState("28");
    const [hoursPerWeek, setHoursPerWeek] = useState("40");
    const [vaRate, setVaRate] = useState("8");
    const [dropdownOpen, setDropdownOpen] = useState(false);
    const dropdownRef = useRef(null);

    // Close dropdown when clicking outside
    useEffect(() => {
        const handleClickOutside = (e) => {
            if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
                setDropdownOpen(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    // Helper to compute results for state initialization
    const computeResults = (rateStr, hoursStr, vaStr) => {
        const rate = parseFloat(rateStr) || 0;
        const hours = parseFloat(hoursStr) || 0;
        const va = parseFloat(vaStr) || 0;

        const currentWeekly = rate * hours;
        const vaWeekly = va * hours;
        const weeklySavings = currentWeekly - vaWeekly;
        const monthlySavings = weeklySavings * 4;
        const annualSavings = weeklySavings * 52;
        const savePercent = currentWeekly > 0
            ? Math.round((weeklySavings / currentWeekly) * 100)
            : 0;

        return {
            currentWeekly,
            vaWeekly,
            weeklySavings: Math.max(0, weeklySavings),
            monthlySavings: Math.max(0, monthlySavings),
            annualSavings: Math.max(0, annualSavings),
            savePercent: Math.max(0, savePercent),
        };
    };

    // Initialize with real values so we don't start from 0 on page load
    const [results, setResults] = useState(() =>
        computeResults("28", "40", "8")
    );

    const calculate = useCallback(() => {
        setResults(computeResults(hourlyRate, hoursPerWeek, vaRate));
    }, [hourlyRate, hoursPerWeek, vaRate]);

    // Real-time calculation effect
    useEffect(() => {
        calculate();
    }, [calculate]);

    const handleSubmit = (e) => {
        e.preventDefault();
        calculate();
    };

    return (
        <section className="bg-surface-fade-up py-8 sm:py-12 md:py-16 lg:py-20">
            <RevealSection>
                <Container>
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        viewport={{ once: true }}
                        className="bg-surface border border-dark-primary rounded-3xl lg:rounded-[40px] overflow-hidden relative"
                    >
                        <div className="absolute inset-0 z-0">
                            <SparklesCore
                                id="insuranceSparkles"
                                background="transparent"
                                minSize={0.7}
                                maxSize={1.5}
                                particleDensity={100}
                                className="w-full h-full"
                                particleColor="#23231fff"
                            />
                        </div>

                        <div className="grid grid-cols-1 lg:grid-cols-2 relative z-10">
                            {/* ─── LEFT: FORM ─── */}
                            <div className="p-6 sm:p-8 lg:p-10 xl:p-14">
                                <Typography
                                    variant="h3"
                                    weight="bold"
                                    color="text-primary"
                                    className="mb-3"
                                >
                                    Calculate Your Savings
                                </Typography>
                                <Typography variant="h6" weight="normal" className="mb-10 opacity-80">
                                    Enter your current rates and hours to see potential savings.
                                </Typography>

                                <form onSubmit={handleSubmit} className="space-y-6">
                                    {/* Row: Hourly Rate + Hours */}
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6">
                                        <div>
                                            <Typography
                                                as="label"
                                                variant="h6"
                                                weight="bold"
                                                className="block mb-3"
                                            >
                                                Your Hourly Rate ($)
                                            </Typography>
                                            <input
                                                type="text"
                                                inputMode="decimal"
                                                value={hourlyRate}
                                                onChange={(e) => setHourlyRate(e.target.value)}
                                                className="w-full px-5 py-3 rounded-full border border-primary-dark text-primary
                                                    text-base focus:outline-none focus:border-primary
                                                    transition-colors bg-white shadow-sm"
                                                placeholder="28"
                                            />
                                        </div>
                                        <div>
                                            <Typography
                                                as="label"
                                                variant="h6"
                                                weight="bold"
                                                className="block mb-3"
                                            >
                                                Hours per week
                                            </Typography>
                                            <input
                                                type="text"
                                                inputMode="numeric"
                                                value={hoursPerWeek}
                                                onChange={(e) => setHoursPerWeek(e.target.value)}
                                                className="w-full px-5 py-3 rounded-full border border-primary-dark text-primary
                                                    text-base focus:outline-none focus:border-primary
                                                    transition-colors bg-white shadow-sm"
                                                placeholder="40"
                                            />
                                        </div>
                                    </div>

                                    {/* VA Rate */}
                                    <div>
                                        <Typography
                                            as="label"
                                            variant="h6"
                                            weight="bold"
                                            className="block mb-3"
                                        >
                                            United Alliances VA's Hourly Rate ($)**
                                        </Typography>
                                        <div className="relative" ref={dropdownRef}>
                                            <button
                                                type="button"
                                                onClick={() => setDropdownOpen((prev) => !prev)}
                                                className="w-full px-5 py-3 rounded-full border border-primary-dark text-primary
                                                    text-base focus:outline-none focus:border-primary
                                                    transition-colors bg-white shadow-sm flex items-center justify-between cursor-pointer"
                                            >
                                                <span>{vaRate}</span>
                                                <ChevronDown
                                                    size={18}
                                                    className={`transition-transform duration-200 ${dropdownOpen ? 'rotate-180' : ''}`}
                                                />
                                            </button>
                                            {dropdownOpen && (
                                                <ul className="absolute left-0 right-0 top-full mt-2 bg-white border border-primary-dark rounded-2xl overflow-hidden shadow-lg z-50">
                                                    {["8", "10", "12"].map((val) => (
                                                        <li
                                                            key={val}
                                                            onClick={() => {
                                                                setVaRate(val);
                                                                setDropdownOpen(false);
                                                            }}
                                                            className={`px-5 py-3 cursor-pointer text-base transition-colors
                                                                ${vaRate === val ? 'bg-dark text-inverse font-semibold' : 'text-primary hover:bg-gray-100'}`}
                                                        >
                                                            {val}
                                                        </li>
                                                    ))}
                                                </ul>
                                            )}
                                        </div>
                                    </div>

                                    {/* Submit */}
                                    {/* <motion.div variants={fadeUp} custom={7} className="flex justify-end pt-4"> */}
                                    <button className="group btn-brand-hover w-full w-fit pr-2 pl-6 py-2.5 border border-dark-primary rounded-full flex items-center justify-between gap-4 cursor-pointer mt-4">
                                        <Typography variant="h6" weight="bold">
                                            Submit
                                        </Typography>

                                        {/* <Typography variant="h6" weight="semibold" className="flex-1 text-center">
                                            Submit
                                        </Typography> */}

                                        <span className="bg-icon-circle w-8 h-8 flex items-center justify-center rounded-full bg-dark text-inverse">
                                            <ArrowUpRight size={16} className="arrow-icon transition-transform duration-300 ease-in-out" />
                                        </span>
                                    </button>
                                    {/* </motion.div> */}
                                </form>

                                {/* Disclaimer - Visible only on Desktop (Inside left column) */}
                                <div className="hidden lg:block mt-12">
                                    <Typography variant="small" className="leading-relaxed opacity-60">
                                        *The above-mentioned United Alliances rate is indicative and
                                        represents a starting range only. Final pricing may vary and shall
                                        be determined upon detailed evaluation of project scope, service
                                        requirements, timelines, and mutually agreed commercial terms.
                                    </Typography>
                                </div>
                            </div>

                            {/* ─── RIGHT: RESULTS ─── */}
                            <div className="p-6 sm:p-8 lg:p-10 xl:p-12 flex flex-col gap-5 justify-center">
                                {/* Potential Savings Card */}
                                <motion.div
                                    initial={{ opacity: 0, scale: 0.95 }}
                                    whileInView={{ opacity: 1, scale: 1 }}
                                    transition={{ duration: 0.5, delay: 0.2 }}
                                    viewport={{ once: true }}
                                    className="bg-dark rounded-2xl p-6 sm:p-8 text-center"
                                >
                                    <Typography
                                        variant="h4"
                                        weight="bold"
                                        color="text-inverse"
                                        className="mb-5"
                                    >
                                        Your Potential Savings
                                    </Typography>

                                    {/* Weekly + Monthly row */}
                                    <div className="grid grid-cols-2 gap-4 mb-4">
                                        <div className="bg-white rounded-xl py-4 px-3 shadow-sm flex flex-col items-center">
                                            <Typography
                                                variant="h4"
                                                weight="bold"
                                                color="text-primary"
                                                className="leading-tight"
                                            >
                                                <AnimatedNumber value={results.weeklySavings} prefix="$" />
                                            </Typography>
                                            <Typography
                                                as="span"
                                                variant="small"
                                                weight="normal"
                                                color="text-primary"
                                                className="text-[10px] sm:text-[11px] opacity-70 mt-1"
                                            >
                                                Weekly Savings
                                            </Typography>
                                        </div>
                                        <div className="bg-white rounded-xl py-4 px-2 shadow-sm flex flex-col items-center">
                                            <Typography
                                                variant="h4"
                                                weight="bold"
                                                color="text-primary"
                                                className="leading-tight"
                                            >
                                                <AnimatedNumber value={results.monthlySavings} prefix="$" />
                                            </Typography>
                                            <Typography
                                                as="span"
                                                variant="small"
                                                weight="normal"
                                                color="text-primary"
                                                className="text-[10px] sm:text-[11px] opacity-70 mt-1"
                                            >
                                                Monthly Savings
                                            </Typography>
                                        </div>
                                    </div>

                                    {/* Annual — large */}
                                    <div className="bg-white rounded-xl py-8 px-4 shadow-sm flex flex-col items-center">
                                        <div className="relative inline-block pb-1">
                                            <Typography
                                                variant="h2"
                                                weight="bold"
                                                color="text-primary"
                                                className="leading-tight mb-2"
                                            >
                                                <AnimatedNumber value={results.annualSavings} prefix="$" />
                                            </Typography>
                                        </div>
                                        <Typography
                                            as="span"
                                            variant="small"
                                            weight="normal"
                                            color="text-primary"
                                            className="opacity-70"
                                        >
                                            Annual Savings
                                        </Typography>
                                    </div>
                                </motion.div>

                                {/* Cost Breakdown Card */}
                                <motion.div
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.5, delay: 0.35 }}
                                    viewport={{ once: true }}
                                    className="bg-white rounded-2xl border border-soft p-6 sm:p-8"
                                >
                                    <Typography variant="h4" weight="bold" className="mb-6">
                                        Cost Breakdown
                                    </Typography>

                                    <div className="space-y-4">
                                        {/* Current Weekly */}
                                        <div className="flex items-center justify-between">
                                            <Typography variant="h6" weight="normal" color="text-primary">
                                                Current Weekly Cost
                                            </Typography>
                                            <Typography variant="h6" weight="medium" color="text-brand">
                                                <AnimatedNumber value={results.currentWeekly} prefix="$" />
                                            </Typography>
                                        </div>

                                        {/* VA Weekly */}
                                        <div className="flex items-center justify-between">
                                            <Typography variant="h6" weight="normal" color="text-primary">
                                                VA Weekly Cost
                                            </Typography>
                                            <Typography variant="h6" weight="medium" color="text-brand">
                                                <AnimatedNumber value={results.vaWeekly} prefix="$" />
                                            </Typography>
                                        </div>

                                        {/* You Save */}
                                        <div className="flex items-center justify-between pt-2">
                                            <Typography variant="h5" weight="semibold" color="text-primary">
                                                You Save
                                            </Typography>
                                            <Typography variant="h5" weight="medium" color="text-brand">
                                                <AnimatedNumber value={results.savePercent} suffix="%" decimals={0} />
                                            </Typography>
                                        </div>
                                    </div>
                                </motion.div>
                            </div>

                            {/* ─── BOTTOM DISCLAIMER - Visible only on Mobile (at the end of the stack) ─── */}
                            <div className="p-6 sm:p-8 lg:hidden pt-0">
                                <Typography variant="small" className="leading-relaxed opacity-60">
                                    *The above-mentioned United Alliances rate is indicative and
                                    represents a starting range only. Final pricing may vary and shall
                                    be determined upon detailed evaluation of project scope, service
                                    requirements, timelines, and mutually agreed commercial terms.
                                </Typography>
                            </div>
                        </div>
                    </motion.div>
                </Container>
            </RevealSection >
        </section>
    );
}
