import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function SectionHeader({
  title,
  intro,
  id,
  as: Tag = "h2",
  className,
}: {
  title: string;
  intro?: ReactNode;
  id?: string;
  as?: "h1" | "h2";
  className?: string;
}) {
  return (
    <div className={cn("mb-10 max-w-2xl", className)}>
      <Tag
        id={id}
        className={cn(
          "font-display font-extrabold tracking-tight text-ink",
          Tag === "h1" ? "text-4xl sm:text-5xl" : "text-3xl sm:text-4xl",
        )}
      >
        {title}
      </Tag>
      {intro ? <p className="mt-4 text-lg text-soft">{intro}</p> : null}
    </div>
  );
}
