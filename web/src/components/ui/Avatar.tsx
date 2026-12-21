import Image from "next/image";
import { sharedIdentity as identity } from "@/lib/content";
import { cn } from "./cn";

/**
 * Round profile picture. Decorative (empty alt): it always sits next to the
 * name, so screen readers would only hear the name twice.
 */
export function Avatar({ size, className }: { size: number; className?: string }) {
  return (
    <Image
      src={identity.avatar}
      alt=""
      width={size}
      height={size}
      className={cn("shrink-0 rounded-full bg-surface object-cover ring-1 ring-line", className)}
    />
  );
}
