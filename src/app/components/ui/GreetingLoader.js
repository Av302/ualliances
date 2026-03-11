"use client";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const greetings = [
    "Hello",
    "नमस्ते",
    "Bonjour",
    "سلام",
    "Hola",
    "你好",
    "Ciao",
    "Hallo",
    "Olá",
];

export default function GreetingLoader({ onFinish = () => { } }) {
    const [index, setIndex] = useState(0);
    const [minTimeDone, setMinTimeDone] = useState(false);
    const [pageLoaded, setPageLoaded] = useState(false);

    // Rotate greetings
    useEffect(() => {
        const interval = setInterval(() => {
            setIndex((prev) => (prev + 1) % greetings.length);
        }, 800);
        return () => clearInterval(interval);
    }, []);

    // Minimum 5 seconds timer
    useEffect(() => {
        const timer = setTimeout(() => setMinTimeDone(true), 5000);
        return () => clearTimeout(timer);
    }, []);

    // Detect when site fully loaded
    useEffect(() => {
        if (document.readyState === "complete") {
            setPageLoaded(true);
        } else {
            window.addEventListener("load", () => setPageLoaded(true));
        }
    }, []);

    // When both conditions met → finish
    useEffect(() => {
        if (minTimeDone && pageLoaded && typeof onFinish === "function") {
            onFinish();
        }

    }, [minTimeDone, pageLoaded, onFinish]);

    return (
        <motion.div
            className="fixed inset-0 z-[9999] flex items-center justify-center bg-surface text-secondary"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.1, ease: "easeInOut" } }}
        >
            <AnimatePresence mode="wait">
                <motion.h1
                    key={index}
                    initial={{ y: 40, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -40, opacity: 0 }}
                    transition={{ duration: 0.1 }}
                    className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight"
                >
                    {greetings[index]}
                </motion.h1>
            </AnimatePresence>
        </motion.div>
    );
}
