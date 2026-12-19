import { labels, socials } from "@/lib/content";
import { SocialIcon } from "../SocialIcon";
import { Container, type ContainerWidth } from "../ui/Container";

/** Site footer shared by every page: copyright, stack note and profiles. */
export function PageFooter({ width }: { width?: ContainerWidth }) {
  return (
    <footer className="border-t border-line">
      <Container
        width={width}
        className="flex flex-col gap-4 py-8 text-xs text-fg-subtle sm:flex-row sm:items-center sm:justify-between"
      >
        <span className="font-mono">{labels.copyright}</span>
        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
          <span className="whitespace-nowrap font-mono">{labels.builtWith}</span>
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
        </div>
      </Container>
    </footer>
  );
}
