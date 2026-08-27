import { Mail, MapPin, Phone, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import ContactForm from "../components/ContactForm.jsx";
import SectionHeading from "../components/SectionHeading.jsx";
import SectionReveal from "../components/SectionReveal.jsx";
import SocialLinks from "../components/SocialLinks.jsx";

const emailAddress = "abdulaffan720@gmail.com";
const phoneNumber = "+92 329 869 0851";
const whatsAppNumber = phoneNumber.replace(/\D/g, "");
const emailServiceLinks = {
  gmail: `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(emailAddress)}`,
  outlook: `https://outlook.office.com/mail/deeplink/compose?to=${encodeURIComponent(emailAddress)}`,
};

const contactDetails = [
  {
    label: "Location",
    value: "Attock, Punjab, Pakistan",
    href: null,
    Icon: MapPin,
  },
  {
    label: "Email",
    value: emailAddress,
    action: "email",
    Icon: Mail,
  },
  {
    label: "Phone",
    value: phoneNumber,
    href: `https://wa.me/${encodeURIComponent(whatsAppNumber)}`,
    Icon: Phone,
  },
];

export default function Contact() {
  const [isEmailMenuOpen, setIsEmailMenuOpen] = useState(false);
  const emailMenuRef = useRef(null);
  const emailButtonRef = useRef(null);
  const closeButtonRef = useRef(null);

  useEffect(() => {
    if (!isEmailMenuOpen) {
      return undefined;
    }

    closeButtonRef.current?.focus();

    const handlePointerDown = (event) => {
      if (!emailMenuRef.current?.contains(event.target) && !emailButtonRef.current?.contains(event.target)) {
        setIsEmailMenuOpen(false);
      }
    };

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setIsEmailMenuOpen(false);
        emailButtonRef.current?.focus();
      }
    };

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isEmailMenuOpen]);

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
              {contactDetails.map(({ label, value, href, action, Icon }) => {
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

                if (action === "email") {
                  return (
                    <div key={label} className="relative">
                      <button
                        ref={emailButtonRef}
                        type="button"
                        onClick={() => setIsEmailMenuOpen((isOpen) => !isOpen)}
                        className="block w-full rounded-2xl border border-panel-border bg-panel-raised p-4 text-left transition hover:border-cyan"
                        aria-haspopup="dialog"
                        aria-expanded={isEmailMenuOpen}
                        aria-controls="email-service-menu"
                      >
                        {content}
                      </button>
                      {isEmailMenuOpen ? (
                        <div
                          ref={emailMenuRef}
                          id="email-service-menu"
                          role="dialog"
                          aria-modal="false"
                          aria-labelledby="email-service-title"
                          className="absolute left-0 right-0 top-full z-20 mt-3 rounded-2xl border border-panel-border bg-panel p-4 text-white shadow-2xl shadow-black/30 sm:right-auto sm:w-80"
                        >
                          <div className="flex items-start justify-between gap-4">
                            <div>
                              <p id="email-service-title" className="text-sm font-bold text-white">
                                Choose Email Service
                              </p>
                              <p className="mt-1 text-xs font-semibold text-gray-400">{emailAddress}</p>
                            </div>
                            <button
                              ref={closeButtonRef}
                              type="button"
                              onClick={() => {
                                setIsEmailMenuOpen(false);
                                emailButtonRef.current?.focus();
                              }}
                              className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-panel-border text-gray-300 transition hover:border-cyan hover:text-cyan"
                              aria-label="Close email service menu"
                            >
                              <X aria-hidden="true" size={16} />
                            </button>
                          </div>
                          <div className="mt-4 grid gap-3 sm:grid-cols-2">
                            <a
                              href={emailServiceLinks.gmail}
                              target="_blank"
                              rel="noreferrer noopener"
                              onClick={() => setIsEmailMenuOpen(false)}
                              className="inline-flex min-h-11 items-center justify-center rounded-lg bg-cyan px-4 py-2 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:bg-cyan/85"
                            >
                              Gmail
                            </a>
                            <a
                              href={emailServiceLinks.outlook}
                              target="_blank"
                              rel="noreferrer noopener"
                              onClick={() => setIsEmailMenuOpen(false)}
                              className="inline-flex min-h-11 items-center justify-center rounded-lg border border-panel-border bg-panel-raised px-4 py-2 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:border-cyan"
                            >
                              Outlook
                            </a>
                          </div>
                        </div>
                      ) : null}
                    </div>
                  );
                }

                return href ? (
                  <a
                    key={label}
                    href={href}
                    target={label === "Phone" ? "_blank" : undefined}
                    rel={label === "Phone" ? "noreferrer noopener" : undefined}
                    className="block rounded-2xl border border-panel-border bg-panel-raised p-4 transition hover:border-cyan"
                  >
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
