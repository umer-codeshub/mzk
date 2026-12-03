import { skillGroups, levelMeta, type SkillLevel } from "@/data/skills";
import { Section } from "@/components/ui/Section";
import { cn } from "@/lib/utils";

const chipStyle: Record<SkillLevel, string> = {
  practical: "border-fg bg-fg text-bg font-medium",
  academic: "border-line-strong text-fg",
  exploring: "border-dashed border-line-strong text-muted",
};

export function Skills() {
  return (
    <Section
      id="skills"
      title="Technical Skills"
      note="Grouped by how I actually know them, not by a score."
    >
      <ul
        className="mb-12 grid gap-3 text-sm sm:grid-cols-3"
        aria-label="How to read the skill tags"
      >
        {(Object.keys(levelMeta) as SkillLevel[]).map((level) => (
          <li key={level} className="flex items-start gap-3">
            <span
              aria-hidden
              className={cn("mt-0.5 inline-block h-5 w-9 shrink-0 border", chipStyle[level])}
            />
            <span>
              <span className="block font-medium">{levelMeta[level].label}</span>
              <span className="text-muted">{levelMeta[level].description}</span>
            </span>
          </li>
        ))}
      </ul>

      <div>
        {skillGroups.map((group) => (
          <article
            key={group.title}
            className="grid gap-4 border-t border-line py-8 lg:grid-cols-5 lg:gap-10"
          >
            <div className="lg:col-span-2">
              <h3 className="display text-xl">{group.title}</h3>
              <p className="mt-2 max-w-[34ch] text-sm text-muted">{group.blurb}</p>
            </div>
            <ul className="flex flex-wrap content-start gap-2 lg:col-span-3">
              {group.skills.map((skill) => (
                <li
                  key={`${group.title}-${skill.name}`}
                  className={cn("border px-3 py-1.5 text-sm", chipStyle[skill.level])}
                  title={`${levelMeta[skill.level].label}${skill.note ? `: ${skill.note}` : ""}`}
                >
                  {skill.name}
                  {skill.note && (
                    <span
                      className={cn(
                        "ml-2 text-xs",
                        skill.level === "practical" ? "opacity-70" : "text-muted",
                      )}
                    >
                      {skill.note}
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </article>
        ))}
        <div className="border-t border-line" />
      </div>
    </Section>
  );
}
