import { Heart } from "lucide-react";

export function Donate() {
  return (
    <section className="mb-10">
      <div className="overflow-hidden rounded-2xl bg-[var(--surface)] shadow-sm ring-1 ring-black/5">
        <div className="bg-gradient-to-r from-[var(--brand)] to-[var(--brand-dark)] px-8 py-12 text-center">
          <Heart size={32} className="mx-auto mb-3 text-white/80" />
          <h2 className="text-3xl font-bold text-white">Donate to ICQC</h2>
          <p className="mx-auto mt-2 max-w-md text-white/70">
            Your generous contributions support community programs, education,
            and masjid services.
          </p>
          <a
            href="https://services.madinaapps.com/donation/clients/ICQC"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center gap-2 rounded-md bg-white px-6 py-2.5 text-sm font-bold text-[var(--brand)] transition-colors hover:bg-gray-50"
          >
            Donate Now
            <Heart size={14} />
          </a>
        </div>
      </div>
    </section>
  );
}
