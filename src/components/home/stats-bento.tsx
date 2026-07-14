import { ShieldOff, Wrench, ScrollText, Layers, BookOpen } from "lucide-react";
import { Reveal } from "@/components/motion/reveal";
import { TiltCard } from "@/components/motion/tilt-card";
import { AnimatedCounter } from "@/components/motion/animated-counter";

type Stat = {
  icon: typeof Wrench;
  value: number;
  label: string;
  hero?: boolean;
};

/**
 * Every number here is a live count from the site's own data files, not a
 * copywriter's guess — so this section can never claim more than the site
 * actually ships, and can't quietly go stale the way a hardcoded "25+"
 * eventually does.
 */
export function StatsBento({
  title,
  subtitle,
  requestsLabel,
  toolsCount,
  toolsLabel,
  policiesCount,
  policiesLabel,
  levelsCount,
  levelsLabel,
  guidesCount,
  guidesLabel,
}: {
  title: string;
  subtitle: string;
  requestsLabel: string;
  toolsCount: number;
  toolsLabel: string;
  policiesCount: number;
  policiesLabel: string;
  levelsCount: number;
  levelsLabel: string;
  guidesCount: number;
  guidesLabel: string;
}) {
  const stats: Stat[] = [
    { icon: ShieldOff, value: 0, label: requestsLabel, hero: true },
    { icon: Wrench, value: toolsCount, label: toolsLabel },
    { icon: ScrollText, value: policiesCount, label: policiesLabel },
    { icon: Layers, value: levelsCount, label: levelsLabel },
    { icon: BookOpen, value: guidesCount, label: guidesLabel },
  ];

  return (
    <div>
      <Reveal>
        <div className="text-center">
          <h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">{title}</h2>
          <p className="mt-2 text-muted-foreground">{subtitle}</p>
        </div>
      </Reveal>
      <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3">
        {stats.map((stat, i) => (
          <Reveal
            key={stat.label}
            delayMs={i * 80}
            className={stat.hero ? "col-span-2" : "col-span-1"}
          >
            <TiltCard
              strength={stat.hero ? 6 : 10}
              className={stat.hero ? "h-full border-transparent bg-foreground text-background" : "h-full"}
            >
              <div className="flex h-full flex-col justify-between gap-4 p-6">
                <stat.icon
                  className={stat.hero ? "size-5 text-background/70" : "size-5 text-muted-foreground"}
                  aria-hidden
                />
                <div>
                  <AnimatedCounter
                    value={stat.value}
                    className={
                      stat.hero
                        ? "block text-4xl font-bold tracking-tight text-background sm:text-5xl"
                        : "block text-3xl font-bold tracking-tight text-foreground"
                    }
                  />
                  <p className={stat.hero ? "mt-1 text-sm text-background/70" : "mt-1 text-sm text-muted-foreground"}>
                    {stat.label}
                  </p>
                </div>
              </div>
            </TiltCard>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
