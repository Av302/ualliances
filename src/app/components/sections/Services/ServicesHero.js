"use client";
import Container from "@ui/Container";
import RevealSection from "@ui/RevealSection";
import Typography from "@ui/Typography";
import PulseBadge from "@ui/PulseBadge";
import { AnimatePresence } from "framer-motion";
import dynamic from "next/dynamic";
import servicehero from "@/assets/lottie/servicehero.json";
import { useEmailForm, FormMessage, DesktopEmailInput, MobileEmailInput } from "@ui/EmailForm";

const LottiePlayer = dynamic(
    () => import("../../ui/LottiePlayer"),
    { ssr: false }
);

export default function ServicesHero() {
    const form = useEmailForm();

    return (
        <RevealSection>
            <section className="bg-surface py-8 sm:py-10 md:py-12 lg:py-16 overflow-hidden">
                <Container>
                    <div className="grid lg:grid-cols-[1.2fr_0.8fr] xl:grid-cols-[1.3fr_0.7fr] gap-6 lg:gap-2 items-center">

                        {/* LEFT CONTENT */}
                        <div className="max-w-[720px] mx-auto lg:mx-0 text-left order-1">
                            <PulseBadge normalContent="Trusted by Insurance Agencies" boldContent="in United States" />

                            <Typography variant="h2" weight="bold" className="mb-6 lg:mb-10 leading-[1.1]">
                                Transform Your Operations <br />
                                With Dedicated Remote <br />
                                <span className="text-brand">Experts</span>
                            </Typography>

                            <Typography variant="h5" className="leading-relaxed lg:mb-10 max-w-xl">
                                United Alliances provides specialized insurance virtual assistant services designed to streamline quoting, policy processing, renewals, endorsements, and compliance tasks. We help agencies reduce operational bottlenecks, increase efficiency, and scale sustainably without expanding internal payroll.
                            </Typography>

                            <div className="hidden lg:flex flex-col gap-4">
                                <div className="flex flex-row gap-4">
                                    <DesktopEmailInput {...form} />
                                    <button className="px-8 py-3 cursor-pointer btn-primary text-inverse font-semibold rounded-full">
                                        <Typography variant="h6" color='text-inverse' weight="bold">Book a Demo</Typography>
                                    </button>
                                </div>
                                <AnimatePresence>
                                    <FormMessage status={form.formStatus} message={form.formMessage} />
                                </AnimatePresence>
                            </div>
                        </div>

                        {/* RIGHT IMAGE */}
                        <div className="flex items-center justify-center order-2 lg:-ml-16 xl:-ml-24">
                            <LottiePlayer
                                animationData={servicehero}
                                className="w-full max-w-[110%] sm:max-w-[100%] lg:max-w-[120%] lg:w-[135%] xl:w-[150%] h-auto scale-110 lg:scale-145 origin-center"
                            />
                        </div>

                        {/* MOBILE BUTTONS */}
                        <div className="lg:hidden max-w-[520px] mx-auto order-3 w-full px-4">
                            <div className="flex flex-col gap-4">
                                <MobileEmailInput {...form} />
                                <button className="w-full btn-primary py-3 rounded-full">
                                    <Typography variant="h6" color="text-inverse" weight="bold">Book a Demo</Typography>
                                </button>
                            </div>
                        </div>

                    </div>
                </Container>
            </section>
        </RevealSection>
    );
}