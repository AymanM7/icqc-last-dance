import Image from "next/image";
import { MapPin, Youtube, Facebook, Play, Mail } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-gray-200 bg-[#1f2937] text-white">
      <div className="mx-auto grid max-w-7xl gap-8 px-5 py-10 md:grid-cols-3">
        <div>
          <a href="https://icqcmasjid.org/" target="_blank" rel="noopener noreferrer">
            <Image
              src="https://icqcmasjid.org/wp-content/uploads/2021/11/ICQC_Logo_White.png"
              alt="ICQC White Logo"
              width={320}
              height={120}
              className="h-14 w-auto"
            />
          </a>
          <p className="mt-3 text-sm leading-relaxed text-gray-300">
            ICQC is a 501(c)(3) nonprofit organization which has been serving the Frisco,
            Plano, Allen, and McKinney Communities since 2018.
          </p>
        </div>

        <div>
          <p className="mb-3 text-xs font-bold uppercase tracking-wider text-gray-400">
            Quick Links
          </p>
          <ul className="space-y-2">
            {[
              { label: "About ICQC", href: "https://icqcmasjid.org/about-icqc/" },
              { label: "Events", href: "https://icqcmasjid.org/events/" },
              { label: "Education", href: "https://icqcmasjid.org/education/" },
              { label: "Forms", href: "https://icqcmasjid.org/forms/" },
            ].map((l) => (
              <li key={l.label}>
                <a
                  href={l.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-gray-300 transition-colors hover:text-amber-300"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-6">
            <p className="mb-2 text-xs font-bold uppercase tracking-wider text-gray-400">
              Subscribe
            </p>
            <div className="flex gap-2">
              <input
                type="email"
                placeholder="Email address"
                className="w-full rounded-md border border-gray-600 bg-gray-800 px-3 py-2 text-sm text-white placeholder-gray-500 focus:border-amber-400 focus:outline-none"
              />
              <button className="shrink-0 rounded-md bg-[var(--brand)] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[var(--brand-dark)]">
                Go
              </button>
            </div>
          </div>
        </div>

        <div>
          <p className="mb-3 text-xs font-bold uppercase tracking-wider text-gray-400">
            Information
          </p>
          <p className="flex items-start gap-2 text-sm text-gray-300">
            <MapPin size={14} className="mt-0.5 shrink-0 text-amber-300" />
            14800 Lebanon Rd<br />Frisco TX 75035
          </p>
          <p className="mt-3 text-xs text-gray-400">TAX ID: 82-4636988</p>
          <div className="mt-5 flex gap-3">
            <a href="https://www.youtube.com/@icqcmasjid" target="_blank" rel="noopener noreferrer" className="text-gray-400 transition-colors hover:text-amber-300">
              <Youtube size={18} />
            </a>
            <a href="https://www.facebook.com/icqcmasjid" target="_blank" rel="noopener noreferrer" className="text-gray-400 transition-colors hover:text-amber-300">
              <Facebook size={18} />
            </a>
            <a href="https://icqcmasjid.org/live/" target="_blank" rel="noopener noreferrer" className="text-gray-400 transition-colors hover:text-amber-300">
              <Play size={18} />
            </a>
            <a href="mailto:it@icqcmasjid.org" className="text-gray-400 transition-colors hover:text-amber-300">
              <Mail size={18} />
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 px-5 py-4">
        <p className="text-center text-xs text-gray-400">
          &copy; {new Date().getFullYear()} Islamic Center of Quad Cities Inc.
          All rights reserved.
        </p>
      </div>
    </footer>
  );
}
