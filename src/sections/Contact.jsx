import { Mail, MapPin, Phone } from "lucide-react";
import ContactForm from "../components/ContactForm.jsx";
import SectionHeading from "../components/SectionHeading.jsx";
import SectionReveal from "../components/SectionReveal.jsx";
import SocialLinks from "../components/SocialLinks.jsx";

const contactDetails = [
  {
    label: "Location",
    value: "Attock, Punjab, Pakistan",
    href: null,
    Icon: MapPin,
  },
  {
    label: "Email",
    value: "abdulaffan720@gmail.com",
    href: "mailto:abdulaffan720@gmail.com",
    Icon: Mail,
  },
  {
    label: "Phone",
    value: "+92 318 261 2323",
    href: "tel:+923182612323",
    Icon: Phone,
  },
];

export default function Contact() {
  return (
    <section id="contact" className="bg-soft py-20 sm:py-24">
      <div className="section-shell">
        <SectionHeading
          title="Contact"
          description="Let's discuss AI systems, intelligent automation, full-stack development, or potential collaboration opportunities."
        />
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <SectionReveal className="dark-panel rounded-2xl p-7 text-white sm:p-8">
            <h3 className="text-2xl font-bold">Contact Details</h3>
            <div className="mt-6 space-y-4">
              {contactDetails.map(({ label, value, href, Icon }) => {
                const content = (
                  <span className="flex min-w-0 items-center gap-4">
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-cyan text-white">
                      <Icon aria-hidden="true" size={20} />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-sm font-semibold text-cyan">{label}</span>
                      <span className="block break-words text-base font-bold text-white">{value}</span>
                    </span>
                  </span>
                );

                return href ? (
                  <a key={label} href={href} className="block rounded-2xl border border-panel-border bg-panel-raised p-4 transition hover:border-cyan">
                    {content}
                  </a>
                ) : (
                  <div key={label} className="rounded-2xl border border-panel-border bg-panel-raised p-4">
                    {content}
                  </div>
                );
              })}
            </div>
            <div className="mt-8">
              <p className="mb-4 text-sm font-semibold uppercase tracking-[0.18em] text-cyan">Follow Me</p>
              <SocialLinks inverted />
            </div>
          </SectionReveal>
          <SectionReveal>
            <ContactForm />
          </SectionReveal>
        </div>
      </div>
    </section>
  );
}
