import clsx from "clsx";

const spacingMap = {
  sm: "py-16 md:py-20",
  md: "py-20 md:py-24",
  lg: "py-24 md:py-32",
};

export default function Section({
  children,
  bg = "bg-surface",
  size = "md",
  overlap = false,
  className = "",
}) {
  return (
    <section
      className={clsx(
        bg,
        overlap && "-mt-16 pt-24 relative z-10",
        className
      )}
    >
      <div
        className={clsx(
          "mx-auto w-full max-w-[1280px] px-6 md:px-10 lg:px-16",
          !overlap && spacingMap[size]
        )}
      >
        {children}
      </div>
    </section>
  );
}
