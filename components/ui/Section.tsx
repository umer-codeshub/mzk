import { cn } from "@/lib/utils";
import { Reveal } from "@/components/ui/Reveal";

interface SectionProps {
  id: string;
  title: string;
  /** Short line under the title in the left rail. */
  note?: string;
  children: React.ReactNode;
  className?: string;
}

/**
 * Editorial section frame: title sits in a left rail on desktop
 * (sticky while the content scrolls) and stacks above content on mobile.
 */
export function Section({ id, title, note, children, className }: SectionProps) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="border-t border-line">
      <div
        className={cn(
          "mx-auto grid max-w-6xl gap-8 px-5 py-20 sm:px-8 md:grid-cols-12 md:gap-10 md:py-28",
          className,
        )}
      >
        <header className="min-w-0 md:col-span-3">
          <div className="md:sticky md:top-24">
            <h2 id={`${id}-title`} className="display text-2xl sm:text-3xl">
              {title}
            </h2>
            {note && <p className="mt-3 max-w-[26ch] text-sm text-muted">{note}</p>}
          </div>
        </header>
        <Reveal className="min-w-0 md:col-span-9">{children}</Reveal>
      </div>
    </section>
  );
}
