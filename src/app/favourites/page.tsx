import { Container } from "@/components/container";
import { MediaCoverGrid } from "@/components/media-cover-grid";
import { favouriteMovies, favouriteSeries } from "@/config/favourites";
import { siteConfig } from "@/config/meta";
import { createPageMetadata, pageTitle } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: pageTitle("Favourites"),
  description:
    `Movies and series ${siteConfig.name} has enjoyed and connected with.`,
  path: "/favourites",
});

export default function FavouritesPage() {
  return (
    <div className="pb-16 pt-8">
      <Container className="space-y-12">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Favourites</h1>
          <p className="mt-3 max-w-xl text-secondary">
            Stories I&apos;ve enjoyed and connected with, across movies and series. Some
            inspired me, some made me think, and some I just genuinely loved watching.
          </p>
        </div>

        <div className="space-y-4">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-secondary">
            Movies
          </h2>
          <MediaCoverGrid
            items={favouriteMovies}
            variant="poster"
            getSubtitle={(item) =>
              [item.year, item.kind].filter(Boolean).join(" · ") || undefined
            }
          />
        </div>

        <div className="space-y-4">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-secondary">
            Series
          </h2>
          <MediaCoverGrid
            items={favouriteSeries}
            variant="poster"
            getSubtitle={(item) =>
              [item.year, item.kind].filter(Boolean).join(" · ") || undefined
            }
          />
        </div>
      </Container>
    </div>
  );
}
