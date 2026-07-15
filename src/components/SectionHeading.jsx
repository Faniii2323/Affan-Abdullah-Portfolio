import SectionReveal from "./SectionReveal.jsx";

export default function SectionHeading({ eyebrow, title, description, inverted = false }) {
  return (
    <SectionReveal className="mx-auto mb-10 max-w-3xl text-center sm:mb-14">
      {eyebrow ? (
        <p className={`mb-3 text-sm font-semibold uppercase tracking-[0.18em] ${inverted ? "text-cyan" : "text-cyan"}`}>
          {eyebrow}
        </p>
      ) : null}
      <h2 className={`text-3xl font-bold text-balance sm:text-4xl lg:text-5xl ${inverted ? "text-white" : "text-white"}`}>{title}</h2>
      {description ? (
        <p className={`mt-4 text-base leading-8 sm:text-lg ${inverted ? "text-gray-400" : "text-gray-400"}`}>{description}</p>
      ) : null}
    </SectionReveal>
  );
}
