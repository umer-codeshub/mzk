
"use client";

import { useEffect, useRef } from "react";
import { X } from "lucide-react";
import { categoryLabels, type Project } from "@/data/projects";
import { ProjectPreview } from "./ProjectPreview";
import { buttonStyles } from "@/components/ui/ButtonLink";

interface ProjectDialogProps {
  project: Project | null;
  onClose: () => void;
}

const placeholderProjects = [
  "ai-voice-assistant-jarvis",
  "sentinelx",
  "library-management-system",
];

function Block({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="border-t border-line py-5 sm:grid sm:grid-cols-4 sm:gap-6">
      <h3 className="mb-2 text-sm font-medium sm:mb-0">{title}</h3>
      <div className="text-[0.95rem] leading-relaxed text-muted sm:col-span-3">
        {children}
      </div>
    </section>
  );
}

function PillList({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {items.map((item) => (
        <li
          key={item}
          className="border border-line-strong px-2.5 py-1 text-sm text-fg"
        >
          {item}
        </li>
      ))}
    </ul>
  );
}

export function ProjectDialog({ project, onClose }: ProjectDialogProps) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;

    if (project && !dialog.open) {
      dialog.showModal();
      document.body.style.overflow = "hidden";
    }

    if (!project && dialog.open) {
      dialog.close();
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [project]);

  const missing: string[] = [];

  if (project) {
    if (!project.problem) missing.push("problem statement");
    if (!project.solution) missing.push("solution overview");
    if (!project.contribution) missing.push("personal contribution");
    if (!project.challenges) missing.push("challenges");
    if (!project.lessons) missing.push("lessons learned");
  }

  const showScreenshots =
    project !== null && placeholderProjects.includes(project.slug);

  return (
    <dialog
      ref={ref}
      className="project-dialog"
      aria-labelledby="project-dialog-title"
      onClose={() => {
        document.body.style.overflow = "";
        onClose();
      }}
      onClick={(e) => {
        if (e.target === ref.current) ref.current?.close();
      }}
    >
      {project && (
        <div className="flex max-h-[calc(100dvh-1.5rem)] flex-col">
          <header className="flex items-start justify-between gap-6 border-b border-line px-5 py-5 sm:px-8">
            <div>
              <p className="text-sm text-muted">
                {[project.status, ...project.categories.map((c) => categoryLabels[c])]
                  .filter((label, i, all) => all.indexOf(label) === i)
                  .join(", ")}
              </p>

              <h2
                id="project-dialog-title"
                className="display mt-1 text-2xl sm:text-3xl"
              >
                {project.title}
              </h2>
            </div>

            <button
              type="button"
              onClick={() => ref.current?.close()}
              aria-label="Close project details"
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-line text-muted transition-colors hover:border-line-strong hover:text-fg"
            >
              <X size={16} aria-hidden />
            </button>
          </header>

          <div className="overflow-y-auto px-5 pb-8 pt-6 sm:px-8">
            <p className="max-w-[60ch] text-lg leading-relaxed">
              {project.summary}
            </p>

            <div className="mt-6">
              {project.context && (
                <Block title="Context">{project.context}</Block>
              )}

              {project.modules && (
                <Block title="Modules">
                  <PillList items={project.modules} />
                </Block>
              )}

              {project.problem && (
                <Block title="Problem statement">{project.problem}</Block>
              )}

              {project.solution && (
                <Block title="Solution overview">{project.solution}</Block>
              )}

              {project.contribution && (
                <Block title="My contribution">
                  {project.contribution}
                </Block>
              )}

              {project.technologies && (
                <Block title="Technologies">
                  <PillList items={project.technologies} />
                </Block>
              )}

              {project.features && (
                <Block title="Key features">
                  <ul className="list-disc space-y-1 pl-5">
                    {project.features.map((f) => (
                      <li key={f}>{f}</li>
                    ))}
                  </ul>
                </Block>
              )}

              {project.challenges && (
                <Block title="Challenges">{project.challenges}</Block>
              )}

              {project.lessons && (
                <Block title="Lessons learned">{project.lessons}</Block>
              )}

              {showScreenshots && (
                <Block title="Screenshots">
                  {project.screenshots && project.screenshots.length > 0 ? (
                    <div className="grid gap-3 sm:grid-cols-2">
                      {project.screenshots.map((shot, i) => (
                        <ProjectPreview
                          key={i}
                          project={{ ...project, screenshots: [shot] }}
                          className="aspect-[16/10]"
                          sizes="(min-width: 640px) 30vw, 100vw"
                        />
                      ))}
                    </div>
                  ) : (
                    <ProjectPreview
                      project={project}
                      className="aspect-[16/8]"
                      sizes="30vw"
                    />
                  )}
                </Block>
              )}

              {(project.github || project.demo) && (
                <Block title="Links">
                  <div className="flex flex-wrap gap-3">
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={buttonStyles("outline")}
                      >
                        GitHub repository
                      </a>
                    )}

                    {project.demo && (
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={buttonStyles("outline")}
                      >
                        Live demo
                      </a>
                    )}
                  </div>
                </Block>
              )}

              {missing.length > 0 && (
                <p className="mt-2 border-t border-line pt-5 text-sm text-muted">
                  Still to be written up: {missing.join(", ")}.
                </p>
              )}
            </div>
          </div>
        </div>
      )}
    </dialog>
  );
}
