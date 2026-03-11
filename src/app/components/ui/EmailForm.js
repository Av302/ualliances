"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Typography from "@ui/Typography";

const EMAIL_REGEX = /^[a-zA-Z0-9._%+\-]+@[a-zA-Z0-9.\-]+\.[a-zA-Z]{2,}$/;
const FORM_API_URL = process.env.NEXT_PUBLIC_FORM_API_URL;

/**
 * Shared hook for email form submission with validation.
 */
export function useEmailForm() {
    const [email, setEmail] = useState("");
    const [loading, setLoading] = useState(false);
    const [formStatus, setFormStatus] = useState("idle"); // "idle" | "success" | "error" | "validationError"
    const [formMessage, setFormMessage] = useState("");
    const clearFormFeedback = () => {
        setFormStatus("idle");
        setFormMessage("");
    };

    const handleEmailChange = (e) => {
        setEmail(e.target.value);
        if (formStatus === "validationError") {
            clearFormFeedback();
        }
    };

    const handleSubmit = async () => {
        clearFormFeedback();

        const trimmedEmail = email.trim();
        if (!trimmedEmail) {
            setFormStatus("validationError");
            setFormMessage("Please enter your email address.");
            return;
        }
        if (!EMAIL_REGEX.test(trimmedEmail)) {
            setFormStatus("validationError");
            setFormMessage("Please enter a valid email address.");
            return;
        }
        console.log("Submitting email:", trimmedEmail);
        console.log("API URL:", FORM_API_URL);

        setLoading(true);
        try {
            const response = await fetch(FORM_API_URL, {
                method: "POST",
                body: JSON.stringify({
                    sheet: "AllForm",
                    email: trimmedEmail,
                    page: typeof window !== "undefined"
                        ? window.location.pathname
                        : "/",
                }),
            });

            console.log("Response status:", response.status);

            const data = await response.json();

            console.log("Response data:", data);

            if (!data.success) {
                throw new Error(data.error || "API returned failure");
            }

            setFormStatus("success");
            setFormMessage("Your response has been sent successfully!");
            setEmail("");
            setTimeout(() => clearFormFeedback(), 5000);
        } catch (error) {
            console.error("Form submission error:", error);
            setFormStatus("error");
            setFormMessage("Something went wrong. Please try again.");
            setTimeout(() => clearFormFeedback(), 5000);
        } finally {
            setLoading(false);
        }
    };

    const inputClasses = `w-full px-6 py-3 rounded-full border-2 outline-none text-base bg-white transition-colors ${formStatus === "validationError"
        ? "border-red-400 focus:border-red-500"
        : "border-primary-dark focus:border-primary"
        }`;

    return {
        email,
        loading,
        formStatus,
        formMessage,
        handleEmailChange,
        handleSubmit,
        inputClasses,
    };
}

/**
 * Animated inline form message (green for success, red for errors).
 */
export function FormMessage({ status, message }) {
    if (status === "idle" || !message) return null;

    const isSuccess = status === "success";
    const colorClasses = isSuccess
        ? "bg-green-50 text-green-700 border-green-200"
        : "bg-red-50 text-red-700 border-red-200";

    return (
        <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
            className={`mt-2 px-4 py-2 rounded-full border text-sm font-medium ${colorClasses}`}
        >
            {message}
        </motion.div>
    );
}

/**
 * Desktop email input with inline submit button.
 */
export function DesktopEmailInput({
    email, handleEmailChange, handleSubmit, loading, inputClasses, formStatus,
    submitLabel = "Start Free Trial",
}) {
    return (
        <div className="relative flex-1 max-w-md">
            <input
                type="email"
                placeholder="Enter Work Email"
                value={email}
                onChange={handleEmailChange}
                onKeyDown={(e) => e.key === "Enter" && !loading && handleSubmit()}
                className={inputClasses}
                disabled={loading}
                aria-label="Work email address"
                aria-invalid={formStatus === "validationError"}
            />
            <button
                onClick={handleSubmit}
                disabled={loading}
                className="absolute right-2 top-1/2 -translate-y-1/2 btn-brand-hover cursor-pointer text-primary font-semibold px-5 py-2 rounded-full disabled:opacity-60 disabled:cursor-not-allowed transition-opacity"
            >
                <Typography variant="h6" weight="semibold">
                    {loading ? "Submitting..." : submitLabel}
                </Typography>
            </button>
        </div>
    );
}

/**
 * Mobile email input with full-width submit button.
 */
export function MobileEmailInput({
    email, handleEmailChange, handleSubmit, loading, inputClasses, formStatus, formMessage,
    submitLabel = "Start Free Trial",
}) {
    return (
        <>
            <input
                type="email"
                placeholder="Enter Work Email"
                value={email}
                onChange={handleEmailChange}
                onKeyDown={(e) => e.key === "Enter" && !loading && handleSubmit()}
                className={inputClasses}
                disabled={loading}
                aria-label="Work email address"
                aria-invalid={formStatus === "validationError"}
            />
            <AnimatePresence>
                <FormMessage status={formStatus} message={formMessage} />
            </AnimatePresence>
            <button
                onClick={handleSubmit}
                disabled={loading}
                className="w-full btn-brand-hover py-3 rounded-full disabled:opacity-60 disabled:cursor-not-allowed transition-opacity"
            >
                <Typography variant="h5" weight="semibold">
                    {loading ? "Submitting..." : submitLabel}
                </Typography>
            </button>
        </>
    );
}
