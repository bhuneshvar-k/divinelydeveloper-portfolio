import { AskConsole } from "@/components/ask-console";
import { Contact } from "@/components/contact";
import { Experience } from "@/components/experience";
import { Header } from "@/components/header";
import { Hero } from "@/components/hero";
import { Projects } from "@/components/projects";
import { ResponsiveShell } from "@/components/os/responsive-shell";
import { Skills } from "@/components/skills";
import { profile, SITE_URL } from "@/lib/data";

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: "Full-stack engineer",
  url: SITE_URL,
  worksFor: { "@type": "Organization", name: "GoComet" },
  sameAs: profile.links.map((link) => link.href),
};

export default function Home() {
  return (
    <ResponsiveShell
      stacked={
        <>
          <Header />
          <main className="mx-auto max-w-5xl px-5">
            <Hero />
            <AskConsole />
            <Projects />
            <Experience />
            <Skills />
            <Contact />
          </main>
          <footer className="mx-auto max-w-5xl border-t border-line px-5 py-8 font-mono text-xs text-muted">
            © {new Date().getFullYear()} {profile.name}. Built with Next.js.
          </footer>
          <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c") }} />
        </>
      }
    />
  );
}
