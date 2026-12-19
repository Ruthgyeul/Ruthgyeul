import { labels, socials } from "@/lib/content";
import { Container } from "./ui/Container";
import { SocialIcon } from "./SocialIcon";
import { StatusBadge } from "./ui/StatusBadge";

/** Contact call-to-action and site footer; doubles as the #contact section. */
export function SiteFooter() {
  return (
    <footer id="contact" aria-labelledby="contact-heading" className="scroll-mt-20 border-t border-line">
      <Container className="py-14 sm:py-20">
        <div className="grid gap-8 md:grid-cols-[1fr_auto] md:items-end">
          <div className="max-w-xl">
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.14em] text-brand">{labels.contact}</p>
            <h2 id="contact-heading" className="text-2xl font-semibold tracking-tight text-fg sm:text-3xl">
              {labels.contactTitle}
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-fg-muted">{labels.contactBody}</p>
            <StatusBadge className="mt-5">
              {labels.available} · {labels.availTip}
            </StatusBadge>
          </div>

          <ul className="flex flex-col gap-2 sm:flex-row md:flex-col">
            {socials.map((social) => (
              <li key={social.id}>
                <a
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-11 items-center gap-3 rounded-lg border border-line px-4 text-sm text-fg no-underline transition-colors hover:border-line-strong hover:bg-white/[0.03] hover:text-fg"
                >
                  <SocialIcon id={social.id} />
                  <span className="font-medium">{social.label}</span>
                  <span className="ml-auto pl-4 text-fg-subtle">{social.handle}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-14 flex flex-col gap-2 border-t border-line pt-6 text-xs text-fg-subtle sm:flex-row sm:justify-between">
          <span>{labels.copyright}</span>
          <span>{labels.builtWith}</span>
        </div>
      </Container>
    </footer>
  );
}
