import { useMemo, useState } from "react";

const accentClasses = {
  cyan: {
    shell: "from-cyan/30 via-panel-raised to-ink",
    chip: "bg-cyan text-white",
    ring: "border-cyan/40",
  },
  mint: {
    shell: "from-mint/25 via-panel-raised to-ink",
    chip: "bg-mint text-white",
    ring: "border-mint/40",
  },
  amber: {
    shell: "from-amber/25 via-panel-raised to-ink",
    chip: "bg-amber text-white",
    ring: "border-amber/40",
  },
  coral: {
    shell: "from-coral/25 via-panel-raised to-ink",
    chip: "bg-coral text-white",
    ring: "border-coral/40",
  },
};

const coverExtensions = ["png", "jpg", "jpeg", "webp", "avif"];

export default function ProjectVisual({ number, name, Icon, accent = "cyan", imageBase }) {
  const classes = accentClasses[accent] ?? accentClasses.cyan;
  const imageSources = useMemo(() => (imageBase ? coverExtensions.map((extension) => `${imageBase}.${extension}`) : []), [imageBase]);
  const [imageIndex, setImageIndex] = useState(0);
  const imageSrc = imageSources[imageIndex];

  return (
    <div
      className={`relative aspect-[16/10] overflow-hidden rounded-2xl border border-panel-border bg-gradient-to-br ${classes.shell}`}
      role="img"
      aria-label={`${name} project visual`}
    >
      {imageSrc ? (
        <img
          src={imageSrc}
          alt=""
          className="absolute inset-0 z-10 h-full w-full object-cover object-center"
          onError={() => {
            setImageIndex((currentIndex) => currentIndex + 1);
          }}
        />
      ) : null}
      {!imageSrc ? <div className="ai-grid absolute inset-0 opacity-50" /> : null}
      <div className="absolute left-4 right-4 top-4 z-30 flex items-center gap-2">
        <span className="h-3 w-3 rounded-full bg-coral" />
        <span className="h-3 w-3 rounded-full bg-amber" />
        <span className="h-3 w-3 rounded-full bg-mint" />
        <span className="ml-auto rounded-full bg-ink/80 px-3 py-1 text-xs font-semibold text-white shadow-sm backdrop-blur">Project {number}</span>
      </div>
      {!imageSrc ? (
        <div className="absolute inset-x-7 bottom-7 top-16 z-30 rounded-2xl border border-panel-border bg-ink/70 p-5 shadow-2xl backdrop-blur-sm">
          <div className="flex h-full flex-col justify-between">
            <div className="flex items-center justify-between">
              <div className={`grid h-14 w-14 place-items-center rounded-2xl ${classes.chip} shadow-glow`}>
                <Icon aria-hidden="true" size={26} />
              </div>
              <div className={`h-16 w-16 rounded-full border ${classes.ring}`} />
            </div>
            <div>
              <div className="mb-3 h-2 w-24 rounded-full bg-white/[0.35]" />
              <div className="grid grid-cols-3 gap-2">
                <span className="h-8 rounded-xl bg-white/[0.12]" />
                <span className="h-8 rounded-xl bg-white/[0.18]" />
                <span className="h-8 rounded-xl bg-white/10" />
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
