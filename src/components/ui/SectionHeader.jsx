const SectionHeader = ({
  eyebrow,
  title,
  highlight,
  titleAfter,
  subtitle,
  align = "center",
  className = "",
  revealClass = "reveal-header",
}) => {
  const isCentered = align === "center";

  return (
    <div
      className={`${revealClass} ${
        isCentered ? "text-center max-w-3xl mx-auto" : "max-w-3xl"
      } mb-12 lg:mb-16 ${className}`.trim()}
    >
      {eyebrow && (
        <span className="inline-block text-xs font-bold tracking-[0.25em] uppercase text-[#cfaf82] mb-4">
          {eyebrow}
        </span>
      )}
      <h2
        className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight leading-[1.12]"
        style={{ color: "var(--text-primary)" }}
      >
        {title}
        {highlight && (
          <>
            {" "}
            <span className="text-gold-gradient">{highlight}</span>
          </>
        )}
        {titleAfter && <> {titleAfter}</>}
      </h2>
      {subtitle && (
        <p
          className={`mt-4 text-base sm:text-lg leading-relaxed ${
            isCentered ? "max-w-2xl mx-auto" : "max-w-2xl"
          }`}
          style={{ color: "var(--text-secondary)" }}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
};

export default SectionHeader;
