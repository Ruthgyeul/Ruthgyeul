import { cn } from "./cn";

/** HTTP method label shown beside an endpoint path, e.g. "GET". */
export function MethodBadge({ method = "GET", className }: { method?: string; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex shrink-0 items-center rounded px-1.5 py-0.5 font-mono text-[11px] font-semibold leading-none",
        "bg-success-soft text-success",
        className,
      )}
    >
      {method}
    </span>
  );
}
