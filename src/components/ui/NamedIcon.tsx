import type { ComponentType } from "react";
import {
  Bot, CalendarDays, ClipboardList, CodeXml, Database, FlaskConical, Languages, Layers, Megaphone, PanelsTopLeft,
  Plug, RefreshCw, Rocket, Server, ShoppingCart, Smartphone, TrendingUp, Truck, Users, Wrench,
} from "lucide-react";
import { SiApollographql, SiExpo, SiGraphql, SiReact, SiSqlite, SiTypescript } from "react-icons/si";

const icons: Record<string, ComponentType<{ className?: string; "aria-hidden"?: boolean }>> = {
  // Areas of work
  "Frontend Development": PanelsTopLeft,
  "API Integration": Plug,
  "Cross-platform Applications": Layers,
  "Testing and Maintenance": FlaskConical,
  "Application Releases": Rocket,
  // Skill groups
  Languages: CodeXml,
  Frontend: PanelsTopLeft,
  "Backend & APIs": Server,
  "State & Data Fetching": RefreshCw,
  Databases: Database,
  "Mobile Development": Smartphone,
  Tools: Wrench,
  "AI Development Tools": Bot,
  "Spoken Languages": Languages,
  // Business modules
  HR: Users,
  Sales: TrendingUp,
  Purchase: ShoppingCart,
  Orders: ClipboardList,
  "Supply Chain": Truck,
  // Activities
  "Vice President": Users,
  "Event Organizer": CalendarDays,
  Coordinator: Megaphone,
  // Technology
  "React Native": SiReact,
  Expo: SiExpo,
  TypeScript: SiTypescript,
  GraphQL: SiGraphql,
  "Apollo Client": SiApollographql,
  SQLite: SiSqlite,
};

/** Decorative icon for a known label; renders nothing for labels without one. */
export default function NamedIcon({ name, className = "size-4" }: { name: string; className?: string }) {
  const Icon = icons[name];
  return Icon ? <Icon className={`shrink-0 ${className}`} aria-hidden /> : null;
}
