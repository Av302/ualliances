"use client";
import Image from "next/image";
import Container from "@ui/Container";
import { ArrowUpRight } from "lucide-react";
import {
  motion,
  useMotionValue,
  useTransform,
  animate,
  useInView,
  useAnimationFrame,
} from "framer-motion";
import { useEffect } from "react";
import { useRef, useState } from "react";
import RevealSection from "@ui/RevealSection";
import AutoScrollList from "@ui/AutoScrollList";
import { GlowingEffect } from "@ui/GlowingEffect";
import Typography from "@ui/Typography";

export default function WhyChooseSection() {
  return (
    <RevealSection>
      <section className="bg-white py-8 sm:py-12 md:py-16 lg:py-20">
        <Container>
          {/* Section Header */}
          <div className="text-center mb-16 max-w-3xl mx-auto">
            <Typography variant="h2" weight="bold" className="mb-4">
              Why Choose United Alliances?
            </Typography>

            <Typography variant="h5" weight="normal" className="leading-relaxed">
              Built specifically for insurance agencies that need reliable operations, secure workflows, and scalable support.
            </Typography>
          </div>

          {/* 🔝 TOP ROW */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-4 lg:gap-6 mb-4 lg:mb-6">
            {/* LEFT — BIG CARD */}
            <Card className="md:col-span-1 lg:col-span-7">

              <Typography variant="h4" weight="bold" className="mb-4">
                Insurance-Focused Expertise
              </Typography>

              <Typography variant="h6" className="mb-4">
                Our assistants are trained in insurance workflows, policy servicing, renewals, endorsements, and AMS systems—so tasks are handled accurately and efficiently.
              </Typography>

              {/* Sliding Team Images */}
              {/* Sliding Team Images WITH EDGE FADE */}
              <InfiniteImageScroll />

              <div className="flex items-end justify-between gap-6 mt-6">

                <Typography variant="h6" className="max-w-xl">
                  Faster onboarding. Fewer errors. Seamless collaboration with your internal team.
                </Typography>
                <span className="icon-circle flex-shrink-0 cursor-pointer">
                  <ArrowUpRight className="arrow-rotate" size={28} />
                </span>
              </div>
            </Card>

            {/* RIGHT — SMALL CARD */}
            <Card className="md:col-span-1 lg:col-span-5">
              <Typography variant="h4" weight="bold" className="mb-4">
                Security & Compliance
              </Typography>

              <Typography variant="h6" className="mb-6">
                Insurance operations require strict data protection. Our structured workflows ensure secure handling of client and policy data at every stage.
              </Typography>

              {/* Auto Scrolling Compliance List */}
              <AutoScrollList
                items={[
                  "Ongoing Compliance Training",
                  "Data Privacy First Approach",
                  "ISO 27001 Standards",
                  "NDA-Protected Assistants",
                  "Secure Remote Access"
                ]}
              />
            </Card>
          </div>

          {/* 🔻 BOTTOM ROW */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-4 lg:gap-6">

            {/* LEFT — SMALL CARD */}
            <Card className="flex flex-col lg:col-span-5 !pb-0">
              <Typography variant="h4" weight="bold" className="mb-4">
                Structured Quality Control
              </Typography>

              <div className="flex gap-4 sm:gap-6 flex-1">
                {/* TEXT */}
                {/* <div className="flex-1 pb-1 sm:pb-8 md:pb-12"> */}
                <div className="flex-1 pb-1">
                  <Typography variant="h6" className="mb-4">
                    Agencies rely on us for consistent, process-driven execution.
                  </Typography>

                  <ul className="space-y-1">
                    {["Reliable Execution", "Monitored Workflows", "Performance Tracked", "Enterprise Ready"].map((item, i) => (
                      <li key={i} className="flex items-center gap-3">
                        <div className="flex-shrink-0 w-5 h-5 rounded-full bg-brand flex items-center justify-center">
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M20 6L9 17L4 12" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                        </div>
                        <Typography
                          as="span"
                          variant="h5"
                        >
                          {item}
                        </Typography>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* IMAGE — pushed to bottom-right */}
                <div className="relative flex-shrink-0 w-[140px] sm:w-[180px] h-[200px] sm:h-[240px] self-end">
                  <Image
                    src="/images/whyChooseSection/structured-img.png"
                    alt="Team member"
                    fill
                    className="rounded-t-2xl object-cover"
                  />
                </div>
              </div>
            </Card>

            {/* RIGHT — BIG CARD */}
            <Card className="lg:col-span-7">
              <Typography variant="h4" weight="bold" className="mb-4">
                {/* Quality & Reliability */}
                Real Operational Results
              </Typography>

              <Typography variant="h6" className="mb-8">
                Insurance agencies work with United Alliances because the impact is measurable.
              </Typography>

              <div className="grid grid-cols-1 sm:grid-cols-3 text-left gap-2">
                <Stat number="46%" label="Lower operational workload" />
                <Stat number="31%" label="Less time spent on admin tasks" />
                <Stat number="2×" label="operational capacity without hiring" />
              </div>
            </Card>

          </div>

        </Container>
      </section>
    </RevealSection>
  );
}



function Card({ children, className = "" }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      viewport={{ once: true }}
      className={`bg-surface relative border border-white/10 rounded-2xl p-5 sm:p-6 md:p-8 ${className}`}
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

      {children}
    </motion.div>
  );
}


/* Stat Block */
function Stat({ number, label }) {
  const match = number.match(/[\d.]+/);
  const value = match ? parseFloat(match[0]) : 0;
  const suffix = number.replace(match, "");

  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const count = useMotionValue(0);
  const rounded = useTransform(count, (latest) =>
    value % 1 !== 0 ? latest.toFixed(1) : Math.round(latest),
  );

  const [display, setDisplay] = useState(0);

  useEffect(() => {
    const unsubscribe = rounded.on("change", (v) => {
      setDisplay(v);
    });

    if (isInView) {
      const controls = animate(count, value, {
        duration: 2,
        ease: "easeOut",
      });
      return () => {
        controls.stop();
        unsubscribe();
      };
    }

    return unsubscribe;
  }, [isInView, value, count, rounded]);

  return (
    <div ref={ref} className="flex flex-col items-center text-center md:items-start md:text-left bg-white border border-black/10 rounded-2xl p-2 lg:p-4 shadow-sm">
      <Typography variant="h2" weight="bold" color="text-brand" className="mb-2">
        {display}
        {suffix}
      </Typography>

      <Typography variant="h6" className="text-primary leading-tight">
        {label}
      </Typography>
    </div>
  );

}

const teamImages = [
  "/images/whyChooseSection/image1.png",
  "/images/whyChooseSection/image2.png",
  "/images/whyChooseSection/image3.png",
  "/images/whyChooseSection/image4.png",
];

function InfiniteImageScroll() {
  const x = useMotionValue(0);
  const [isPaused, setIsPaused] = useState(false);

  // speed = px per second
  const SPEED = 40;

  useAnimationFrame((t, delta) => {
    if (isPaused) return;

    const moveBy = (delta / 1000) * SPEED;
    x.set(x.get() - moveBy);

    // Reset seamlessly after half width (since items are duplicated)
    if (Math.abs(x.get()) > 800) {
      // adjust based on total width
      x.set(0);
    }
  });

  return (
    <div
      className="relative overflow-hidden my-8"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Edge fades */}
      <div className="pointer-events-none absolute left-0 top-0 h-full w-16 bg-gradient-to-r from-[#FFF6EE] to-transparent z-10" />
      <div className="pointer-events-none absolute right-0 top-0 h-full w-16 bg-gradient-to-l from-[#FFF6EE] to-transparent z-10" />

      <motion.div style={{ x }} className="flex gap-4 w-max">
        {[...Array(16)].map((_, i) => {
          const img = teamImages[i % teamImages.length];
          return (
            <div
              key={i}
              className="relative flex-shrink-0 
  w-[110px] h-[110px] 
  xs:w-[130px] xs:h-[130px] 
  sm:w-[160px] sm:h-[160px] 
  md:w-[200px] md:h-[200px]"
            >
              <Image
                src={img}
                alt="Team member"
                fill
                className="rounded-full border border-primary-dark object-cover"
              />
            </div>
          );
        })}
      </motion.div>
    </div>
  );
}
