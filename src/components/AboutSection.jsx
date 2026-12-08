import { useState } from "react";
import Icon from "./Icon";
export default function AboutSection() {
  const [expanded, setExpanded] = useState(false);
  return (
    <section
      className="shell section border-t border-line py-10 md:py-16"
      id="about"
    >
      <div className="section-head mb-5 flex flex-col items-start gap-2 md:mb-7 md:flex-row md:items-end md:justify-between md:gap-7">
        <div>
          <span className="eyebrow">02 / ABOUT ME</span>
          <h2>
            A little about me<span className="blue">.</span>
          </h2>
        </div>
        <p>From classroom concepts to practical work.</p>
      </div>
      <div className="about-layout grid grid-cols-1 gap-[18px] md:grid-cols-[1.2fr_.8fr]">
        <article className="about-bio rounded-xl border border-line p-[22px] md:p-7">
          <h3 className="mb-4 mt-2.5 text-[27px] font-semibold text-ink">
            Hi again. I'm Railee.
          </h3>
          <p className="mt-3 text-[15px] text-muted">
            My coursework has introduced me to web applications, embedded
            systems, cloud services, networking and data.
          </p>
          <p className="mt-3 text-[15px] text-muted">
            I build projects, review code and practice what I learn in class to
            strengthen my programming fundamentals.
          </p>
        </article>
        <article className="explore-card rounded-xl border border-line bg-soft p-[22px] text-accent md:p-7">
          <div className="flex justify-between items-center">
            <span className="eyebrow">CURRENTLY EXPLORING</span>
            <Icon name="chip" size={24} />
          </div>
          <h3 className="mb-4 mt-2.5 text-[27px] font-semibold text-ink">
            AI & automation
          </h3>
          <p className="mt-3 text-[15px] text-muted">
            I'm interested in how AI and automation can help improve everyday
            workflows.
          </p>
          <button
            type="button"
            className="mt-4 min-h-11 text-left font-semibold text-accent underline decoration-dotted underline-offset-[5px] hover:decoration-solid transition-colors"
            aria-expanded={expanded}
            aria-controls="interest-note"
            onClick={() => setExpanded(!expanded)}
          >
            What interests me about it{" "}
            <span className="inline-block px-1" aria-hidden="true">
              {expanded ? "−" : "+"}
            </span>
          </button>
          <p
            id="interest-note"
            hidden={!expanded}
            className="interest-note mt-3 border-t border-decor pt-3 text-[15px] text-muted"
          >
            One example is using automation to organize form submissions and
            reduce repetitive data entry, while leaving important decisions to
            people.
          </p>
        </article>
      </div>
    </section>
  );
}
