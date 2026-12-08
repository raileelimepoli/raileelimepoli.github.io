import Icon from "./Icon";
export default function Hero() {
  return (
    <section
      id="home"
      className="shell hero grid grid-cols-1 items-center gap-7 py-10 md:grid-cols-[1.13fr_.87fr] md:gap-8 md:py-14 lg:gap-16 lg:py-20"
    >
      <div className="hero-copy">
        <div className="eyebrow">
          <span className="status-dot" /> IT STUDENT & ASPIRING DEVELOPER
        </div>
        <h1>
          Hi, I’m Railee<span className="blue">.</span>
        </h1>
        <p className="text-sm font-semibold text-muted">
          Railee Lime A. Policarpio
        </p>
        <p className="hero-tagline">
          Exploring systems.
          <br />
          Building practical projects.
        </p>
        <p className="max-w-[485px] text-sm/relaxed text-muted md:text-[15px]">
          A third-year Information Technology student at Asia Pacific College,
          exploring web development, connected systems and the possibilities of
          AI.
        </p>
        <div className="flex flex-wrap items-center gap-3 mt-7">
          <a
            className="primary-button"
            href="https://github.com/raileelimepoli"
            target="_blank"
            rel="noopener noreferrer"
          >
            View GitHub <Icon name="arrow" />
          </a>
          <a
            className="secondary-button"
            href="mailto:rapolicarpio@student.apc.edu.ph"
          >
            Contact me <Icon name="mail" />
          </a>
        </div>
      </div>
      <div className="identity-panel relative isolate flex min-h-[220px] flex-col overflow-hidden rounded-2xl border border-line bg-soft p-4 md:min-h-[300px] md:p-[22px]">
        <div className="panel-top z-10 flex justify-between gap-2 text-[10px] font-semibold text-accent">
          <span>PERSONAL PORTFOLIO</span>
          <span>RLP / 26</span>
        </div>
        <div
          className="identity-art relative grid flex-1 place-items-center overflow-hidden"
          aria-hidden="true"
        >
          <div className="orbit orbit-1" />
          <div className="orbit orbit-2" />
          <div className="orbit orbit-3" />
          <span className="monogram">
            R<span>.</span>
          </span>
          <span className="orbit-dot" />
        </div>
        <div className="panel-bottom z-10 flex items-end justify-between gap-2 border-t border-decor pt-4">
          <div>
            <span className="small-label">CURRENTLY STUDYING</span>
            <strong>Information Technology</strong>
          </div>
          <span className="panel-year">
            03<span>/</span>
          </span>
        </div>
      </div>
    </section>
  );
}
