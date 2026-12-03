import { profile } from "@/data/profile";
import { Section } from "@/components/ui/Section";
import { cn } from "@/lib/utils";

export function Education() {
  return (
    <Section id="education" title="Education" note="Most recent first.">
      <ol className="relative">
        {profile.education.map((entry, i) => {
          const current = i === 0;
          return (
            <li key={entry.institution} className="relative grid gap-3 pb-14 pl-8 last:pb-0 sm:pl-10">
              {/* timeline rail */}
              <span
                aria-hidden
                className="absolute left-[5px] top-3 h-full w-px bg-line-strong last:hidden"
                style={i === profile.education.length - 1 ? { display: "none" } : undefined}
              />
              <span
                aria-hidden
                className={cn(
                  "absolute left-0 top-2 h-[11px] w-[11px] border",
                  current ? "border-accent bg-accent" : "border-line-strong bg-bg",
                )}
              />
              <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                <h3 className="display text-2xl sm:text-3xl">{entry.institution}</h3>
                <span className={cn("text-sm", current ? "text-accent" : "text-muted")}>
                  {entry.status}
                </span>
              </div>
              <p className="text-lg">{entry.credential}</p>
              <p className="text-sm text-muted">{entry.place}</p>
              {entry.details.length > 0 && (
                <ul className="mt-1 space-y-1 text-sm text-muted">
                  {entry.details.map((d) => (
                    <li key={d}>{d}</li>
                  ))}
                </ul>
              )}
            </li>
          );
        })}
      </ol>
    </Section>
  );
}
