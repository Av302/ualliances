"use client";
import { useState } from "react";
import { Plus, Minus, ArrowUpRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Container from "@ui/Container";
import RevealSection from "@ui/RevealSection";
import Typography from "@ui/Typography";

const faqs = [
  {
    q: "Real stories from businesses scaling their outreach.",
    a: "United Alliances provides highly trained virtual assistants exclusively for the insurance industry, helping agencies scale faster, reduce operational burden, and deliver better client experiences without compromising compliance or quality.",
  },
  {
    q: "Real stories from businesses scaling their outreach.",
    a: "United Alliances provides highly trained virtual assistants exclusively for the insurance industry, helping agencies scale faster, reduce operational burden, and deliver better client experiences without compromising compliance or quality.",
  },
  {
    q: "Real stories from businesses scaling their outreach.",
    a: "United Alliances provides highly trained virtual assistants exclusively for the insurance industry, helping agencies scale faster, reduce operational burden, and deliver better client experiences without compromising compliance or quality.",
  },
  {
    q: "Real stories from businesses scaling their outreach.",
    a: "United Alliances provides highly trained virtual assistants exclusively for the insurance industry, helping agencies scale faster, reduce operational burden, and deliver better client experiences without compromising compliance or quality.",
  },
];

export default function FaqSection({
  faqsData = faqs,
  title = "FAQs",
  heading = <>Frequently Asked Questions</>,
  description = "Real stories from businesses scaling their outreach with United Alliances."
}) {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <RevealSection>
      <section className="py-8 sm:py-12 md:py-16 lg:py-20 bg-surface rounded-b-[30px] lg:rounded-b-[60px] mb-[-60px] relative z-10">
        <Container>
          <div className="grid md:grid-cols-12 gap-16">
            <div className="md:col-span-5 lg:col-span-4">

              <Typography variant="h2" weight="bold" className="mb-6">
                {heading}
              </Typography>

              <Typography variant="h5">
                {description}
              </Typography>
            </div>

            <div className="space-y-4 md:col-span-7 lg:col-span-8">
              {faqsData.map((item, i) => {
                const isOpen = i === openIndex;

                return (
                  <div
                    key={i}
                    className="bg-white rounded-2xl border border-soft px-6 py-4"
                  >
                    <button
                      onClick={() => setOpenIndex(isOpen ? null : i)}
                      className="flex items-center justify-between w-full"
                    >
                      <Typography variant="h4" weight="bold" className="text-left">
                        {item.q}
                      </Typography>
                      {isOpen ? <Minus /> : <Plus />}
                    </button>

                    <AnimatePresence>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{
                            height: "auto",
                            opacity: 1,
                            transition: {
                              height: {
                                duration: 0.4,
                                ease: [0.04, 0.62, 0.23, 0.98], // Custom cubic-bezier for a "pro" feel
                              },
                              opacity: {
                                duration: 0.25,
                                delay: 0.1, // Wait slightly for height to start moving
                              },
                            },
                          }}
                          exit={{
                            height: 0,
                            opacity: 0,
                            transition: {
                              height: { duration: 0.3 },
                              opacity: { duration: 0.2 },
                            },
                          }}
                          className="overflow-hidden"
                        >

                          <Typography variant="h6" className="mt-4 leading-relaxed pb-2 text-left">
                            {item.a}
                          </Typography>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="mt-20 bg-brand rounded-3xl border border-primary-dark px-10 py-12 flex flex-col md:flex-row items-center justify-between gap-6">
            <Typography variant="h3" weight="bold" color="text-inverse" className="text-center md:text-left">
              Start Saving With a Free Consultation
            </Typography>
            <button className="group btn-cta cursor-pointer text-primary border border-primary-dark rounded-full pr-3 pl-6 py-3 flex items-center gap-3 font-semibold transition-all duration-300">
              <Typography variant="h6" weight="bold">
                Calculate Savings
              </Typography>
              <span className="bg-icon-circle w-8 h-8 flex items-center justify-center rounded-full bg-dark text-inverse">
                <ArrowUpRight size={16} className="arrow-rotate transition-transform duration-300 ease-in-out" />
              </span>
            </button>



          </div>
        </Container>
      </section>
    </RevealSection>
  );
}
