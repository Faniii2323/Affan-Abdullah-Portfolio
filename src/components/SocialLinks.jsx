import { socials } from "../data/socials.js";

export default function SocialLinks({ compact = false, inverted = false }) {
  return (
    <div className="flex flex-wrap items-center gap-3" aria-label="Social links">
      {socials.map(({ label, href, Icon }) => (
        <a
          key={label}
          href={href}
          target="_blank"
          rel="noreferrer noopener"
          className={`inline-flex items-center justify-center gap-2 rounded-full border transition hover:-translate-y-0.5 ${
            compact ? "h-10 w-10" : "h-11 px-4"
          } ${
            inverted
              ? "border-panel-border bg-panel text-slate-100 hover:border-cyan hover:text-cyan"
              : "border-panel-border bg-panel text-slate-200 shadow-sm hover:border-cyan hover:text-cyan"
          }`}
          aria-label={label}
        >
          <Icon aria-hidden="true" size={compact ? 18 : 17} />
          {!compact ? <span className="text-sm font-semibold">{label}</span> : null}
        </a>
      ))}
    </div>
  );
}
