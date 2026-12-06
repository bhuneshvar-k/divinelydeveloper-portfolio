import { profile } from "@/lib/data";

const NAV = [
  { label: "Ask", href: "#ask", hideOnMobile: false },
  { label: "Work", href: "#work", hideOnMobile: true },
  { label: "Experience", href: "#experience", hideOnMobile: true },
  { label: "Skills", href: "#skills", hideOnMobile: true },
  { label: "Contact", href: "#contact", hideOnMobile: false },
];

export function Header() {
  return (
    <header className="sticky top-0 z-20 border-b border-line bg-bg/80 backdrop-blur">
      <div className="mx-auto flex h-14 max-w-5xl items-center justify-between px-5">
        <a href="#top" className="font-mono text-sm font-medium">
          {profile.name}
          <span className="text-accent">.</span>
        </a>
        <nav aria-label="Primary" className="flex gap-5 text-sm text-muted">
          {NAV.map((item) => (
            <a key={item.href} href={item.href} className={`transition-colors hover:text-text ${item.hideOnMobile ? "hidden sm:inline" : ""}`}>
              {item.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
