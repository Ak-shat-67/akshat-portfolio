import Link from "next/link";
import { siteConfig } from "@/data/site";
import { BrandLogo } from "@/components/BrandLogo";
import { SocialTooltipButtons } from "@/components/SocialTooltipButtons";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#0d0d0d]">
      <div className="mx-auto flex max-w-[1440px] flex-col gap-10 px-5 pt-16 pb-12 sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-10">
        <div className="flex flex-col gap-2">
          <Link href="/#top" className="transition-opacity hover:opacity-90">
            <BrandLogo />
          </Link>
          <p className="text-sm text-muted">
            {siteConfig.role} · {siteConfig.qualification}
          </p>
        </div>

        <SocialTooltipButtons />
      </div>

      <div className="border-t border-white/[0.08]">
        <div className="mx-auto flex max-w-[1440px] flex-col items-start justify-between gap-2 px-5 py-5 text-xs text-muted sm:flex-row sm:items-center sm:px-8 lg:px-10">
          <p>{siteConfig.copyright}</p>
          <p className="font-mono-index">{siteConfig.location}</p>
        </div>
      </div>
    </footer>
  );
}
