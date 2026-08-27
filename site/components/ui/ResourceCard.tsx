import Link from "next/link";
import { ArrowUpRight, Download } from "lucide-react";
import Badge from "@/components/ui/Badge";
import {
  RESOURCE_STATUS_META,
  RESOURCE_TYPE_META,
  type Resource,
} from "@/lib/resources";

function formatDate(iso?: string): string | null {
  if (!iso) return null;
  const parsed = new Date(iso);
  if (Number.isNaN(parsed.getTime())) return null;
  return parsed.toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

interface ResourceCardProps {
  resource: Resource;
}

export default function ResourceCard({ resource }: ResourceCardProps) {
  const { icon: Icon, label: typeLabel } = RESOURCE_TYPE_META[resource.type];
  const status = RESOURCE_STATUS_META[resource.status];
  const date = formatDate(resource.date);
  const linkTarget = resource.file ?? resource.href;
  const isLinked = status.badge === "teal" && linkTarget.length > 0;
  const isExternal = resource.external || Boolean(resource.file);

  const inner = (
    <>
      <div className="flex items-center justify-between">
        <div className="w-10 h-10 rounded-md border border-teal-600/20 bg-teal-600/5 flex items-center justify-center shrink-0">
          <Icon size={18} className="text-teal-400" aria-hidden="true" />
        </div>
        {isLinked ? (
          resource.file ? (
            <Download
              size={16}
              className="text-gray-500 group-hover:text-teal-400 transition-colors"
              aria-hidden="true"
            />
          ) : (
            <ArrowUpRight
              size={16}
              className="text-gray-500 group-hover:text-teal-400 transition-colors"
              aria-hidden="true"
            />
          )
        ) : (
          <Badge variant={status.badge}>{status.label}</Badge>
        )}
      </div>

      <div className="flex flex-col gap-2">
        <div className="flex items-center gap-2">
          <span className="text-[10px] font-mono uppercase tracking-[0.22em] text-gray-500">
            {typeLabel}
          </span>
          {date && (
            <>
              <span className="text-gray-700" aria-hidden="true">
                ·
              </span>
              <span className="text-[10px] font-mono uppercase tracking-[0.22em] text-gray-500">
                {date}
              </span>
            </>
          )}
        </div>
        <h3 className="text-base font-bold text-white leading-snug">
          {resource.title}
        </h3>
        <p className="text-sm text-gray-500 leading-relaxed">{resource.summary}</p>
        {resource.authors && resource.authors.length > 0 && (
          <p className="text-xs text-gray-600 leading-relaxed">
            {resource.authors.join(", ")}
          </p>
        )}
      </div>

      {resource.tags.length > 0 && (
        <div className="mt-auto flex flex-wrap gap-2 pt-1">
          {resource.tags.map((tag) => (
            <Badge key={tag} variant="neutral">
              {tag}
            </Badge>
          ))}
        </div>
      )}
    </>
  );

  const cardClass =
    "group flex flex-col gap-5 rounded-xl border border-white/[0.06] bg-white/[0.02] p-7 transition-all duration-200";

  if (isLinked) {
    return (
      <Link
        href={linkTarget}
        {...(isExternal
          ? { target: "_blank", rel: "noopener noreferrer" }
          : {})}
        className={`${cardClass} hover:border-teal-600/20 hover:bg-white/[0.04] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500`}
      >
        {inner}
      </Link>
    );
  }

  return <article className={cardClass}>{inner}</article>;
}
