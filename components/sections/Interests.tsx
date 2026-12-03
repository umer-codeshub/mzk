import { profile } from "@/data/profile";
import { Section } from "@/components/ui/Section";

export function Interests() {
  return (
    <Section
      id="interests"
      title="Learning and Interests"
      note="Areas I'm studying and curious about, not claims of expertise."
    >
      <ul className="grid sm:grid-cols-2 lg:grid-cols-3">
        {profile.interests.map((item) => (
          <li
            key={item}
            className="display border-t border-line py-5 pr-6 text-xl leading-snug sm:text-[1.4rem]"
          >
            {item}
          </li>
        ))}
      </ul>
    </Section>
  );
}
