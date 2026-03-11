"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Container from "@ui/Container";
import RevealSection from "@ui/RevealSection";
import Typography from "@ui/Typography";

const locations = [
    {
        id: "us",
        country: "United States",
        subtitle: "Client Strategy & Compliance",
        address: ["1468 W 9th St. Suit 2003,", "Cleveland OH, 44118"],
        mapSrc:
            "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2988.2!2d-81.6944!3d41.5005!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8830f06e3666ddb1%3A0x3b6e3b8e3e1c5a5a!2s1468+W+9th+St+%232003%2C+Cleveland%2C+OH+44113!5e0!3m2!1sen!2sus!4v1700000000000",
    },
    {
        id: "in",
        country: "India",
        subtitle: "Operations & Virtual Assistant Teams",
        address: ["A-704, Mondeal Square,", "Prahladnagar, Ahmedabad", "382481"],
        mapSrc:
            "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2382.7955228021547!2d72.50074187466436!3d23.012160657377446!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x395e9b26b81c2595%3A0x3db060230c66e1be!2sMondeal%20Square!5e0!3m2!1sen!2sin!4v1770830537634!5m2!1sen!2sin",
    },
];

const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    visible: (i) => ({
        opacity: 1,
        y: 0,
        transition: { duration: 0.5, delay: i * 0.1, ease: "easeOut" },
    }),
};

export default function MapSection() {
    const [active, setActive] = useState(0);

    return (
        <RevealSection>
            <section className="bg-surface-fade-down py-8 sm:py-12 md:py-16 lg:py-20 relative overflow-hidden">
                <Container>
                    <motion.div
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, amount: 0.2 }}
                    >

                        {/* Heading */}
                        <motion.div variants={fadeUp} custom={1}>
                            <Typography variant="h2" weight="bold" className="mb-5 leading-[1.1]">
                                Our <span className="text-brand">Global</span> Presence
                            </Typography>
                        </motion.div>

                        {/* Subtitle */}
                        <motion.div variants={fadeUp} custom={2}>
                            <Typography variant="h5" className="leading-relaxed max-w-[520px] mb-12">
                                One unified team, strategically positioned to support insurance
                                agencies across time zones, without missing a beat.
                            </Typography>
                        </motion.div>

                        {/* Mobile View — Cards with overlapping maps */}
                        <div className="flex flex-col gap-8 lg:hidden">
                            {locations.map((loc, i) => {
                                return (
                                    <motion.div
                                        key={loc.id}
                                        variants={fadeUp}
                                        custom={3 + i}
                                        className="rounded-[25px] shadow-[0_8px_40px_rgba(0,0,0,0.08)]"
                                    >
                                        {/* Address Info */}
                                        <div className="rounded-[25px] px-8 py-8 pb-12 relative z-10 border bg-dark border-primary-dark">
                                            <Typography variant="h4" weight="bold" color="text-inverse" className="mb-1 leading-tight">
                                                {loc.country}
                                            </Typography>
                                            <Typography variant="h6" color="text-inverse" className="mb-6 opacity-80">
                                                {loc.subtitle}
                                            </Typography>
                                            <div className="flex items-center gap-5">
                                                <div className="w-12 h-12 rounded-full border-2 border-inverse/20 bg-white/10 flex items-center justify-center flex-shrink-0">
                                                    <span className="w-2.5 h-2.5 rounded-full bg-white" />
                                                </div>
                                                <div className="text-inverse">
                                                    {loc.address.map((line, idx) => (
                                                        <Typography as="span" key={idx} variant="small" color="text-inverse" className="block">
                                                            {line}
                                                        </Typography>
                                                    ))}
                                                </div>
                                            </div>
                                        </div>
                                        {/* Map — overlapping the address card */}
                                        <div className="relative h-[280px] overflow-hidden rounded-[20px] border border-primary-dark -mt-9 z-20 bg-white">
                                            <iframe
                                                src={loc.mapSrc}
                                                width="100%"
                                                height="100%"
                                                style={{ border: 0 }}
                                                allowFullScreen=""
                                                loading="lazy"
                                                referrerPolicy="no-referrer-when-downgrade"
                                                title={`Map - ${loc.country}`}
                                                className="h-full w-full"
                                            />
                                        </div>
                                    </motion.div>
                                );
                            })}
                        </div>

                        {/* Desktop View — Tabbed layout */}
                        <motion.div
                            variants={fadeUp}
                            custom={3}
                            className="hidden lg:grid rounded-[25px] overflow-hidden max-h-[500px] shadow-[0_8px_40px_rgba(0,0,0,0.08)] grid-cols-[45%_55%] bg-white"
                        >
                            {/* Left — Address Panel */}
                            <div className="flex flex-col relative z-10 bg-white rounded-[25px] overflow-hidden h-full border border-primary-dark">
                                {locations.map((loc, i) => {
                                    const isActive = active === i;
                                    return (
                                        <button
                                            key={loc.id}
                                            type="button"
                                            onClick={() => setActive(i)}
                                            className="text-left px-10 py-8 cursor-pointer relative flex-1 outline-none group flex flex-col justify-center"
                                        >
                                            {/* Active Background Card */}
                                            {isActive && (
                                                <motion.div
                                                    layoutId="activeCardBackground"
                                                    className="absolute inset-0 bg-dark rounded-[25px] shadow-lg z-0"
                                                    initial={false}
                                                    transition={{ type: "spring", bounce: 0.1, duration: 0.6 }}
                                                />
                                            )}

                                            {/* Content Layering */}
                                            <div className="relative z-10">
                                                <Typography
                                                    variant="h4"
                                                    weight="bold"
                                                    color={isActive ? "text-inverse" : "text-primary"}
                                                    className="mb-1 leading-tight transition-colors duration-500"
                                                >
                                                    {loc.country}
                                                </Typography>

                                                <Typography
                                                    variant="h6"
                                                    color={isActive ? "text-inverse" : "text-primary"}
                                                    className={`mb-6 transition-opacity duration-500 ${isActive ? "opacity-80" : "opacity-60"}`}
                                                >
                                                    {loc.subtitle}
                                                </Typography>

                                                <div className="flex items-center gap-5">
                                                    {/* Pin Circle */}
                                                    <div
                                                        className={`w-12 h-12 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition-all duration-500
                                                            ${isActive
                                                                ? "border-inverse/20 bg-white/10"
                                                                : "border-soft bg-gray"}`}
                                                    >
                                                        <span className={`w-2.5 h-2.5 rounded-full transition-colors duration-500 ${isActive ? "bg-white" : "bg-dark/40"}`} />
                                                    </div>

                                                    {/* Address Text */}
                                                    <div>
                                                        {loc.address.map((line, idx) => (
                                                            <Typography
                                                                as="span"
                                                                key={idx}
                                                                variant="small"
                                                                weight="normal"
                                                                color={isActive ? "text-inverse" : "text-primary"}
                                                                className="block transition-colors duration-500"
                                                            >
                                                                {line}
                                                            </Typography>
                                                        ))}
                                                    </div>
                                                </div>
                                            </div>
                                        </button>
                                    );
                                })}
                            </div>

                            {/* Right — Google Map */}
                            <div className="relative h-full min-h-full overflow-hidden rounded-[25px] border border-primary-dark -ml-20 z-20 bg-white">
                                {locations.map((loc, i) => (
                                    <motion.div
                                        key={loc.id}
                                        initial={false}
                                        animate={{ opacity: active === i ? 1 : 0 }}
                                        transition={{ duration: 0.5, ease: "easeInOut" }}
                                        className="absolute inset-0 h-full w-full"
                                        style={{ pointerEvents: active === i ? "auto" : "none" }}
                                    >
                                        <iframe
                                            src={loc.mapSrc}
                                            width="100%"
                                            height="100%"
                                            style={{ border: 0 }}
                                            allowFullScreen=""
                                            loading="lazy"
                                            referrerPolicy="no-referrer-when-downgrade"
                                            title={`Map - ${loc.country}`}
                                            className="h-full w-full"
                                        />
                                    </motion.div>
                                ))}
                            </div>
                        </motion.div>
                    </motion.div>
                </Container>
            </section>
        </RevealSection>
    );
}
