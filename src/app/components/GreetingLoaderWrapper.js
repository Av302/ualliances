"use client";
import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import GreetingLoader from "@ui/GreetingLoader";

export default function GreetingLoaderWrapper({ children }) {
    const [loading, setLoading] = useState(true);

    return (
        <>
            <AnimatePresence mode="wait">
                {loading && <GreetingLoader onFinish={() => setLoading(false)} />}
            </AnimatePresence>

            {children}
        </>
    );
}
