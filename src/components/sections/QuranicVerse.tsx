export function QuranicVerse() {
  return (
    <section className="mb-10">
      <div className="rounded-2xl bg-[var(--surface)] px-6 py-10 text-center shadow-sm ring-1 ring-black/5 sm:px-10 sm:py-14">
        <h2 className="mb-6 text-xl font-bold text-[var(--foreground)]">Quranic Verse</h2>
        <blockquote className="mx-auto max-w-2xl">
          <p className="font-serif text-2xl leading-relaxed text-[var(--brand)] md:text-3xl" dir="rtl" lang="ar">
            إِنَّ اللَّهَ وَمَلَائِكَتَهُ يُصَلُّونَ عَلَى النَّبِيِّ ۚ يَا أَيُّهَا الَّذِينَ آمَنُوا صَلُّوا عَلَيْهِ وَسَلِّمُوا تَسْلِيمًا
          </p>
          <p className="mt-4 text-sm italic text-gray-500">
            &ldquo;Indeed, Allah and His angels send blessings upon the Prophet. O you who believe, ask Allah to bless him and grant him peace.&rdquo;
          </p>
          <p className="mt-2 text-xs font-semibold text-gray-400">
            — Surah Al-Ahzab (33:56)
          </p>
        </blockquote>
      </div>
    </section>
  );
}
