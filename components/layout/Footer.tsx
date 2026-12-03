import { profile } from "@/data/profile";

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 py-8 text-sm text-muted sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <p>
          <span className="display text-fg">MZK</span> · {profile.name}, {profile.location}
        </p>
        <p>
          <a href="#home" className="underline decoration-line-strong underline-offset-4 hover:text-accent">
            Back to top
          </a>
        </p>
      </div>
    </footer>
  );
}
