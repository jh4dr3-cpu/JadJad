// [AO-CHANGE] 2025-06-07 - Footer con copyright y redes

import Link from "next/link";
import { siteName, socialLinks } from "@/lib/site";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-auto border-t border-stone-200 bg-stone-900 text-stone-300">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-8 sm:flex-row sm:px-6">
        <p className="text-sm">
          &copy; {year} {siteName}
        </p>
        <div className="flex items-center gap-6 text-sm">
          <Link href={socialLinks.facebook} className="transition-colors hover:text-white">
            Facebook
          </Link>
          <Link href={socialLinks.twitter} className="transition-colors hover:text-white">
            Twitter
          </Link>
          <Link href={socialLinks.linkedin} className="transition-colors hover:text-white">
            LinkedIn
          </Link>
        </div>
      </div>
    </footer>
  );
}
