import { Youtube, Facebook, Mail } from "lucide-react";

export function TopBar() {
  return (
    <div className="border-b border-black/10 bg-[var(--brand)]/95">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-2 text-xs text-white sm:px-5">
        <div className="hidden items-center gap-3 sm:flex">
          <a href="https://www.youtube.com/@icqcmasjid" target="_blank" rel="noopener noreferrer" className="hover:text-white/80">
            <Youtube size={14} />
          </a>
          <a href="https://www.facebook.com/icqcmasjid" target="_blank" rel="noopener noreferrer" className="hover:text-white/80">
            <Facebook size={14} />
          </a>
          <a href="mailto:it@icqcmasjid.org" className="hover:text-white/80">
            <Mail size={14} />
          </a>
        </div>
        <div className="ml-auto flex items-center gap-2">
          <a
            href="https://my.icqcmasjid.org/"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded border border-white/70 px-2.5 py-1 text-[11px] font-semibold text-white transition-colors hover:bg-white hover:text-[var(--brand)]"
          >
            Member
          </a>
          <a
            href="https://services.madinaapps.com/donation/clients/ICQC"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded bg-white px-2.5 py-1 text-[11px] font-semibold text-[var(--brand)] transition-colors hover:bg-white/90"
          >
            Donate
          </a>
        </div>
      </div>
    </div>
  );
}
