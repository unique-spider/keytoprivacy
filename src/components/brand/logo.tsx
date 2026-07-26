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
        className="text-brand-500 dark:text-brand-300"
      >
        <path d="M17 21v-6a7 7 0 0 1 14 0v6" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
        <rect x="11" y="21" width="26" height="22" rx="5" stroke="currentColor" strokeWidth="3" />
        <rect x="14.5" y="24.5" width="19" height="15" rx="3" stroke="currentColor" strokeWidth="1" opacity="0.4" />
        <circle cx="24" cy="29" r="3" fill="currentColor" />
        <path d="M22.3 31h3.4l-1 5h-1.4z" fill="currentColor" />
      </svg>
      {withWordmark && (
        <span className="font-semibold tracking-tight text-foreground">
          KEY <span className="text-muted-foreground font-normal">to Privacy</span>
        </span>
      )}
    </span>
  );
}
