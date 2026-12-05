"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CaretLeft, CaretRight } from "@phosphor-icons/react";
import { Container } from "@/components/container";
import {
  favouriteMovies,
  favouriteSeries,
  type Favourite,
} from "@/config/favourites";
import { cn } from "@/lib/utils";

const items: Favourite[] = [...favouriteMovies, ...favouriteSeries];

function FavouritePoster({ title, cover }: { title: string; cover: string }) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className="flex size-full items-center justify-center bg-muted p-3 text-center">
        <span className="text-xs font-medium text-secondary">{title}</span>
      </div>
    );
  }

  return (
    <Image
      src={cover}
      alt={title}
      fill
      sizes="(max-width: 640px) 154px, 168px"
      className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
      onError={() => setFailed(true)}
    />
  );
}

export function BeyondCodeFavourites() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const isDraggingRef = useRef(false);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [thumbWidthPct, setThumbWidthPct] = useState(25);

  const updateScrollState = () => {
    const el = scrollRef.current;
    if (!el) return;
    const maxScroll = el.scrollWidth - el.clientWidth;
    setCanScrollLeft(el.scrollLeft > 4);
    setCanScrollRight(maxScroll - el.scrollLeft > 4);
    setScrollProgress(maxScroll > 0 ? el.scrollLeft / maxScroll : 0);
    if (el.scrollWidth > 0) {
      setThumbWidthPct(
        Math.min(100, Math.max(15, (el.clientWidth / el.scrollWidth) * 100)),
      );
    }
  };

  useEffect(() => {
    updateScrollState();
    window.addEventListener("resize", updateScrollState);
    return () => window.removeEventListener("resize", updateScrollState);
  }, []);

  const scrollByAmount = (direction: "left" | "right") => {
    const el = scrollRef.current;
    if (!el) return;
    const step = Math.max(240, el.clientWidth * 0.75);
    el.scrollBy({
      left: direction === "left" ? -step : step,
      behavior: "smooth",
    });
  };

  const scrubToClientX = (clientX: number) => {
    const el = scrollRef.current;
    const track = trackRef.current;
    if (!el || !track) return;
    const rect = track.getBoundingClientRect();
    const maxScroll = el.scrollWidth - el.clientWidth;
    if (rect.width <= 0 || maxScroll <= 0) return;

    const thumbPx = (thumbWidthPct / 100) * rect.width;
    const usableWidth = Math.max(1, rect.width - thumbPx);
    const ratio = Math.min(
      1,
      Math.max(0, (clientX - rect.left - thumbPx / 2) / usableWidth),
    );
    el.scrollLeft = ratio * maxScroll;
  };

  return (
    <Container>
      <div className="animate-in-up-on-view">
        {/* Eyebrow + Header */}
        <div className="mb-5 flex items-end justify-between gap-4">
          <div>
            <div className="mb-1.5 flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.18em] text-secondary">
              <span className="inline-flex size-2.5 items-center justify-center rounded-full bg-foreground/15">
                <span className="size-1.5 rounded-full bg-foreground/70" />
              </span>
              <span>Beyond the Code</span>
            </div>
            <h2 className="text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
              My Favourites
            </h2>
          </div>

          <Link
            href="/favourites"
            className="group inline-flex items-center gap-1 text-sm font-medium text-secondary transition-colors hover:text-foreground"
          >
            <span>View all</span>
            <ArrowRight className="size-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
          </Link>
        </div>

        {/* Horizontal Cards Row */}
        <div
          ref={scrollRef}
          onScroll={updateScrollState}
          className="-mx-1 flex gap-3.5 overflow-x-auto px-1 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {items.map((item) => {
            const meta = [item.year, item.kind].filter(Boolean).join(" · ");
            return (
              <Link
                key={item.title}
                href="/favourites"
                className="group w-[154px] shrink-0 overflow-hidden rounded-xl border border-border/80 bg-card/30 transition-all duration-300 hover:-translate-y-0.5 hover:border-foreground/25 sm:w-[168px]"
              >
                <div className="relative aspect-[2/3] w-full overflow-hidden bg-muted">
                  <FavouritePoster title={item.title} cover={item.cover} />
                </div>
                <div className="p-3">
                  <p className="truncate text-sm font-medium text-foreground">
                    {item.title}
                  </p>
                  {meta && (
                    <p className="mt-0.5 text-xs text-secondary">{meta}</p>
                  )}
                </div>
              </Link>
            );
          })}
        </div>

        {/* Bottom Scroll Indicator & Controls */}
        <div className="mt-3 flex items-center gap-3">
          <button
            type="button"
            onClick={() => scrollByAmount("left")}
            disabled={!canScrollLeft}
            aria-label="Scroll favourites left"
            className={cn(
              "flex size-6 shrink-0 items-center justify-center rounded-md text-secondary transition-colors hover:bg-muted hover:text-foreground disabled:pointer-events-none disabled:opacity-30",
            )}
          >
            <CaretLeft className="size-3.5" weight="bold" />
          </button>

          <div
            ref={trackRef}
            onPointerDown={(e) => {
              isDraggingRef.current = true;
              e.currentTarget.setPointerCapture(e.pointerId);
              scrubToClientX(e.clientX);
            }}
            onPointerMove={(e) => {
              if (!isDraggingRef.current) return;
              scrubToClientX(e.clientX);
            }}
            onPointerUp={(e) => {
              isDraggingRef.current = false;
              e.currentTarget.releasePointerCapture(e.pointerId);
            }}
            onPointerCancel={() => {
              isDraggingRef.current = false;
            }}
            className="relative h-4 flex-1 cursor-pointer touch-none select-none"
          >
            <div
              className="absolute top-1/2 h-1.5 -translate-y-1/2 cursor-grab rounded-full bg-foreground/30 transition-colors hover:bg-foreground/45 active:cursor-grabbing active:bg-foreground/55"
              style={{
                width: `${thumbWidthPct}%`,
                left: `${scrollProgress * (100 - thumbWidthPct)}%`,
              }}
            />
          </div>

          <button
            type="button"
            onClick={() => scrollByAmount("right")}
            disabled={!canScrollRight}
            aria-label="Scroll favourites right"
            className={cn(
              "flex size-6 shrink-0 items-center justify-center rounded-md text-secondary transition-colors hover:bg-muted hover:text-foreground disabled:pointer-events-none disabled:opacity-30",
            )}
          >
            <CaretRight className="size-3.5" weight="bold" />
          </button>
        </div>
      </div>
    </Container>
  );
}
