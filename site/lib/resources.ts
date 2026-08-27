import type { LucideIcon } from "lucide-react";
import { Cpu, FileText } from "lucide-react";

/**
 * Resource library registry.
 *
 * The Resources page renders entirely from this list. Add an entry here to
 * publish a new item — no page or component changes required. Assets (PDFs,
 * images) live in `public/resources/` and are referenced through
 * `withBasePath("/resources/<file>")`.
 */

export type ResourceType = "tool" | "paper" | "article";

export type ResourceStatus = "live" | "in-development" | "coming-soon";

export interface Resource {
  /** Stable identifier, also used for the eventual `/resources/<slug>` route. */
  slug: string;
  title: string;
  summary: string;
  type: ResourceType;
  tags: string[];
  /** Publication date, ISO `YYYY-MM-DD`. Omit for items without one. */
  date?: string;
  authors?: string[];
  /** Internal route or external URL. Empty string when nothing to link yet. */
  href: string;
  external?: boolean;
  /** Downloadable file path, e.g. `withBasePath("/resources/foo.pdf")`. */
  file?: string;
  status: ResourceStatus;
  featured?: boolean;
}

export const RESOURCE_TYPE_META: Record<
  ResourceType,
  { label: string; icon: LucideIcon }
> = {
  tool: { label: "Tool", icon: Cpu },
  paper: { label: "Paper", icon: FileText },
  article: { label: "Article", icon: FileText },
};

export const RESOURCE_STATUS_META: Record<
  ResourceStatus,
  { label: string; badge: "teal" | "copper" | "neutral" }
> = {
  live: { label: "Available", badge: "teal" },
  "in-development": { label: "In Development", badge: "copper" },
  "coming-soon": { label: "Coming Soon", badge: "copper" },
};

export const resources: Resource[] = [
  {
    slug: "optex",
    title: "Optex",
    summary:
      "Aretex's in-house optical design engine — differentiable ray tracing, PSF/MTF and wavefront analysis, optimization, and tolerancing through a clean Python API. Headless core today, with a GUI-based design environment on the way.",
    type: "tool",
    tags: ["Optics", "Simulation", "Python", "Differentiable"],
    href: "",
    status: "in-development",
    featured: true,
  },
];
