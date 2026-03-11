"use client";

import { useRef } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight, Quote, Star } from "lucide-react";
import { motion } from "framer-motion";
import Container from "@ui/Container";
import RevealSection from "@ui/RevealSection";
import RevealCard from "@ui/RevealCard";
import Typography from "@ui/Typography";
import { testimonials } from "@/app/data/testimonials";

export default function ReviewSection() {
  const scrollRef = useRef(null);
  const indexRef = useRef(0);

  const loopCards = [...testimonials, ...testimonials];

  const scroll = (dir) => {
    if (!scrollRef.current) return;

    const card = scrollRef.current.children[0];
    const gap = 32; // gap-8
    const cardWidth = card.offsetWidth + gap;
    const total = testimonials.length;

    if (dir === "right") indexRef.current++;
    else indexRef.current--;

    if (indexRef.current < 0) {
      indexRef.current = total - 1;
      scrollRef.current.scrollLeft = cardWidth * total;
    }

    if (indexRef.current >= total * 2) {
      indexRef.current = total;
      scrollRef.current.scrollLeft = cardWidth * total;
    }

    scrollRef.current.scrollTo({
      left: cardWidth * indexRef.current,
      behavior: "smooth",
    });
  };

  return (
    <section className="py-8 sm:py-12 md:py-16 lg:py-20 bg-surface-fade-up overflow-x-hidden overflow-y-visible">
      <RevealSection>
        <Container>
          {/* Header */}
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <Typography variant="h2" weight="bold" className="leading-tight mb-6">
                See What Our
                <br />
                Customers Are Saying
              </Typography>
              <Typography variant="h5" weight="normal" className="leading-relaxed">
                Real feedback from agencies scaling operations with United Alliances.
              </Typography>
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => scroll("left")}
                className="w-12 h-12 rounded-full bg-brand text-primary flex items-center justify-center hover:scale-105 active:scale-95 transition cursor-pointer"
              >
                <ArrowLeft size={20} />
              </button>
              <button
                onClick={() => scroll("right")}
                className="w-12 h-12 rounded-full bg-brand text-primary flex items-center justify-center hover:scale-105 active:scale-95 transition cursor-pointer"
              >
                <ArrowRight size={20} />
              </button>
            </div>
          </div>

          <div className="relative">
            <div className="edge-fade-right absolute right-0 top-0 bottom-12 w-50 z-10 pointer-events-none backdrop-blur-[0.5px]" />

            <div
              ref={scrollRef}
              className="flex gap-8 overflow-x-auto lg:overflow-hidden pb-12 no-scrollbar scroll-smooth"
              onScroll={(e) => {
                if (window.innerWidth >= 1024) return;

                const container = e.currentTarget;
                const card = container.children[0];
                if (!card) return;

                const gap = 32;
                const cardWidth = card.offsetWidth + gap;
                const total = testimonials.length;
                const halfScroll = cardWidth * total;

                if (container.scrollLeft <= 10) {
                  container.scrollLeft = halfScroll;
                } else if (container.scrollLeft >= halfScroll * 2 - container.offsetWidth) {
                  container.scrollLeft = halfScroll;
                }
              }}
            >
              {loopCards.map((testimonial, i) => (
                <RevealCard key={i} index={i}>
                  <TestimonialCard testimonial={testimonial} />
                </RevealCard>
              ))}
            </div>
          </div>
        </Container>
      </RevealSection>
    </section>
  );
}

// -------------------------------------------------------------
// TEXT-BASED TESTIMONIAL CARD
// -------------------------------------------------------------
function TestimonialCard({ testimonial }) {
  return (
    <motion.div
      transition={{ type: "spring", stiffness: 180, damping: 14 }}
      className="min-w-[280px] sm:min-w-[320px] md:min-w-[360px] lg:min-w-[400px] h-[340px] bg-dark rounded-[32px] p-6 sm:p-8 flex flex-col justify-between flex-shrink-0 cursor-pointer border border-white/5"
    >
      {/* Quote Content */}
      <div className="pt-2 flex-1">
        <svg
          className="w-10 h-10 mb-5 opacity-30 text-brand"
          fill="white"
          viewBox="0 0 24 24"
        >
          <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
        </svg>
        <Typography variant="h6" color="text-inverse" className="leading-relaxed">
          {testimonial.quote}
        </Typography>
      </div>

      {/* Author Info */}
      <div className="flex items-center gap-4 mt-6 pt-5 border-t border-white/10">
        <Image
          src="/images/testinomials/img.png"
          alt={testimonial.name}
          width={44}
          height={44}
          className="flex-shrink-0 w-11 h-11 rounded-full object-cover border-2 border-white/10"
        />
        <div>
          <Typography variant="h6" weight="semibold" color="text-inverse" className="mb-0.5">
            {testimonial.name}
          </Typography>
          <Typography variant="small" color="text-inverse" weight="normal" className="opacity-60">
            {testimonial.role}
          </Typography>
        </div>
      </div>
    </motion.div>
  );
}
