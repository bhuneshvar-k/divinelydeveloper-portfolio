import { profile } from "@/lib/data";
import { Reveal } from "./reveal";
import { Section } from "./section";

export function Contact() {
  return (
    <Section id="contact" eyebrow="Contact" title="Let's talk about what you are building.">
      <Reveal>
        <a
          href={`mailto:${profile.email}`}
          className="break-all text-2xl font-medium text-accent underline-offset-8 hover:underline md:text-4xl"
        >
          {profile.email}
        </a>
        <ul className="mt-8 flex flex-wrap gap-4 text-sm">
          {profile.links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-line px-4 py-2 transition-colors hover:border-muted"
              >
                {link.label} ↗
              </a>
            </li>
          ))}
        </ul>
      </Reveal>
    </Section>
  );
}
