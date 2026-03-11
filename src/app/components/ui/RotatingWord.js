"use client";
import { useEffect, useState } from "react";

const WORDS = ["Policy Servicing", "Renewals", "Agency Workflows", "Client Relationship"];

export default function RotatingWord() {
    const [wordIndex, setWordIndex] = useState(0);
    const [displayText, setDisplayText] = useState("");
    const [isDeleting, setIsDeleting] = useState(false);

    useEffect(() => {
        const currentWord = WORDS[wordIndex];
        const typingSpeed = isDeleting ? 40 : 80;
        const pauseAfterTyping = 1200;

        const timeout = setTimeout(() => {
            if (!isDeleting) {
                // Typing
                setDisplayText(currentWord.substring(0, displayText.length + 1));

                if (displayText === currentWord) {
                    setTimeout(() => setIsDeleting(true), pauseAfterTyping);
                }
            } else {
                // Deleting
                setDisplayText(currentWord.substring(0, displayText.length - 1));

                if (displayText === "") {
                    setIsDeleting(false);
                    setWordIndex((prev) => (prev + 1) % WORDS.length);
                }
            }
        }, typingSpeed);

        return () => clearTimeout(timeout);
    }, [displayText, isDeleting, wordIndex]);

    return (
        <span className="inline-block min-w-[12ch] text-brand font-semibold relative">
            {displayText}
            <span className="animate-pulse">|</span>
        </span>
    );
}
