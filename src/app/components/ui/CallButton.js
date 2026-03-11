"use client";
import { ArrowUpRight } from "lucide-react";

export default function CallButton({
  text = "(888) 232-6003",
  href = "tel:8882326003",
  className = "",
  iconBg = "bg-dark",
  iconColor = "text-inverse",
}) {
  return (
    <a
      href={href}
      className={`inline-flex items-center gap-3 bg-brand px-5 py-2 rounded-full border-2 border-primary-dark shadow-sm hover:scale-[1.03] transition ${className}`}
    >
      <span className={`flex items-center justify-center h-9 w-9 rounded-full ${iconBg}`}>
        <ArrowUpRight className={iconColor} size={20} strokeWidth={2.5} />
      </span>
      <span className="text-primary font-semibold">{text}</span>
    </a>
  );
}
