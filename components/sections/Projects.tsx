
"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import {
  categoryFilters,
  categoryLabels,
  projects,
  type Project,
  type ProjectCategory,
} from "@/data/projects";
import { Section } from "@/components/ui/Section";
import { ProjectPreview } from "@/components/projects/ProjectPreview";
import { ProjectDialog } from "@/components/projects/ProjectDialog";
import { cn } from "@/lib/utils";

type Filter = "all" | ProjectCategory;

const placeholderProjects = [
  "ai-voice-assistant-jarvis",
  "sentinelx",
  "library-management-system",
];

function FeaturedProject({
  project,
  flip,
  onOpen,
}: {
  project: Project;
  flip: boolean;
  onOpen: (p: Project) => void;
}) {
  const hasPlaceholder = placeholderProjects.includes(project.slug);

  return (
    <article
      className={cn(
        "group grid gap-6 border-t border-line py-10 md:gap-10 md:py-12",
        hasPlaceholder ? "md:grid-cols-12" : "grid-cols-1",
      )}
    >
      {hasPlaceholder && (
        <button
          type="button"
          onClick={() => onOpen(project)}
          aria-label={`Preview of ${project.title}, open details`}
          className={cn("text-left md:col-span-5", flip && "md:order-2")}
        >
          <ProjectPreview project={project} className="aspect-[4/3] w-full" />
        </button>
      )}

      <div
        className={cn(
          "flex flex-col justify-between",
          hasPlaceholder && "md:col-span-7",
          flip && hasPlaceholder && "md:order-1",
        )}
      >
        <div>
          <p className="text-sm text-muted">
            <span className="text-accent">{project.status}</span>
            <span className="mx-2 text-line-strong" aria-hidden>
              /
            </span>
            {project.categories
              .map((c) => categoryLabels[c])
              .filter((label) => label !== project.status)
              .join(", ")}
          </p>

          <h3 className="display mt-3 text-3xl leading-tight sm:text-4xl">
            {project.title}
          </h3>

          <p className="mt-4 max-w-[52ch] text-lg leading-relaxed text-muted">
            {project.summary}
          </p>
        </div>

        <div className="mt-6">
          <button
            type="button"
            onClick={() => onOpen(project)}
            className="border-b border-fg pb-0.5 text-sm font-medium transition-colors hover:border-accent hover:text-accent"
          >
            View details
          </button>
        </div>
      </div>
    </article>
  );
}

function IndexRow({
  project,
  onOpen,
}: {
  project: Project;
  onOpen: (p: Project) => void;
}) {
  return (
    <li className="border-t border-line first:border-t-0">
      <button
        type="button"
        onClick={() => onOpen(project)}
        aria-label={`${project.title}, view details`}
        className="index-row grid w-full gap-1 py-5 text-left md:grid-cols-12 md:items-baseline md:gap-6"
      >
        <span className="display text-xl leading-snug md:col-span-5">
          {project.title}
        </span>
        <span className="text-sm text-muted md:col-span-5">
          {project.summary}
        </span>
        <span className="text-sm text-muted md:col-span-2 md:text-right">
          {project.status}
        </span>
      </button>
    </li>
  );
}

export function Projects() {
  const [filter, setFilter] = useState<Filter>("all");
  const [selected, setSelected] = useState<Project | null>(null);

  const counts = useMemo(() => {
    const map = new Map<Filter, number>([["all", projects.length]]);

    for (const f of categoryFilters) {
      const id = f.id;
      if (id !== "all") {
        map.set(
          id,
          projects.filter((p) => p.categories.includes(id)).length,
        );
      }
    }

    return map;
  }, []);

  const visible = useMemo(
    () =>
      filter === "all"
        ? projects
        : projects.filter((p) => p.categories.includes(filter)),
    [filter],
  );

  const featured = visible.filter((p) => p.featured);
  const rest = visible.filter((p) => !p.featured);

  return (
    <Section
      id="projects"
      title="Projects"
      note="Academic work, software builds and ideas I'm developing. Each is labeled by what it actually is."
    >
      <MotionConfig reducedMotion="user">
        <div
          role="group"
          aria-label="Filter projects by category"
          className="-mx-5 mb-4 flex gap-1 overflow-x-auto px-5 pb-2 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0"
        >
          {categoryFilters.map((f) => {
            const on = filter === f.id;

            return (
              <button
                key={f.id}
                type="button"
                aria-pressed={on}
                onClick={() => setFilter(f.id)}
                className={cn(
                  "relative shrink-0 whitespace-nowrap px-3 py-2 text-sm transition-colors",
                  on ? "text-fg" : "text-muted hover:text-fg",
                )}
              >
                {f.label}
                <span className="ml-1.5 text-xs text-muted">
                  {counts.get(f.id)}
                </span>
                <span
                  aria-hidden
                  className={cn(
                    "absolute inset-x-3 bottom-0 h-px bg-accent transition-transform duration-300 origin-left",
                    on ? "scale-x-100" : "scale-x-0",
                  )}
                />
              </button>
            );
          })}
        </div>

        <p className="sr-only" role="status" aria-live="polite">
          Showing {visible.length}{" "}
          {visible.length === 1 ? "project" : "projects"}
        </p>

        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={filter}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
          >
            {featured.map((p, i) => (
              <FeaturedProject
                key={p.slug}
                project={p}
                flip={i % 2 === 1}
                onOpen={setSelected}
              />
            ))}

            {rest.length > 0 && (
              <div
                className={cn(
                  featured.length > 0 && "mt-4 border-t border-line pt-2",
                )}
              >
                {featured.length > 0 && (
                  <h3 className="py-4 text-sm text-muted">
                    More projects and concepts
                  </h3>
                )}

                <ul
                  className={cn(featured.length === 0 && "border-t border-line")}
                >
                  {rest.map((p) => (
                    <IndexRow
                      key={p.slug}
                      project={p}
                      onOpen={setSelected}
                    />
                  ))}
                </ul>

                <div className="border-t border-line" />
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </MotionConfig>

      <ProjectDialog
        project={selected}
        onClose={() => setSelected(null)}
      />
    </Section>
  );
}
