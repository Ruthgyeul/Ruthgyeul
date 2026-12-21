import { getContent, socials } from "@/lib/content";
import type { Locale } from "@/lib/i18n/config";
import { SocialIcon } from "../SocialIcon";
import { Container, type ContainerWidth } from "../ui/Container";

/** Site footer shared by every page: copyright and profiles. */
export function PageFooter({ locale, width }: { locale: Locale; width?: ContainerWidth }) {
  const { labels } = getContent(locale);

  return (
    <footer className="border-t border-line">
      <Container
        width={width}
        className="flex flex-col gap-4 py-8 text-xs text-fg-subtle sm:flex-row sm:items-center sm:justify-between"
      >
        <span className="font-mono">{labels.copyright}</span>
        <ul className="-mx-3 flex items-center gap-1 sm:mx-0">
          {socials.map((social) => (
            <li key={social.id}>
              <a
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                className="flex h-11 w-11 items-center justify-center rounded-lg text-fg-muted transition-colors hover:bg-surface hover:text-fg"
              >
                <SocialIcon id={social.id} />
              </a>
            </li>
          ))}
        </ul>
      </Container>
    </footer>
  );
}
