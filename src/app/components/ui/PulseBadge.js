import Typography from "@ui/Typography";

export default function PulseBadge({ normalContent, boldContent, className }) {
    return (
        <div className={`inline-flex items-center gap-2 bg-white border border-soft px-3 sm:px-4 py-1.5 sm:py-2 rounded-full shadow-sm mb-6 sm:mb-8 ${className}`}>
            <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-brand rounded-full animate-pulse" />
            <Typography variant="small" className="whitespace-nowrap">
                {normalContent}{" "}
                <span className="font-semibold text-primary">
                    {boldContent}
                </span>
            </Typography>
        </div>
    );
}
