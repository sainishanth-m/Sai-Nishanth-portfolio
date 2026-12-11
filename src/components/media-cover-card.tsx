"use client";

import Image from "next/image";
import { useState } from "react";
import { LiquidGlassCard } from "@/components/ui/liquid-glass";
import { cn } from "@/lib/utils";

export function MediaCoverCard({
  title,
  subtitle,
  cover,
  variant = "glass",
  className,
}: {
  title: string;
  subtitle?: string;
  cover: string;
  variant?: "glass" | "poster";
  className?: string;
}) {
  const [failed, setFailed] = useState(false);

  const inner = (
    <>
      {!failed ? (
        <Image
          src={cover}
          alt={title}
          fill
          sizes="(max-width: 640px) 46vw, (max-width: 1024px) 28vw, 220px"
          className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
          onError={() => setFailed(true)}
        />
      ) : (
        <div className="flex size-full items-center justify-center bg-muted p-4 text-center">
          <span className="text-xs font-medium text-secondary">{title}</span>
        </div>
      )}

      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        aria-hidden
      />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 p-3.5 opacity-0 transition-opacity duration-300 group-hover:opacity-100 sm:p-4">
        <p className="text-sm font-semibold leading-tight text-white">{title}</p>
        {subtitle && (
          <p className="mt-0.5 text-xs leading-snug text-white/75">{subtitle}</p>
        )}
      </div>
    </>
  );

  if (variant === "poster") {
    return (
      <div
        className={cn(
          "group relative aspect-[2/3] overflow-hidden rounded-lg border border-foreground/15 bg-muted shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-foreground/30 hover:shadow-md",
          className,
        )}
      >
        {inner}
      </div>
    );
  }

  return (
    <LiquidGlassCard
      glowIntensity="sm"
      shadowIntensity="sm"
      borderRadius="20px"
      blurIntensity="sm"
      className={cn(
        "group relative aspect-[2/3]",
        className,
      )}
    >
      {inner}
    </LiquidGlassCard>
  );
}
