import { PageBanner } from "@/components/layout/PageBanner";

export const metadata = { title: "Duas | Islamic Center of Quad Cities" };

const duroodList = [
  { arabic: "اللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ", transliteration: "Allāhumma ṣalli ʿalā Muḥammad", translation: "O Allah, send blessings upon Muhammad." },
  { arabic: "اللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ", transliteration: "Allāhumma ṣalli ʿalā Muḥammad wa ʿalā āli Muḥammad", translation: "O Allah, send blessings upon Muhammad and the family of Muhammad." },
  { arabic: "اللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ كَمَا صَلَّيْتَ عَلَى إِبْرَاهِيمَ وَعَلَى آلِ إِبْرَاهِيمَ إِنَّكَ حَمِيدٌ مَجِيدٌ", transliteration: "Allāhumma ṣalli ʿalā Muḥammad wa ʿalā āli Muḥammad, kamā ṣallayta ʿalā Ibrāhīm wa ʿalā āli Ibrāhīm, innaka ḥamīdun majīd", translation: "O Allah, send blessings upon Muhammad and the family of Muhammad, as You sent blessings upon Ibrahim and the family of Ibrahim. Indeed, You are Praiseworthy, Glorious." },
  { arabic: "اللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ وَبَارِكْ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ كَمَا بَارَكْتَ عَلَى إِبْرَاهِيمَ وَعَلَى آلِ إِبْرَاهِيمَ إِنَّكَ حَمِيدٌ مَجِيدٌ", transliteration: "Allāhumma ṣalli ʿalā Muḥammad wa ʿalā āli Muḥammad wa bārik ʿalā Muḥammad wa ʿalā āli Muḥammad, kamā bārakta ʿalā Ibrāhīm wa ʿalā āli Ibrāhīm, innaka ḥamīdun majīd", translation: "O Allah, send blessings upon Muhammad and the family of Muhammad, and send blessings upon Muhammad and the family of Muhammad, as You sent blessings upon Ibrahim and the family of Ibrahim. Indeed, You are Praiseworthy, Glorious." },
  { arabic: "اللَّهُمَّ صَلِّ عَلَى سَيِّدِنَا مُحَمَّدٍ النَّبِيِّ الأُمِّيِّ وَعَلَى آلِهِ وَسَلِّمْ تَسْلِيمًا", transliteration: "Allāhumma ṣalli ʿalā sayyidinā Muḥammadin an-Nabiyyi al-Ummiyyi wa ʿalā ālihi wa sallim taslīmā", translation: "O Allah, send blessings upon our master Muhammad, the unlettered Prophet, and upon his family, and grant abundant peace." },
  { arabic: "صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ", transliteration: "Ṣallallāhu ʿalayhi wa sallam", translation: "May Allah's blessings and peace be upon him." },
  { arabic: "سُبْحَانَ اللَّهِ وَبِحَمْدِهِ سُبْحَانَ اللَّهِ الْعَظِيمِ", transliteration: "Subḥānallāhi wa biḥamdihi, Subḥānallāhi al-ʿAẓīm", translation: "Glory be to Allah and praise Him, Glory be to Allah the Almighty." },
  { arabic: "لَا إِلَهَ إِلَّا اللَّهُ مُحَمَّدٌ رَسُولُ اللَّهِ", transliteration: "Lā ilāha illallāh, Muḥammadur Rasūlullāh", translation: "There is no god but Allah, Muhammad is the Messenger of Allah." },
];

export default function DuasPage() {
  return (
    <>
      <PageBanner
        title="Duas"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Duas", href: "/duas" },
        ]}
      />

      <main className="mx-auto max-w-4xl px-4 py-10 sm:px-5 sm:py-14">
        <section id="40-durood" className="mb-12">
          <div className="mb-8 text-center">
            <h2 className="text-2xl font-bold text-[var(--foreground)]">40 Durood</h2>
            <p className="mt-2 text-sm text-gray-500">
              A collection of salutations upon the Prophet Muhammad ﷺ
            </p>
          </div>

          <div className="rounded-2xl bg-[var(--surface)] px-6 py-8 text-center shadow-sm ring-1 ring-black/5 sm:px-10">
            <p className="font-serif text-2xl leading-relaxed text-[var(--brand)] md:text-3xl" dir="rtl" lang="ar">
              إِنَّ اللَّهَ وَمَلَائِكَتَهُ يُصَلُّونَ عَلَى النَّبِيِّ ۚ يَا أَيُّهَا الَّذِينَ آمَنُوا صَلُّوا عَلَيْهِ وَسَلِّمُوا تَسْلِيمًا
            </p>
            <p className="mt-3 text-sm italic text-gray-500">
              &ldquo;Indeed, Allah and His angels send blessings upon the Prophet. O you who
              believe, ask Allah to bless him and grant him peace.&rdquo;
            </p>
            <p className="mt-1 text-xs font-semibold text-gray-400">— Surah Al-Ahzab (33:56)</p>
          </div>

          <div className="mt-8 space-y-4">
            {duroodList.map((d, i) => (
              <div
                key={i}
                className="overflow-hidden rounded-2xl bg-[var(--surface)] shadow-sm ring-1 ring-black/5"
              >
                <div className="flex items-center gap-3 border-b border-gray-100 px-5 py-3">
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[var(--brand)] text-xs font-bold text-white">
                    {i + 1}
                  </span>
                  <span className="text-xs font-medium text-gray-400">Durood {i + 1}</span>
                </div>
                <div className="space-y-3 px-5 py-4">
                  <p className="text-right font-serif text-xl leading-loose text-[var(--foreground)]" dir="rtl" lang="ar">
                    {d.arabic}
                  </p>
                  <p className="text-sm italic text-[var(--brand)]">{d.transliteration}</p>
                  <p className="text-sm text-gray-500">{d.translation}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
    </>
  );
}
