import { skills } from "../data/profile";
import Icon from "./Icon";
export default function SkillsSection() {
  return (
    <section
      id="skills"
      className="shell section border-t border-line py-10 md:py-16"
    >
      <div className="section-head mb-5 flex flex-col items-start gap-2 md:mb-7 md:flex-row md:items-end md:justify-between md:gap-7">
        <div>
          <span className="eyebrow">03 / TECHNICAL TOOLKIT</span>
          <h2>
            What I'm learning<span className="blue">.</span>
          </h2>
        </div>
        <p>
          Technologies I've encountered and applied in coursework, projects and
          practice. I'm still developing my skills.
        </p>
      </div>
      <div className="grid sm:grid-cols-2 gap-3">
        {skills.map(({ id, title, icon, items }) => (
          <article
            key={id}
            className="skill-card rounded-[10px] border border-line bg-surface p-5"
          >
            <div className="skill-heading flex items-center gap-3 text-accent">
              <Icon name={icon} size={22} />
              <h3 className="text-[21px] font-semibold text-ink">{title}</h3>
            </div>
            <div className="mt-4 flex flex-wrap gap-1.5">
              {items.map((item) => (
                <span
                  key={item}
                  className="rounded-md border border-line bg-canvas px-2.5 py-1.5 text-[13px] text-muted"
                >
                  {item}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
