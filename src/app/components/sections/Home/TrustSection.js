"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Container from "@ui/Container";
import RevealSection from "@ui/RevealSection";
import { GlowingEffect } from "@ui/GlowingEffect";
import Typography from "@ui/Typography";
import InfiniteLogoScroll from "@ui/InfiniteLogoScroll";

export default function TrustSection() {
  const [hoveredCard, setHoveredCard] = useState(null);

  const logos = [
    {
      name: "ARRY'S",
      style: { color: "rgba(0,0,0,0.25)", fontWeight: "300", letterSpacing: "0.1em" },
    },
    {
      name: "zapier",
      style: { color: "var(--color-secondary)", fontWeight: "600" },
      prefix: "—",
    },
    {
      name: "do yoga",
      style: { color: "var(--color-secondary)", fontWeight: "400" },
    },
    { name: "scale", style: { color: "var(--color-secondary)", fontWeight: "300" } },
    {
      name: "vistapi",
      style: { color: "rgba(0,0,0,0.4)", fontWeight: "400" },
      prefix: "▼",
    },
  ];

  return (
    <RevealSection>
      <section className="py-8 sm:py-12 md:py-16 lg:py-20 bg-white">
        <Container>
          <div className="max-w-7xl mx-auto">

            {/* Header */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="text-center mb-12 md:mb-16 px-4"
            >

              <Typography variant="h2" weight="bold" className="mb-6">
                Trusted by 25+ Insurance Agencies
              </Typography>

              <Typography variant="h5" weight="normal" className="leading-relaxed">
                We work exclusively with insurance agencies and brokerages, so our team understands
                <br className="hidden md:block" />
                your systems, workflows, and daily operational demands.
              </Typography>
              <br />
              <Typography variant="h5" weight="normal" className="leading-relaxed">
                Agencies rely on United Alliances to support quoting, policy servicing, renewals,
                <br className="hidden md:block" />
                and back-office operations with accuracy and consistency.
              </Typography>
            </motion.div>

            {/* Logo Slider */}
            <InfiniteLogoScroll logos={logos} isWhite={true} />

            {/* Middle Description */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="text-center mb-12 md:mb-16 px-4"
            >

              <Typography variant="h5" weight="normal" className="leading-relaxed">
                {/* By combining advanced technology with expert clinician care,
                <br className="hidden md:block" />
                we provide an accessible pathway to diagnosis & aftercare in Ireland. */}
                Our insurance virtual assistants support agencies with quoting, renewals, policy servicing,
                <br className="hidden md:block" />
                {" "}and operational workflows—built specifically for the insurance industry.
              </Typography>
            </motion.div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 max-w-5xl mx-auto px-4 md:px-12">

              {/* Card 1 */}
              <motion.div
                whileHover={{ y: -10 }}
                onHoverStart={() => setHoveredCard(0)}
                onHoverEnd={() => setHoveredCard(null)}
                className="relative rounded-3xl bg-white"
              >

                <GlowingEffect
                  blur={1}
                  borderWidth={3}
                  spread={80}
                  glow={true}
                  disabled={false}
                  proximity={64}
                  inactiveZone={0.01}
                />
                <motion.div
                  className="bg-surface border border-soft rounded-3xl p-8 text-center flex flex-col items-center justify-start pt-8 h-[160px] md:h-[180px]"
                  animate={{
                    boxShadow: hoveredCard === 0
                      ? "0 25px 50px -12px rgba(0,0,0,0.12)"
                      : "0 4px 6px -1px rgba(0,0,0,0.05)"
                  }}
                >
                  <Typography variant="h1" weight="bold" className="mb-2">25+</Typography>
                  <Typography variant="h6" weight="medium">
                    Agencies Supported
                  </Typography>
                </motion.div>

              </motion.div>

              {/* Card 2 */}
              <motion.div
                whileHover={{ y: -10 }}
                onHoverStart={() => setHoveredCard(1)}
                onHoverEnd={() => setHoveredCard(null)}
                className="relative rounded-3xl"
              >
                <GlowingEffect
                  blur={1}
                  borderWidth={3}
                  spread={80}
                  glow={true}
                  disabled={false}
                  proximity={64}
                  inactiveZone={0.01}
                />
                <motion.div
                  className="bg-dark rounded-3xl p-8 text-center flex flex-col items-center justify-start pt-8 h-[160px] md:h-[180px]"
                  animate={{
                    boxShadow: hoveredCard === 1
                      ? "0 25px 50px -12px rgba(0,0,0,0.12)"
                      : "0 4px 6px -1px rgba(0,0,0,0.05)"
                  }}
                >
                  <Typography variant="h1" weight="bold" color="text-inverse" className="mb-2">4.2</Typography>
                  <Typography variant="h6" weight="medium" color="text-inverse" className="mb-2">
                    Average Client Rating
                  </Typography>

                  <div className="flex gap-1 text-brand text-xl">
                    {[0, 1, 2, 3, 4].map((i) => (
                      <motion.span
                        key={i}
                        initial={{ opacity: 0, scale: 0 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{
                          delay: i * 0.3,
                          type: "spring",
                          stiffness: 260,
                          damping: 20,
                        }}
                        className={
                          i < 4
                            ? "text-brand drop-shadow-[0_0_6px_rgba(245,166,35,0.6)]"
                            : "text-brand/30"
                        }
                      >
                        ★
                      </motion.span>
                    ))}
                  </div>

                </motion.div>
              </motion.div>

              {/* Card 3 */}
              <motion.div
                whileHover={{ y: -10 }}
                onHoverStart={() => setHoveredCard(2)}
                onHoverEnd={() => setHoveredCard(null)}
                className="relative rounded-3xl"
              >
                <GlowingEffect
                  blur={1}
                  borderWidth={3}
                  spread={80}
                  glow={true}
                  disabled={false}
                  proximity={64}
                  inactiveZone={0.01}
                />
                <motion.div
                  className="bg-surface border border-soft rounded-3xl p-8 text-center flex flex-col items-center justify-start pt-8 h-[160px] md:h-[180px]"
                  animate={{
                    boxShadow: hoveredCard === 2
                      ? "0 25px 50px -12px rgba(0,0,0,0.12)"
                      : "0 4px 6px -1px rgba(0,0,0,0.05)"
                  }}
                >
                  <Typography variant="h1" weight="bold" className="mb-2">~10k+</Typography>
                  <Typography variant="h6" weight="medium">
                    Policies Processed
                  </Typography>
                </motion.div>
              </motion.div>

            </div>
          </div>
        </Container>
      </section>
    </RevealSection>
  );
}
