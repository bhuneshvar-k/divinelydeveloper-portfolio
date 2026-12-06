import { Briefcase, Database, FolderOpen, House, Mail, Wrench, type LucideIcon } from "lucide-react";
import type { ComponentType } from "react";
import { AskPanel } from "@/components/ask-console";
import { ContactApp } from "@/components/apps/contact-app";
import { ExperienceApp } from "@/components/apps/experience-app";
import { HomeApp } from "@/components/apps/home-app";
import { ProjectsApp } from "@/components/apps/projects-app";
import { SkillsApp } from "@/components/apps/skills-app";
import type { AppId } from "./windows";

export interface AppDefinition {
  id: AppId;
  title: string;
  icon: LucideIcon;
  /** Tailwind gradient classes for the dock tile. */
  tile: string;
  width: number;
  height: number;
  /** Offset from the centred position, in px. */
  offsetX: number;
  offsetY: number;
  Content: ComponentType;
}

const AskContent = () => (
  <div className="p-5">
    <AskPanel autoFocus showIntro={false} />
  </div>
);

export const APPS: AppDefinition[] = [
  { id: "home", title: "Home", icon: House, tile: "from-slate-500 to-slate-700", width: 520, height: 520, offsetX: -330, offsetY: 0, Content: HomeApp },
  { id: "ask", title: "Ask my database", icon: Database, tile: "from-emerald-400 to-teal-600", width: 700, height: 560, offsetX: 150, offsetY: 24, Content: AskContent },
  { id: "projects", title: "Projects", icon: FolderOpen, tile: "from-sky-400 to-blue-600", width: 680, height: 500, offsetX: 60, offsetY: 40, Content: ProjectsApp },
  { id: "experience", title: "Experience", icon: Briefcase, tile: "from-amber-400 to-orange-600", width: 600, height: 520, offsetX: -40, offsetY: 30, Content: ExperienceApp },
  { id: "skills", title: "Skills", icon: Wrench, tile: "from-fuchsia-400 to-purple-600", width: 560, height: 540, offsetX: 90, offsetY: 20, Content: SkillsApp },
  { id: "contact", title: "Mail", icon: Mail, tile: "from-rose-400 to-red-600", width: 520, height: 400, offsetX: 0, offsetY: 60, Content: ContactApp },
];

export const APP_BY_ID = Object.fromEntries(APPS.map((app) => [app.id, app])) as Record<AppId, AppDefinition>;
