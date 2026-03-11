
"use client";
import { motion } from "framer-motion";
import Container from "@ui/Container";
import RevealSection from "@ui/RevealSection";


export default function QuotationSection() {
    return (
        <RevealSection>
            <section
                className="bg-surface-fade-down py-8 sm:py-12 md:py-16 lg:py-20 relative overflow-hidden"
            >
                <Container>
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        viewport={{ once: true }}
                        className="mt-20"
                    >
                        {/* h2: "text-3xl sm:text-3xl md:text-4xl lg:text-5xl", */}
                        <p className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
                            We don't <span className="text-brand">sell hours.</span>
                            <br />
                            We build <span className="text-brand">dedicated support teams</span>
                        </p>
                    </motion.div>
                </Container>
            </section>
        </RevealSection>
    );
}


