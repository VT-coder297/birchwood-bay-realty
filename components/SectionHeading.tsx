import { AccentUnderline } from "@/components/AccentUnderline";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  align?: "left" | "center";
  light?: boolean;
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  align = "left",
  light = false,
  className = "",
}: SectionHeadingProps) {
  const alignClass = align === "center" ? "text-center items-center" : "text-left items-start";
  const eyebrowColor = light ? "text-tan" : "text-clay";
  const titleColor = light ? "text-cream" : "text-navy";

  return (
    <div className={`flex flex-col gap-3 ${alignClass} ${className}`}>
      {eyebrow ? (
        <span className={`text-xs font-semibold uppercase tracking-[0.2em] ${eyebrowColor}`}>
          {eyebrow}
        </span>
      ) : null}
      <h2
        className={`text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl ${titleColor}`}
      >
        {title}
      </h2>
      <AccentUnderline className="w-16" />
    </div>
  );
}
