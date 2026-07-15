import ExperienceItem from "../components/ExperienceItem.jsx";
import SectionHeading from "../components/SectionHeading.jsx";
import { experience } from "../data/experience.js";

export default function Experience() {
  return (
    <section id="experience" className="relative overflow-hidden bg-ink py-20 text-white sm:py-24">
      <div className="absolute inset-0 ai-grid opacity-10" />
      <div className="absolute left-0 top-10 h-80 w-80 rounded-full bg-cyan/[0.10] blur-3xl" />
      <div className="absolute bottom-0 right-0 h-80 w-80 rounded-full bg-mint/[0.08] blur-3xl" />
      <div className="section-shell relative">
        <SectionHeading
          title="Experience"
          description="Professional experience in machine learning, agentic AI, data analysis, and business intelligence."
          inverted
        />
        <div className="relative space-y-6 md:space-y-8">
          <div className="absolute bottom-8 left-[197px] top-8 hidden w-px bg-cyan/70 md:block" />
          {experience.map((item, index) => (
            <ExperienceItem key={item.number} item={item} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
