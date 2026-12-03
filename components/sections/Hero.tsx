
import Image from "next/image";
import { profile } from "@/data/profile";
import { ButtonLink } from "@/components/ui/ButtonLink";

export function Hero({ portraitUrl }: { portraitUrl: string | null }) {
  return (
    <section
      id="home"
      aria-labelledby="hero-title"
      className="relative overflow-hidden pt-14"
    >
      <div className="mx-auto max-w-6xl px-5 pb-0 pt-12 sm:px-8 md:pt-20">
        <div className="grid gap-10 md:grid-cols-12 md:gap-10">
          <div className="md:col-span-8">
            <p className="fade-in-late flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted">
              <span className="inline-flex items-center gap-2 text-fg">
                <span aria-hidden className="h-2 w-2 bg-accent" />
                {profile.location}
              </span>
              <span>BS Artificial Intelligence, UCP</span>
            </p>

            <h1
              id="hero-title"
              className="display mt-8 text-[clamp(2.4rem,6.4vw,5rem)] leading-[1.02]"
            >
              <span className="reveal-line">
                <span style={{ ["--d" as string]: "0.1s" }}>
                  Building Intelligent
                </span>
              </span>
              <span className="reveal-line">
                <span style={{ ["--d" as string]: "0.2s" }}>
                  Solutions Through Code.
                </span>
              </span>
            </h1>

            <p className="fade-in-late mt-8 max-w-[52ch] text-lg leading-relaxed text-muted">
              {profile.intro}
            </p>

            <div className="fade-in-late mt-9 flex flex-wrap items-center gap-3">
              <ButtonLink href="#projects">View my work</ButtonLink>

              <ButtonLink href="#contact" variant="outline">
                Contact me
              </ButtonLink>

              <span
                className="mx-1 hidden h-6 w-px bg-line-strong sm:block"
                aria-hidden
              />

              <span className="flex items-center gap-4">
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-1 py-2 text-sm underline decoration-line-strong underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
                >
                  GitHub
                </a>

                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-1 py-2 text-sm underline decoration-line-strong underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
                >
                  LinkedIn
                </a>
              </span>
            </div>
          </div>

          <div className="fade-in-late md:col-span-4">
            <figure className="mx-auto w-full max-w-[18rem] md:ml-auto md:max-w-none">
              {portraitUrl ? (
                <div className="relative mx-auto aspect-square w-64 overflow-hidden rounded-full border border-line sm:w-72">
                  <Image
                    src={portraitUrl}
                    alt={`Portrait of ${profile.name}`}
                    fill
                    priority
                    sizes="(min-width: 768px) 288px, 256px"
                    className="object-cover object-center"
                  />
                </div>
              ) : (
                <div className="placeholder mx-auto flex aspect-square w-64 flex-col items-center justify-center gap-2 rounded-full p-6 text-center sm:w-72">
                  <span
                    className="display text-5xl text-line-strong"
                    aria-hidden
                  >
                    MZK
                  </span>

                  <span className="text-sm text-muted">
                    Portrait placeholder
                  </span>

                  <span className="text-xs text-muted/80">
                    Add public/images/portrait.jpg to replace this panel
                  </span>
                </div>
              )}

              <figcaption className="mt-3 text-center text-xs text-muted">
                {profile.name}, Lahore
              </figcaption>
            </figure>
          </div>
        </div>
      </div>

      {/* The oversized wordmark is cropped on purpose: it is the page's one loud move. */}
      <div
        aria-hidden
        className="mx-auto mt-10 max-w-6xl px-5 sm:px-8 md:mt-14"
      >
        <div
          className="wordmark display select-none overflow-hidden whitespace-nowrap font-extrabold text-fg"
          style={{
            fontSize: "clamp(6.5rem, 44vw, 30rem)",
            lineHeight: 0.8,
            height: "0.6em",
            letterSpacing: "-0.055em",
            marginLeft: "-0.04em",
          }}
        >
          MZK
        </div>
      </div>
    </section>
  );
}
