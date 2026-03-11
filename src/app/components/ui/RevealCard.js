"use client";
import { motion } from "framer-motion";

const cardVariants = {
  hidden: {
    opacity: 0,
    x: 20,
    scale: 0.95,
  },
  visible: (i) => ({
    opacity: 1,
    x: 0,
    scale: 1,
    transition: {
      delay: i * 0.15, // Reduced slightly for snappier load
      duration: 0.7,
      ease: [0.215, 0.61, 0.355, 1],
    },
  }),
};

export default function RevealCard({ children, index = 0, className = "" }) {
  return (
    <motion.div
      custom={index}
      initial="hidden"
      animate="visible" // Use 'animate' instead of 'whileInView'
      variants={cardVariants}
      className={className}
    >
      {children}
    </motion.div>
  );
}
