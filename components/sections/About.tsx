import { profile } from "@/data/profile";
import { Section } from "@/components/ui/Section";

export function About() {
  return (
    <Section id="about" title="About Me" note="A student who learns by building.">
      <div className="grid gap-12 lg:grid-cols-5 lg:gap-14">
        <div className="space-y-6 text-lg leading-relaxed lg:col-span-3">
          <p className="display text-2xl leading-snug sm:text-[1.7rem]">{profile.bio[0]}</p>
          {profile.bio.slice(1).map((paragraph) => (
            <p key={paragraph} className="max-w-[62ch] text-muted">
              {paragraph}
            </p>
          ))}
        </div>

        <dl className="lg:col-span-2">
          {profile.facts.map((fact) => (
            <div
              key={fact.label}
              className="flex items-baseline justify-between gap-6 border-t border-line py-4 first:border-t-0 first:pt-0 lg:first:border-t lg:first:pt-4"
            >
              <dt className="text-sm text-muted">{fact.label}</dt>
              <dd className="text-right text-sm font-medium">{fact.value}</dd>
            </div>
          ))}
          <div className="border-t border-line" />
        </dl>
      </div>
    </Section>
  );
}
