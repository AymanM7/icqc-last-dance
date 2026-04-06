import Link from "next/link";
import { ChevronRight } from "lucide-react";

interface PageBannerProps {
  title: string;
  breadcrumbs?: { label: string; href: string }[];
}

export function PageBanner({ title, breadcrumbs }: PageBannerProps) {
  return (
    <div className="bg-gradient-to-r from-[#1f2937] to-[#374151] px-4 py-10 text-center sm:py-14">
      <h1 className="text-3xl font-bold text-white sm:text-4xl">{title}</h1>
      {breadcrumbs && (
        <nav className="mt-3 flex items-center justify-center gap-1.5 text-sm text-gray-300">
          {breadcrumbs.map((crumb, i) => (
            <span key={crumb.label} className="flex items-center gap-1.5">
              {i > 0 && <ChevronRight size={12} className="text-gray-500" />}
              {i < breadcrumbs.length - 1 ? (
                <Link href={crumb.href} className="transition-colors hover:text-amber-300">
                  {crumb.label}
                </Link>
              ) : (
                <span className="text-amber-300">{crumb.label}</span>
              )}
            </span>
          ))}
        </nav>
      )}
    </div>
  );
}
