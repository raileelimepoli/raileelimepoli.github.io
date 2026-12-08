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
          learning through hands-on coursework.
        </p>
        <div className="flex flex-wrap items-center gap-3 mt-7">
          <a className="primary-button" href="#work">
            Explore my work <Icon name="arrow" />
          </a>
          <a className="secondary-button" href="#about">
            A little about me <Icon name="down" />
          </a>
        </div>
      </div>
      <div className="identity-panel relative isolate flex min-h-[310px] min-w-0 w-full flex-col overflow-hidden rounded-2xl border border-line bg-soft p-4 md:min-h-[300px] md:p-[22px]">
        <div className="panel-top z-10 flex justify-between gap-2 text-[10px] font-semibold text-accent">
          <span>PERSONAL PORTFOLIO</span>
          <span>RLP / 26</span>
        </div>
        <div className="identity-art relative my-3 flex flex-1 overflow-hidden rounded-lg bg-surface md:my-4">
          <img
            src="/images/railee-portrait.jpg"
            alt="Railee Lime A. Policarpio wearing a white shirt and black trousers"
            width={960}
            height={960}
            fetchPriority="high"
            className="absolute inset-0 size-full object-cover object-top"
          />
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
