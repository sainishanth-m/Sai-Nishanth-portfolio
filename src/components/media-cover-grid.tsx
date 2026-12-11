import { MediaCoverCard } from "@/components/media-cover-card";
import { cn } from "@/lib/utils";

export function MediaCoverGrid<
  T extends { title: string; cover: string; author?: string; subtitle?: string },
>({
  items,
  getSubtitle,
  variant = "glass",
  className,
}: {
  items: T[];
  getSubtitle?: (item: T) => string | undefined;
  variant?: "glass" | "poster";
  className?: string;
}) {
  return (
    <div
      className={cn(
        "grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4 lg:gap-6",
        className,
      )}
    >
      {items.map((item) => (
        <MediaCoverCard
          key={item.title}
          title={item.title}
          subtitle={getSubtitle?.(item) ?? item.subtitle ?? item.author}
          cover={item.cover}
          variant={variant}
        />
      ))}
    </div>
  );
}
