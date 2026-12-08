import { useState } from "react";

export default function ProjectGallery({ screenshots }) {
  const [selectedId, setSelectedId] = useState(screenshots[0].id);
  const selected =
    screenshots.find(({ id }) => id === selectedId) ?? screenshots[0];
  const { src, alt, label, width, height } = selected;
  return (
    <section aria-label="Project screenshots" className="project-gallery">
      <h3>Application screenshots</h3>
      <div
        className="mb-3 flex flex-wrap gap-2"
        role="group"
        aria-label="Choose screenshot"
      >
        {screenshots.map(({ id, label }) => (
          <button
            key={id}
            type="button"
            aria-pressed={id === selected.id}
            className={
              "category-chip " + (id === selected.id ? "selected" : "")
            }
            onClick={() => setSelectedId(id)}
          >
            {label}
          </button>
        ))}
      </div>
      <figure className="overflow-hidden rounded-lg border border-line bg-surface">
        <div className="flex justify-center bg-surface">
          <img
            src={src}
            alt={alt}
            width={width}
            height={height}
            className="block h-auto max-h-[560px] max-w-full object-contain"
          />
        </div>
        <figcaption
          className="px-3 py-2.5 text-xs text-muted"
          aria-live="polite"
        >
          {label} · Actual application with sample data
        </figcaption>
      </figure>
    </section>
  );
}
