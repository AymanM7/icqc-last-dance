"use client";

import { useState } from "react";
import Image from "next/image";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { PageBanner } from "@/components/layout/PageBanner";

const galleryImages = [
  {
    src: "https://images.unsplash.com/photo-1564769625905-50e93615e769?w=800&q=80",
    alt: "ICQC Masjid Exterior",
    category: "Masjid",
  },
  {
    src: "https://images.unsplash.com/photo-1591604129939-f1efa4d9f7fa?w=800&q=80",
    alt: "Prayer Hall",
    category: "Prayer",
  },
  {
    src: "https://images.unsplash.com/photo-1545167496-5a44c1d4083a?w=800&q=80",
    alt: "Community Gathering",
    category: "Community",
  },
  {
    src: "https://images.unsplash.com/photo-1542816417-0983c9c9ad53?w=800&q=80",
    alt: "Quran Study Circle",
    category: "Education",
  },
  {
    src: "https://images.unsplash.com/photo-1585036156171-384164a8c675?w=800&q=80",
    alt: "Islamic Calligraphy",
    category: "Art",
  },
  {
    src: "https://images.unsplash.com/photo-1519817650390-64a93db51149?w=800&q=80",
    alt: "Evening Prayer",
    category: "Prayer",
  },
  {
    src: "https://images.unsplash.com/photo-1597075687490-8f673c6c17f6?w=800&q=80",
    alt: "Ramadan Decorations",
    category: "Events",
  },
  {
    src: "https://images.unsplash.com/photo-1466442929976-97f336a657be?w=800&q=80",
    alt: "Masjid Architecture",
    category: "Masjid",
  },
  {
    src: "https://images.unsplash.com/photo-1604594849809-dfedbc827105?w=800&q=80",
    alt: "Community Iftar",
    category: "Events",
  },
];

const categories = ["All", ...Array.from(new Set(galleryImages.map((img) => img.category)))];

export default function GalleryPage() {
  const [filter, setFilter] = useState("All");
  const [lightbox, setLightbox] = useState<number | null>(null);

  const filtered = filter === "All" ? galleryImages : galleryImages.filter((img) => img.category === filter);

  const closeLightbox = () => setLightbox(null);
  const prevImage = () => {
    if (lightbox === null) return;
    setLightbox(lightbox === 0 ? filtered.length - 1 : lightbox - 1);
  };
  const nextImage = () => {
    if (lightbox === null) return;
    setLightbox((lightbox + 1) % filtered.length);
  };

  return (
    <>
      {lightbox !== null && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4" onClick={closeLightbox}>
          <button onClick={closeLightbox} className="absolute right-4 top-4 text-white/70 hover:text-white">
            <X size={28} />
          </button>
          <button
            onClick={(e) => { e.stopPropagation(); prevImage(); }}
            className="absolute left-4 top-1/2 -translate-y-1/2 rounded-full bg-white/10 p-2 text-white transition-colors hover:bg-white/20"
          >
            <ChevronLeft size={24} />
          </button>
          <div className="relative max-h-[80vh] max-w-[90vw]" onClick={(e) => e.stopPropagation()}>
            <Image
              src={filtered[lightbox].src}
              alt={filtered[lightbox].alt}
              width={1200}
              height={800}
              className="max-h-[80vh] rounded-lg object-contain"
            />
            <p className="mt-3 text-center text-sm text-white/70">{filtered[lightbox].alt}</p>
          </div>
          <button
            onClick={(e) => { e.stopPropagation(); nextImage(); }}
            className="absolute right-4 top-1/2 -translate-y-1/2 rounded-full bg-white/10 p-2 text-white transition-colors hover:bg-white/20"
          >
            <ChevronRight size={24} />
          </button>
        </div>
      )}

      <PageBanner
        title="Gallery"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Gallery", href: "/gallery" },
        ]}
      />

      <main className="mx-auto max-w-6xl px-4 py-10 sm:px-5 sm:py-14">
        <div className="mb-8 flex flex-wrap items-center justify-center gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
                filter === cat
                  ? "bg-[var(--brand)] text-white"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((img, i) => (
            <button
              key={img.src}
              onClick={() => setLightbox(i)}
              className="group relative aspect-[4/3] overflow-hidden rounded-2xl ring-1 ring-black/5"
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                className="object-cover transition-transform duration-300 group-hover:scale-105"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
              <div className="absolute bottom-0 left-0 right-0 translate-y-2 p-4 opacity-0 transition-all group-hover:translate-y-0 group-hover:opacity-100">
                <p className="text-sm font-semibold text-white">{img.alt}</p>
                <span className="mt-1 inline-block rounded-full bg-white/20 px-2 py-0.5 text-[10px] font-medium text-white">
                  {img.category}
                </span>
              </div>
            </button>
          ))}
        </div>
      </main>
    </>
  );
}
