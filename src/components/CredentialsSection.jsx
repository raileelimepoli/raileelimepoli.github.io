import { credentials } from "../data/profile";
import Icon from "./Icon";
export default function CredentialsSection() {
  return (
    <section
      className="shell section border-t border-line py-10 md:py-16"
      id="credentials"
    >
      <div className="section-head mb-5 flex flex-col items-start gap-2 md:mb-7 md:flex-row md:items-end md:justify-between md:gap-7">
        <div>
          <span className="eyebrow">04 / EDUCATION & CREDENTIALS</span>
          <h2>
            Learning along the way<span className="blue">.</span>
          </h2>
        </div>
      </div>
      <div className="credential-list overflow-hidden rounded-xl border border-line">
        {credentials.map(({ id, title, issuer, detail, icon }) => (
          <div
            className="credential-row grid grid-cols-[auto_1fr] items-center gap-3 border-b border-line p-4 last:border-b-0 md:grid-cols-[auto_1fr_auto] md:gap-4 md:p-6"
            key={id}
          >
            <div className="credential-icon grid size-[38px] place-items-center rounded-lg bg-soft text-accent md:size-[46px]">
              <Icon name={icon} size={23} />
            </div>
            <div className="min-w-0 break-words">
              <h3 className="text-lg font-semibold">{title}</h3>
              <p className="text-xs text-muted">{issuer}</p>
            </div>
            <span className="credential-detail col-start-2 text-left text-xs text-muted md:col-start-auto md:text-right">
              {detail}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
