import { Loader2, Send } from "lucide-react";
import { useState } from "react";

const initialForm = {
  name: "",
  email: "",
  message: "",
};

function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export default function ContactForm() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [isPreparing, setIsPreparing] = useState(false);

  const validate = () => {
    const nextErrors = {};

    if (!form.name.trim()) nextErrors.name = "Please enter your name.";
    if (!form.email.trim()) {
      nextErrors.email = "Please enter your email address.";
    } else if (!validateEmail(form.email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (!form.message.trim()) nextErrors.message = "Please enter a message.";

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
    if (errors[name]) {
      setErrors((current) => ({ ...current, [name]: "" }));
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!validate()) return;

    setIsPreparing(true);
    const subject = encodeURIComponent(`Portfolio inquiry from ${form.name.trim()}`);
    const body = encodeURIComponent(
      `Name: ${form.name.trim()}\nEmail: ${form.email.trim()}\n\nMessage:\n${form.message.trim()}`,
    );
    const mailto = `mailto:abdulaffan720@gmail.com?subject=${subject}&body=${body}`;

    window.setTimeout(() => {
      window.location.href = mailto;
      setIsPreparing(false);
    }, 350);
  };

  return (
    <form className="glass-panel rounded-2xl p-5 sm:p-7" noValidate onSubmit={handleSubmit}>
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="text-sm font-semibold text-gray-300">
            Your Name
          </label>
          <input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            required
            value={form.name}
            onChange={handleChange}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "name-error" : undefined}
            placeholder="Enter your name"
            className="mt-2 w-full rounded-lg border border-panel-border bg-panel-raised px-4 py-3 text-sm text-white shadow-sm transition placeholder:text-gray-500 focus:border-cyan"
          />
          {errors.name ? (
            <p id="name-error" className="mt-2 text-sm font-semibold text-pink-500">
              {errors.name}
            </p>
          ) : null}
        </div>
        <div>
          <label htmlFor="email" className="text-sm font-semibold text-gray-300">
            Email Address
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
            value={form.email}
            onChange={handleChange}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "email-error" : undefined}
            placeholder="you@example.com"
            className="mt-2 w-full rounded-lg border border-panel-border bg-panel-raised px-4 py-3 text-sm text-white shadow-sm transition placeholder:text-gray-500 focus:border-cyan"
          />
          {errors.email ? (
            <p id="email-error" className="mt-2 text-sm font-semibold text-pink-500">
              {errors.email}
            </p>
          ) : null}
        </div>
      </div>
      <div className="mt-5">
        <label htmlFor="message" className="text-sm font-semibold text-gray-300">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={6}
          value={form.message}
          onChange={handleChange}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "message-error" : undefined}
          placeholder="Tell me about your AI project, automation idea, or collaboration opportunity."
          className="mt-2 w-full resize-y rounded-lg border border-panel-border bg-panel-raised px-4 py-3 text-sm leading-7 text-white shadow-sm transition placeholder:text-gray-500 focus:border-cyan"
        />
        {errors.message ? (
          <p id="message-error" className="mt-2 text-sm font-semibold text-pink-500">
            {errors.message}
          </p>
        ) : null}
      </div>
      <button
        type="submit"
        disabled={isPreparing}
        className="mt-6 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-lg bg-cyan px-6 py-3 text-sm font-semibold text-white shadow-glow transition hover:-translate-y-0.5 hover:bg-cyan/85 disabled:cursor-wait disabled:opacity-75 sm:w-auto"
      >
        {isPreparing ? <Loader2 aria-hidden="true" className="animate-spin" size={18} /> : <Send aria-hidden="true" size={18} />}
        {isPreparing ? "Preparing Email" : "Send Message"}
      </button>
    </form>
  );
}
