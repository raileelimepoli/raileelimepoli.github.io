export default function ProjectVisual({ project }) {
  const { visual, title, screenshots } = project;
  if (screenshots?.length) {
    const { src, alt, label, width, height } = screenshots[0];
    return (
      <figure className="project-screenshot border-b border-line bg-surface">
        <div className="flex items-center justify-between gap-2 px-3.5 py-2.5 md:px-5">
          <span className="eyebrow">ACTUAL APPLICATION</span>
          <span className="mono text-[10px] text-muted">{label}</span>
        </div>
        <img
          src={src}
          alt={alt}
          width={width}
          height={height}
          loading="lazy"
          className="block aspect-[16/10] w-full bg-surface object-contain"
        />
        <figcaption className="px-3.5 py-2.5 text-xs text-muted md:px-5">
          {title} · {label} · Sample data
        </figcaption>
      </figure>
    );
  }
  return (
    <div
      className={"project-visual " + visual}
      role="img"
      aria-label={title + " concept summary: not an application screenshot"}
    >
      <div className="visual-top" aria-hidden="true">
        <span>PROJECT OVERVIEW</span>
        <span>
          {project.number} / {project.category.toUpperCase()}
        </span>
      </div>
      <div className="visual-center research-visual" aria-hidden="true">
        <div className="research-node">Library</div>
        <div aria-hidden="true" className="comparison-symbol">
          ↔
        </div>
        <div className="research-node">Cafeteria</div>
        <p>Particulate matter comparison</p>
      </div>
      <div className="visual-bottom" aria-hidden="true">
        Summary illustration <span>NOT A SCREENSHOT</span>
      </div>
    </div>
  );
}
