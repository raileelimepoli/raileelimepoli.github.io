import { useEffect, useRef } from "react";
import Icon from "./Icon";
import ProjectGallery from "./ProjectGallery";
export default function ProjectModal({ project, onClose }) {
  const ref = useRef(null);
  const backdropPress = useRef(false);
  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (project && !dialog.open) {
      dialog.scrollTop = 0;
      dialog.showModal();
    } else if (!project && dialog.open) dialog.close();
  }, [project]);
  return (
    <dialog
      ref={ref}
      className="project-dialog"
      aria-labelledby={project ? "case-title" : undefined}
      onClose={onClose}
      onPointerDown={(event) => {
        backdropPress.current = event.target === event.currentTarget;
      }}
      onClick={(event) => {
        if (backdropPress.current && event.target === event.currentTarget)
          onClose();
        backdropPress.current = false;
      }}
    >
      {project && (
        <div className="dialog-inner relative p-[22px] md:p-[30px]">
          <button
            type="button"
            className="theme-button dialog-close absolute right-3.5 top-3.5"
            aria-label="Close project details"
            onClick={onClose}
          >
            <Icon name="close" />
          </button>
          <span className="eyebrow">{project.type}</span>
          <h2 id="case-title">{project.title}</h2>
          <p className="muted">{project.details}</p>
          {project.features.length > 0 && (
            <>
              <h3>Highlights</h3>
              <ul className="feature-list">
                {project.features.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>
            </>
          )}
          {project.screenshots?.length > 0 && (
            <ProjectGallery
              key={project.id}
              screenshots={project.screenshots}
            />
          )}
          {project.timeline && (
            <>
              <h3>Project evolution</h3>
              <ol className="timeline">
                {project.timeline.map(({ title, text, link }) => (
                  <li key={title}>
                    <strong>{title}</strong>
                    <p>{text}</p>
                    {link && (
                      <a href={link} target="_blank" rel="noopener noreferrer">
                        View prototype <Icon name="arrow" size={14} />
                      </a>
                    )}
                  </li>
                ))}
              </ol>
            </>
          )}
          {project.links.length > 0 && (
            <div className="mt-5 flex flex-wrap gap-3">
              {project.links.map(({ label, url }) => (
                <a
                  className="secondary-button"
                  href={url}
                  key={url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {label}
                  <Icon name="arrow" />
                </a>
              ))}
            </div>
          )}
        </div>
      )}
    </dialog>
  );
}
