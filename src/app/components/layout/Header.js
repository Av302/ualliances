"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { Phone, ArrowRight, Menu, X, ChevronDown } from "lucide-react";
import Container from "@ui/Container";
import Typography from "@ui/Typography";

export default function Header({ country = "usa", locale = "en" }) {
  const [isSticky, setIsSticky] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [hoveredItem, setHoveredItem] = useState(null);

  const basePath = `/${country}/${locale}`;

  const heightToHeader = 170; // desktop default


  const navItems = [
    { name: "Home", href: `${basePath}` },
    { name: "Services", href: `${basePath}/services` },
    { name: "About us", href: `${basePath}/about` },
    { name: "Contact us", href: `${basePath}/contact` },
    { name: "Calculator", href: `${basePath}/calculator` },
  ];

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      setIsSticky(currentScrollY > 50);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });

    // Check initial scroll position
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Disable body scroll when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isMobileMenuOpen]);

  // Staggered animation for menu items on initial load
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: -10 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.4,
        ease: [0.25, 0.1, 0.25, 1]
      }
    }
  };

  return (
    <>
      <motion.header
        className="fixed top-0 left-0 right-0 z-50"
        animate={{
          backgroundColor: isSticky
            ? "rgba(255, 246, 238, 0.95)"
            : "rgba(255, 246, 238, 1)",
          boxShadow: isSticky
            ? "0 4px 16px rgba(15, 42, 68, 0.1)"
            : "0 0 0 rgba(15, 42, 68, 0)"
        }}
        transition={{
          backgroundColor: { duration: 0.4, ease: "easeInOut" },
          boxShadow: { duration: isSticky ? 0.4 : 0, ease: "easeInOut" }
        }}
      >
        {/* Backdrop Blur Effect (Only when sticky) */}
        <AnimatePresence>
          {isSticky && (
            <motion.div
              className="absolute inset-0 -z-10 backdrop-blur-md"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            />
          )}
        </AnimatePresence>

        <Container>
          <motion.div
            className="relative"
            animate={{
              paddingTop: isSticky ? "1rem" : "1.5rem",
              paddingBottom: isSticky ? "1rem" : "1.5rem"
            }}
            transition={{ duration: 0.2, ease: "easeInOut" }}
          >
            {/* STATE 1: Normal Header - Two-Tier Layout (Desktop Only) */}
            {!isSticky && (
              <div className="hidden lg:block">
                {/* Top Tier: Logo + CTA */}
                <motion.div
                  className="flex items-center justify-between mb-4 sm:mb-6"
                >
                  {/* Logo - Far Left - Responsive Sizes */}
                  <Link href={`${basePath}`} passHref>
                    <motion.div
                      className="flex-shrink-0 cursor-pointer"
                    >
                      <Image
                        src="/images/logos/logo.png"
                        alt="United Alliances"
                        width={140}
                        height={38}
                        priority
                        className="w-[120px] sm:w-[140px] md:w-[160px] lg:w-[180px] h-auto"
                      />
                    </motion.div>
                  </Link>

                  {/* CTA - Far Right */}
                  <AnimatePresence>
                    <motion.div
                      className="flex items-center gap-2 sm:gap-3 md:gap-4"
                      initial={{ opacity: 0, x: 30 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 30 }}
                      transition={{ duration: 0.4, ease: "easeOut" }}
                    >
                      <Link href={`${basePath}/contact`}>
                        <Typography variant="h4" weight="semibold" className="hidden md:block uppercase tracking-wide hover:text-primary transition-colors cursor-pointer">
                          Let&apos;s Connect?
                        </Typography>
                      </Link>

                      {/* Phone Button - Desktop Only */}
                      <a
                        href="tel:8882326003"
                        className="group btn-brand-hover flex items-center gap-2 pl-1.5 pr-3 py-1.5 text-primary font-semibold border border-primary-dark rounded-full whitespace-nowrap text-xs xl:text-sm"
                      >
                        <div className="bg-icon-circle w-8 h-8 flex items-center justify-center text-white bg-dark rounded-full">
                          <Phone className="w-3 h-3 z-10" />

                        </div>
                        <Typography variant="small" weight="bold">
                          (888) 232-6003
                        </Typography>
                      </a>

                      {/* Hamburger Button - Mobile & Tablet */}
                      <button
                        className="lg:hidden p-2 sm:p-2.5 text-primary hover:text-primary transition-colors touch-manipulation"
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                        aria-label="Toggle menu"
                      >
                        {!isMobileMenuOpen && (
                          <Menu className="w-6 h-6 sm:w-7 sm:h-7" />
                        )}
                      </button>
                    </motion.div>
                  </AnimatePresence>
                </motion.div>

                {/* Bottom Tier: Navigation Menu - Desktop Only */}
                <motion.nav
                  className="hidden min-w-0 lg:flex border-t border-soft pt-4 justify-end"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.2 }}
                >
                  <motion.ul
                    className="flex flex-wrap items-center gap-4 xl:gap-6"
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                  >
                    {navItems.map((item) => (
                      <motion.li key={item.name} variants={itemVariants}>
                        <Link
                          href={item.href}
                          className="hover:text-primary transition-all duration-200 hover:scale-105 inline-flex items-center gap-1 relative group justify-left whitespace-nowrap"
                          onMouseEnter={() => setHoveredItem(item.name)}
                          onMouseLeave={() => setHoveredItem(null)}
                        >
                          <Typography
                            as="span"
                            weight="medium"
                            color="text-primary/80"
                            className="text-[13px] xl:text-[14px]"
                          >
                            {item.name}
                          </Typography>

                          <motion.div
                            animate={{
                              rotate: hoveredItem === item.name ? 180 : 0
                            }}
                            transition={{ duration: 0.3, ease: "easeInOut" }}
                          >
                            <ChevronDown className="w-3.5 h-3.5 text-primary/80 group-hover:text-primary transition-colors duration-200" />
                          </motion.div>

                          <span className="absolute -bottom-1 left-0 w-0 h-0.5 btn-brand-hover transition-all duration-300 group-hover:w-full" />
                        </Link>
                      </motion.li>

                    ))}
                  </motion.ul>
                </motion.nav>
              </div>
            )}


            {/* STATE 2: Sticky Header - Single-Row Layout (Always on Mobile, Scroll-based on Desktop) */}
            <div className="lg:hidden">
              {/* Mobile: Always show sticky layout */}
              <motion.div
                className="flex items-center justify-between gap-3 sm:gap-4"
              >
                {/* Logo - Responsive Sizes */}
                <Link href={`${basePath}`} passHref>
                  <motion.div
                    className="flex-shrink-0 cursor-pointer"
                  >
                    <Image
                      src="/images/logos/logo.png"
                      alt="United Alliances"
                      width={140}
                      height={38}
                      priority
                      className="w-[100px] sm:w-[120px] md:w-[140px] lg:w-[160px] xl:w-[180px] h-auto"
                    />
                  </motion.div>
                </Link>

                {/* Desktop Navigation Menu + CTA Button */}
                <div className="hidden lg:flex items-center">
                  {/* Navigation Menu - Desktop */}
                  <motion.nav
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, ease: "easeOut" }}
                    className="min-w-0"
                  >
                    <ul className="flex flex-wrap items-center gap-3 xl:gap-5">
                      {navItems.map((item, index) => (
                        <motion.li
                          key={item.name}
                          initial={{ opacity: 0, y: -10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{
                            duration: 0.3,
                            delay: index * 0.05,
                            ease: "easeOut"
                          }}
                        >
                          <Link
                            href={item.href}
                            className="text-primary/80 hover:text-primary transition-all duration-200 hover:scale-105 inline-flex items-center gap-1.5 relative group"
                            onMouseEnter={() => setHoveredItem(item.name)}
                            onMouseLeave={() => setHoveredItem(null)}
                          >
                            <Typography
                              as="span"
                              weight="medium"
                              className="text-[13px] xl:text-[14px]"
                            >
                              {item.name}
                            </Typography>

                            <motion.div
                              animate={{
                                rotate: hoveredItem === item.name ? 180 : 0
                              }}
                              transition={{ duration: 0.3, ease: "easeInOut" }}
                            >
                              <ChevronDown className="w-3.5 h-3.5 xl:w-4 xl:h-4 transition-colors duration-200 group-hover:text-primary" />
                            </motion.div>

                            <span className="absolute -bottom-1 left-0 w-0 h-0.5 btn-brand-hover transition-all duration-300 group-hover:w-full" />
                          </Link>
                        </motion.li>

                      ))}
                    </ul>
                  </motion.nav>

                  {/* Phone Button - Desktop */}
                  <a
                    href="tel:8882326003"
                    className="flex items-center gap-2 pl-1.5 pr-3 py-1.5 btn-brand-hover text-primary font-semibold rounded-full whitespace-nowrap text-xs xl:text-sm"
                  >
                    <Phone className="w-4 h-4" />
                    <Typography variant="small" weight="bold">
                      (888) 232-6003
                    </Typography>
                    {/* <ArrowRight className="w-4 h-4" /> */}
                  </a>
                </div>

                {/* Mobile Hamburger Menu Button */}
                <motion.button
                  className="lg:hidden p-2 sm:p-2.5 text-primary hover:text-primary transition-colors touch-manipulation"
                  onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.4 }}
                  aria-label="Toggle menu"
                >
                  <motion.div
                    animate={{ rotate: isMobileMenuOpen ? 90 : 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    {!isMobileMenuOpen && (
                      <Menu className="w-6 h-6 sm:w-7 sm:h-7" />
                    )}
                  </motion.div>
                </motion.button>
              </motion.div>
            </div>

            {/* Desktop: Show sticky layout only when scrolled */}
            {isSticky && (
              <div className="hidden lg:block">
                <motion.div
                  className="flex items-center justify-between gap-2 sm:gap-4"
                >
                  {/* Logo - Responsive Sizes */}
                  <Link href={`${basePath}`} passHref>
                    <motion.div
                      className="flex-shrink-0 cursor-pointer"
                    >
                      <Image
                        src="/images/logos/logo.png"
                        alt="United Alliances"
                        width={140}
                        height={38}
                        priority
                        className="w-[100px] sm:w-[120px] md:w-[140px] lg:w-[160px] xl:w-[180px] h-auto"
                      />
                    </motion.div>
                  </Link>

                  {/* Desktop Navigation Menu + CTA Button */}
                  <div className="flex items-center gap-4 xl:gap-6 min-w-0">
                    {/* Navigation Menu - Desktop */}
                    <motion.nav
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4, ease: "easeOut" }}
                      className="min-w-0"
                    >
                      <ul className="flex items-center gap-3 xl:gap-5 flex-wrap lg:flex-nowrap">
                        {navItems.map((item, index) => (
                          <motion.li
                            key={item.name}
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{
                              duration: 0.3,
                              delay: index * 0.05,
                              ease: "easeOut"
                            }}
                          >
                            <Link
                              href={item.href}
                              className="text-primary/80 hover:text-primary transition-all duration-200 hover:scale-105 inline-flex items-center relative group"
                              onMouseEnter={() => setHoveredItem(item.name)}
                              onMouseLeave={() => setHoveredItem(null)}
                            >
                              <Typography
                                as="span"
                                weight="medium"
                                className="text-[13px] xl:text-[14px]"
                              >
                                {item.name}
                              </Typography>

                              <motion.div
                                animate={{
                                  rotate: hoveredItem === item.name ? 180 : 0
                                }}
                                transition={{ duration: 0.3, ease: "easeInOut" }}
                              >
                                <ChevronDown className="w-3.5 h-3.5 xl:w-4 xl:h-4 transition-colors duration-200 group-hover:text-primary" />
                              </motion.div>

                              <span className="absolute -bottom-1 left-0 w-0 h-0.5 btn-brand-hover transition-all duration-300 group-hover:w-full" />
                            </Link>
                          </motion.li>

                        ))}
                      </ul>
                    </motion.nav>

                    {/* Phone Button - Desktop */}
                    <a
                      href="tel:8882326003"
                      className="group btn-brand-hover flex items-center gap-2 pl-1.5 pr-3 py-1.5 font-semibold border border-primary-dark rounded-full whitespace-nowrap text-xs xl:text-sm"
                    >
                      <div className="bg-icon-circle w-8 h-8 flex items-center justify-center text-white bg-dark rounded-full">
                        <Phone className="w-3 h-3 z-10" />

                      </div>
                      <Typography variant="small" weight="bold">
                        (888) 232-6003
                      </Typography>
                    </a>
                  </div>
                </motion.div>
              </div>
            )}
          </motion.div>
        </Container>
      </motion.header>

      {/* Header Spacer - Dynamically adjusts based on state */}
      <div className="w-full h-[110px] sm:h-[119px] lg:h-[120px] xl:h-[160px]" aria-hidden="true" />


      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              className="fixed inset-0 bg-primary/50 backdrop-blur-sm z-40 lg:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              onClick={() => setIsMobileMenuOpen(false)}
            />

            {/* Mobile Menu Panel */}
            <motion.div
              className="fixed top-0 left-0 bottom-0 w-[280px] sm:w-[320px] bg-surface shadow-2xl z-50 lg:hidden overflow-y-auto"
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
            >
              <div className="p-5 sm:p-6">
                {/* Close Button */}
                <button
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="absolute top-4 right-4 p-2.5 text-primary hover:text-primary transition-colors touch-manipulation"
                  aria-label="Close menu"
                >
                  <X className="w-6 h-6" />
                </button>

                {/* Logo */}
                <Link href={`${basePath}`} passHref onClick={() => setIsMobileMenuOpen(false)}>
                  <div className="mb-8 mt-4 cursor-pointer inline-block">
                    <Image
                      src="/images/logos/logo.png"
                      alt="United Alliances"
                      width={130}
                      height={35}
                      className="w-[130px] sm:w-[150px] h-auto"
                    />
                  </div>
                </Link>

                {/* Navigation Links */}
                <nav className="mb-8">
                  <ul className="space-y-3 sm:space-y-4">
                    {navItems.map((item, index) => (
                      <motion.li
                        key={item.name}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{
                          duration: 0.3,
                          delay: index * 0.1
                        }}
                      >
                        <Link
                          href={item.href}
                          onClick={() => setIsMobileMenuOpen(false)}
                          className="block text-primary hover:text-primary font-medium text-base sm:text-lg py-2.5 transition-colors touch-manipulation"
                        >
                          {item.name}
                        </Link>
                      </motion.li>
                    ))}
                  </ul>
                </nav>

                {/* Phone Button */}
                <a
                  href="tel:8882326003"
                  className="group btn-brand-hover flex items-center gap-2 px-2 py-2 font-semibold border border-primary-dark rounded-full text-xs xl:text-sm"
                >
                  <div className="bg-icon-circle w-8 h-8 flex items-center justify-center text-white bg-dark rounded-full">
                    <Phone className="w-3 h-3 z-10" />
                  </div>
                  <Typography variant="small" weight="bold">
                    (888) 232-6003
                  </Typography>
                </a>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}