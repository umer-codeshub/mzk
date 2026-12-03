
import Image from "next/image";
import type { Project } from "@/data/projects";
import { cn } from "@/lib/utils";

interface ProjectPreviewProps {
  project: Project;
  className?: string;
  sizes?: string;
}

const placeholderProjects = [
  "ai-voice-assistant-jarvis",
  "sentinelx",
  "library-management-system",
];

export function ProjectPreview({
  project,
  className,
  sizes = "(min-width: 768px) 40vw, 100vw",
}: ProjectPreviewProps) {
  if (!placeholderProjects.includes(project.slug)) {
    return null;
  }

  const shot = project.screenshots?.[0];

  if (shot) {
    return (
      <div
        className={cn(
          "relative overflow-hidden rounded-2xl border border-line",
          className,
        )}
      >
        <Image
          src={shot.src}
          alt={shot.alt}
          fill
          sizes={sizes}
          className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
      </div>
    );
  }

  return (
    <div
      className={cn(
        "placeholder flex flex-col justify-end rounded-2xl p-5",
        className,
      )}
      role="img"
      aria-label={`Screenshot placeholder for ${project.title}`}
    >
      <span className="text-sm text-muted">
        Screenshot placeholder
      </span>
      <span className="text-xs text-muted/80">
        Add images in data/projects.ts
      </span>
    </div>
  );
}
