import { cn } from "@/lib/utils";

const SIZES = {
  sm: 24,
  md: 32,
  lg: 48,
  xl: 80,
} as const;

type LogoProps = {
  size?: keyof typeof SIZES;
  className?: string;
  withWordmark?: boolean;
};

export function Logo({ size = "md", className, withWordmark = false }: LogoProps) {
  const px = SIZES[size];
  return (
    <span className={cn("inline-flex items-center gap-2", className)}>
      <svg
        width={px}
        height={px}
        viewBox="0 0 48 48"
        fill="none"
        role="img"
        aria-label="KEY to Privacy logo"
      >
        <circle cx="16" cy="24" r="10" stroke="currentColor" strokeWidth="3" className="text-brand-500 dark:text-brand-300" />
        <circle cx="16" cy="24" r="3.5" fill="currentColor" className="text-amber-500" />
        <rect x="24" y="22" width="20" height="4" rx="1" fill="currentColor" className="text-brand-500 dark:text-brand-300" />
        <rect x="30" y="26" width="3" height="7" rx="1" fill="currentColor" className="text-brand-500 dark:text-brand-300" />
        <rect x="36" y="26" width="3" height="10" rx="1" fill="currentColor" className="text-brand-500 dark:text-brand-300" />
        <rect x="41" y="26" width="3" height="5" rx="1" fill="currentColor" className="text-amber-500" />
      </svg>
      {withWordmark && (
        <span className="font-semibold tracking-tight text-foreground">
          KEY <span className="text-muted-foreground font-normal">to Privacy</span>
        </span>
      )}
    </span>
  );
}
