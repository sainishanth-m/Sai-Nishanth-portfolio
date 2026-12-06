import Link from "next/link";
import {
  GithubLogo,
  InstagramLogo,
  LinkedinLogo,
  EnvelopeSimple,
} from "@phosphor-icons/react/dist/ssr";
import { Container } from "@/components/container";
import { siteConfig } from "@/config/meta";
import { socialLinks } from "@/config/hero";
import { GitHubButton } from "@/components/ui/github-button";
import { LinkPreview } from "@/components/link-preview";
import { LeetCodeIcon } from "@/components/ui/leetcode-icon";

const iconMap = {
  github: GithubLogo,
  leetcode: LeetCodeIcon,
  linkedin: LinkedinLogo,
  instagram: InstagramLogo,
  mail: EnvelopeSimple,
};

export function SiteFooter() {
  const externalSocials = socialLinks.filter(
    (link) => link.icon !== "resume" && link.icon !== "github"
  );

  return (
    <footer className="border-t border-border/60">
      <Container className="flex flex-col items-center gap-6 py-8 sm:flex-row sm:items-center sm:justify-between">
        <div className="text-center font-mono text-sm text-secondary sm:text-left">
          <p>© {new Date().getFullYear()} {siteConfig.name}</p>
          <p className="mt-1">Built with love, late nights, coffee</p>
        </div>

        <div className="flex flex-col items-center gap-4 sm:flex-row sm:gap-6">
          <GitHubButton />

          <div className="flex items-center gap-2">
            {externalSocials.map((link) => {
              const Icon = iconMap[link.icon as keyof typeof iconMap] ?? EnvelopeSimple;
              const isWebUrl = link.href.startsWith("http");
              const external = isWebUrl || link.href.startsWith("mailto:");

              if (isWebUrl) {
                const previewImage =
                  "previewImage" in link ? link.previewImage : undefined;
                return (
                  <LinkPreview
                    key={link.name}
                    url={link.href}
                    underline={false}
                    isStatic={Boolean(previewImage)}
                    imageSrc={previewImage}
                    className="flex size-9 items-center justify-center rounded-lg border border-border text-secondary transition-colors hover:bg-muted hover:text-foreground"
                  >
                    <Icon className="size-5" aria-label={link.name} />
                  </LinkPreview>
                );
              }

              return (
                <Link
                  key={link.name}
                  href={link.href}
                  target={external ? "_blank" : undefined}
                  rel={external ? "noopener noreferrer" : undefined}
                  aria-label={link.name}
                  className="flex size-9 items-center justify-center rounded-lg border border-border text-secondary transition-colors hover:bg-muted hover:text-foreground"
                >
                  <Icon className="size-5" />
                </Link>
              );
            })}
          </div>
        </div>
      </Container>
    </footer>
  );
}
