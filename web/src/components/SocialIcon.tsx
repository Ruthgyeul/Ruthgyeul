import type { SocialId } from "@/lib/content";
import { GithubIcon, InstagramIcon, LinkedinIcon } from "./ui/icons";

const ICONS = {
  github: GithubIcon,
  linkedin: LinkedinIcon,
  instagram: InstagramIcon,
} as const satisfies Record<SocialId, unknown>;

/** Brand icon for a social profile defined in content.ts `socials`. */
export function SocialIcon({ id, size = 16 }: { id: SocialId; size?: number }) {
  const Icon = ICONS[id];
  return <Icon size={size} />;
}
