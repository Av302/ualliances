import clsx from "clsx";

const VARIANT_STYLES = {
    h1: "text-4xl sm:text-5xl md:text-6xl lg:text-7xl",
    h2: "text-3xl sm:text-3xl md:text-4xl lg:text-5xl",
    h3: "text-xl sm:text-2xl md:text-3xl lg:text-3xl",
    h4: "text-lg sm:text-lg md:text-xl lg:text-xl",
    h5: "text-base sm:text-base md:text-lg lg:text-lg",
    h6: "text-sm sm:text-sm md:text-base lg:text-base",
    small: "text-sm sm:text-sm md:text-sm lg:text-sm",
};

const DEFAULT_ELEMENT = {
    h1: "h1",
    h2: "h2",
    h3: "h3",
    h4: "h4",
    h5: "h5",
    h6: "h6",
    small: "p",
};

const WEIGHT_STYLES = {
    normal: "font-normal",
    medium: "font-medium",
    semibold: "font-semibold",
    bold: "font-bold",
};

export default function Typography({
    variant = "h6",
    weight = "normal",
    color = "text-primary",
    as,
    className,
    children,
    ...props
}) {
    const Component = as || DEFAULT_ELEMENT[variant] || "p";

    return (
        <Component
            className={clsx(
                VARIANT_STYLES[variant],
                WEIGHT_STYLES[weight],
                color,
                className
            )}
            {...props}
        >
            {children}
        </Component>
    );
}
