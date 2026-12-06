import { Briefcase, Database, FolderOpen, House, LayoutGrid, Mail, UserRound, Wrench, type LucideIcon } from "lucide-react";
import type { ComponentType } from "react";
import { AboutApp } from "@/components/apps/about-app";
import { ApplicationsApp } from "@/components/apps/applications-app";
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
  /** Flat, muted tile colours shared by the dock and the launcher. */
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

const IVORY = "bg-[#e7e2d7] text-[#191816]";
const GREIGE = "bg-[#b8b1a5] text-[#191816]";
const CHAMPAGNE = "bg-[#c5b79e] text-[#191816]";
const NOIR = "bg-[#25231f] text-[#c5b79e]";

export const APPS: AppDefinition[] = [
  { id: "home", title: "Home", icon: House, tile: CHAMPAGNE, width: 540, height: 520, offsetX: -390, offsetY: 0, Content: HomeApp },
  { id: "about", title: "About me", icon: UserRound, tile: IVORY, width: 720, height: 460, offsetX: 20, offsetY: 30, Content: AboutApp },
  { id: "ask", title: "Ask my database", icon: Database, tile: NOIR, width: 660, height: 540, offsetX: 230, offsetY: 24, Content: AskContent },
  { id: "projects", title: "Projects", icon: FolderOpen, tile: GREIGE, width: 680, height: 500, offsetX: 60, offsetY: 40, Content: ProjectsApp },
  { id: "experience", title: "Experience", icon: Briefcase, tile: IVORY, width: 600, height: 520, offsetX: -40, offsetY: 30, Content: ExperienceApp },
  { id: "skills", title: "Skills", icon: Wrench, tile: GREIGE, width: 560, height: 540, offsetX: 90, offsetY: 20, Content: SkillsApp },
  { id: "contact", title: "Mail", icon: Mail, tile: IVORY, width: 520, height: 400, offsetX: 0, offsetY: 60, Content: ContactApp },
  { id: "apps", title: "Applications", icon: LayoutGrid, tile: NOIR, width: 560, height: 360, offsetX: 40, offsetY: 50, Content: ApplicationsApp },
];

export const APP_BY_ID = Object.fromEntries(APPS.map((app) => [app.id, app])) as Record<AppId, AppDefinition>;
