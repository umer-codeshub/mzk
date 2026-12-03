import { ArrowUpRight } from "lucide-react";
import { profile } from "@/data/profile";
import { Section } from "@/components/ui/Section";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { CopyEmail } from "@/components/ui/CopyEmail";

const elsewhere = [
  { label: "GitHub", href: profile.github, handle: "github.com/m-zia-khalil" },
  { label: "LinkedIn", href: profile.linkedin, handle: "linkedin.com/in/muhammad-zia-khalil" },
];

export function Contact({ resumeUrl }: { resumeUrl: string | null }) {
  const showResumeHint = !resumeUrl && process.env.NODE_ENV !== "production";
  return (
    <Section
      id="contact"
      title="Contact"
      note="Open to internships, collaboration and conversation."
    >
      <p className="display text-2xl leading-snug sm:text-[1.7rem]">
        The quickest way to reach me is email.
      </p>

      <a
        href={`mailto:${profile.email}`}
        className="display mt-6 inline-block break-all text-[clamp(1.4rem,4.6vw,2.6rem)] leading-tight underline decoration-line-strong decoration-1 underline-offset-[0.25em] transition-colors hover:text-accent hover:decoration-accent"
      >
        {profile.email}
      </a>

      <div className="mt-8 flex flex-wrap gap-3">
        <ButtonLink href={`mailto:${profile.email}`}>Send an email</ButtonLink>
        <CopyEmail email={profile.email} />
        {resumeUrl && (
          <ButtonLink href={resumeUrl} variant="outline" download>
            Download resume
          </ButtonLink>
        )}
      </div>

      {showResumeHint && (
        <p className="mt-4 text-xs text-muted">
          Dev note (hidden in production): add your PDF at public/resume/MZK-Resume.pdf and a
          resume button appears here.
        </p>
      )}

      <ul className="mt-14 border-t border-line">
        {elsewhere.map((item) => (
          <li key={item.label} className="border-b border-line">
            <a
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              className="index-row group flex items-baseline justify-between gap-4 py-5"
            >
              <span className="display text-xl">{item.label}</span>
              <span className="flex items-center gap-2 text-sm text-muted transition-colors group-hover:text-accent">
                <span className="hidden sm:inline">{item.handle}</span>
                <ArrowUpRight size={16} aria-hidden />
              </span>
            </a>
          </li>
        ))}
      </ul>
    </Section>
  );
}
