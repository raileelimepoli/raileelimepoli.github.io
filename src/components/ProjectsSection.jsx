import { useMemo, useRef, useState } from "react";
import { categories, projects, coursework } from "../data/projects";
import { filterWork, getActiveProject } from "../data/filterWork";
import Icon from "./Icon";
import ProjectVisual from "./ProjectVisual";
import ProjectModal from "./ProjectModal";
function Stage({ project, onDetails }) {
  const { title, subtitle, description, tags, type, links, summaryOnly } =
    project;
  return (
    <article className="stage-preview overflow-hidden rounded-[14px] border border-line bg-canvas lg:shadow-[var(--shadow)]">
      <ProjectVisual project={project} />
      <div className="stage-copy p-[18px] md:p-6">
        <div className="flex justify-between flex-wrap gap-2">
          <span className="eyebrow">{type}</span>
          <span className="mono hidden text-[10px] text-muted md:inline">
            {subtitle}
          </span>
        </div>
        <h3>{title}</h3>
        <p>{description}</p>
        <div className="tags">
          {tags.map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </div>
        <div className="stage-actions mt-5 flex flex-wrap items-center gap-2">
          {!summaryOnly && (
            <button
              type="button"
              onClick={() => onDetails(project)}
              className="primary-button"
            >
              View case study <Icon name="arrow" />
            </button>
          )}
          {links[0] && (
            <a
              className="secondary-button"
              href={links[0].url}
              target="_blank"
              rel="noopener noreferrer"
            >
              {links[0].label} <Icon name="arrow" />
            </a>
          )}
          {summaryOnly && (
            <span className="mono text-[10px] text-muted">
              Academic project summary
            </span>
          )}
        </div>
      </div>
    </article>
  );
}
function ProjectRow({ project, active, onSelect }) {
  return (
    <button
      type="button"
      className={"project-row " + (active ? "is-active" : "")}
      aria-pressed={active}
      onClick={() => onSelect(project.id)}
    >
      <span className="project-number">{project.number}</span>
      <span className="row-info flex min-w-0 flex-1 flex-col gap-1">
        <strong>{project.title}</strong>
        <span>{project.subtitle}</span>
      </span>
      <Icon name="chevron" className="row-arrow" />
    </button>
  );
}
export default function ProjectsSection() {
  const [category, setCategory] = useState("All");
  const [query, setQuery] = useState("");
  const [selectedId, setSelectedId] = useState(projects[0].id);
  const [modal, setModal] = useState(null);
  const searchRef = useRef(null);
  const featured = useMemo(
    () => filterWork(projects, category, query),
    [category, query],
  );
  const labs = useMemo(
    () => filterWork(coursework, category, query),
    [category, query],
  );
  const active = getActiveProject(featured, selectedId);
  const reset = () => {
    setCategory("All");
    setQuery("");
    searchRef.current?.focus();
  };
  return (
    <section
      className="shell section work-section border-t border-line py-10 md:py-16"
      id="work"
    >
      <div className="section-head mb-5 flex flex-col items-start gap-2 md:mb-7 md:flex-row md:items-end md:justify-between md:gap-7">
        <div>
          <span className="eyebrow">01 / SELECTED WORK</span>
          <h2>
            Projects in practice<span className="blue">.</span>
          </h2>
        </div>
        <p>
          Classroom concepts, hands-on experiments and applications built
          throughout my studies.
        </p>
      </div>
      <div className="work-controls flex flex-col gap-3 py-2 md:flex-row md:flex-wrap md:items-center md:justify-between">
        <div
          className="filter-list flex flex-wrap gap-1.5"
          role="group"
          aria-label="Project categories"
        >
          {categories.map((categoryOption) => (
            <button
              type="button"
              key={categoryOption}
              aria-pressed={category === categoryOption}
              className={
                "category-chip " +
                (category === categoryOption ? "selected" : "")
              }
              onClick={() => setCategory(categoryOption)}
            >
              {categoryOption}
            </button>
          ))}
        </div>
        <label className="search-input flex min-h-[42px] w-full items-center gap-2 rounded-lg border border-control bg-canvas px-3 py-2 text-muted md:w-auto">
          <Icon name="search" />
          <input
            ref={searchRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search work"
            aria-label="Search work"
          />
          {query && (
            <button
              type="button"
              onClick={() => {
                setQuery("");
                searchRef.current?.focus();
              }}
              aria-label="Clear search"
              className="inline-flex size-7 shrink-0 items-center justify-center rounded text-muted hover:text-ink"
            >
              <Icon name="close" size={15} />
            </button>
          )}
        </label>
      </div>
      <p
        className="result-status mono mb-4 mt-1 text-[11px] text-muted"
        role="status"
      >
        {featured.length + labs.length}{" "}
        {featured.length + labs.length === 1 ? "entry" : "entries"}
        {category !== "All" ? " · " + category : ""}
        {!featured.length && labs.length > 0 ? " · Coursework only" : ""}
      </p>
      {active && (
        <div className="project-layout lg:grid lg:grid-cols-[minmax(0,4fr)_minmax(0,7fr)] lg:items-start lg:gap-6">
          <div className="project-index lg:border-t lg:border-line lg:pt-2">
            <div className="index-label px-3 pb-3 pt-2 text-[10px] text-muted">
              FEATURED / {String(featured.length).padStart(2, "0")}
            </div>
            {featured.map((project) => (
              <div key={project.id}>
                <ProjectRow
                  project={project}
                  active={project.id === active.id}
                  onSelect={setSelectedId}
                />
                {project.id === active.id && (
                  <div className="mobile-stage pb-[18px] pt-3 lg:hidden">
                    <Stage
                      key={active.id}
                      project={active}
                      onDetails={setModal}
                    />
                  </div>
                )}
              </div>
            ))}
          </div>
          <div className="desktop-stage hidden lg:block">
            <Stage key={active.id} project={active} onDetails={setModal} />
          </div>
        </div>
      )}
      {!featured.length && !labs.length && (
        <div className="empty-state rounded-xl border border-line bg-surface p-10 text-center">
          <h3>No matching work.</h3>
          <p>Try a different search or category.</p>
          <button type="button" className="secondary-button" onClick={reset}>
            Reset filters
          </button>
        </div>
      )}
      {labs.length > 0 && (
        <div className="coursework mt-9">
          <div className="coursework-head mb-3.5 flex items-center justify-between gap-3">
            <h3>Coursework & labs</h3>
            <span className="mono muted">
              {String(labs.length).padStart(2, "0")} ENTRIES
            </span>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {labs.map(({ id, title, subject, description, tags }) => (
              <article
                className="lab-card rounded-[10px] border border-line bg-surface p-5 transition hover:-translate-y-0.5 hover:border-control"
                key={id}
              >
                <span className="eyebrow">{subject}</span>
                <h4>{title}</h4>
                <p>{description}</p>
                <div className="tags">
                  {tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      )}
      <ProjectModal project={modal} onClose={() => setModal(null)} />
    </section>
  );
}
