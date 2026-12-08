import { useEffect, useState } from "react";
import { contacts, email } from "../data/profile";
import Icon from "./Icon";
export default function ContactSection() {
  const [status, setStatus] = useState("");
  const copied = status === "Email copied." || status === "Email copied again.";
  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setStatus(""), 2500);
    return () => clearTimeout(timer);
  }, [copied, status]);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email);
      setStatus((previous) =>
        previous === "Email copied." ? "Email copied again." : "Email copied.",
      );
    } catch {
      setStatus(
        "Could not copy automatically. Select the email address to copy it.",
      );
    }
  }
  return (
    <section
      className="shell section border-t border-line py-10 md:py-16"
      id="contact"
    >
      <div className="contact-panel grid grid-cols-1 gap-8 rounded-2xl border border-line bg-surface p-[22px] md:grid-cols-[1.2fr_.8fr] md:p-8">
        <div>
          <span className="eyebrow">05 / GET IN TOUCH</span>
          <h2 className="mt-2.5 text-[clamp(33px,4.5vw,55px)] font-semibold tracking-[-.055em]">
            Let's connect<span className="blue">.</span>
          </h2>
          <p className="mt-3.5 text-muted">
            Find me online or reach me through my school email.
          </p>
          <div className="mt-5">
            <a
              href={"mailto:" + email}
              className="email-link inline-block max-w-full [overflow-wrap:anywhere] font-semibold text-accent hover:underline"
            >
              {email}
            </a>
          </div>
          <button
            type="button"
            className="secondary-button mt-3"
            onClick={copyEmail}
          >
            <Icon name={copied ? "check" : "copy"} />{" "}
            {copied ? "Copied" : "Copy email"}
          </button>
          <p
            className="copy-status mt-3.5 min-h-5 text-xs text-muted"
            aria-live="polite"
          >
            {status}
          </p>
        </div>
        <div className="contact-links grid content-center gap-2.5">
          {contacts.map(({ id, title, detail, url, primary }) => (
            <a
              key={id}
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className={
                "contact-link flex min-w-0 items-center justify-between gap-3.5 rounded-lg border bg-canvas p-4 transition-colors hover:border-accent hover:text-accent " +
                (primary ? "border-accent text-accent" : "border-line")
              }
            >
              <span className="min-w-0">
                <strong className="block text-sm">{title}</strong>
                <small className="block break-words text-xs text-muted">
                  {detail}
                </small>
              </span>
              <Icon name="arrow" className="shrink-0" />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
