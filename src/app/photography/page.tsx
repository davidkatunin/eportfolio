import Image from "next/image";

export default function PhotographyPage() {
  return (
    <div className="p-6">
      <div>
        <h2 className="text-[#666666] font-bold text-lg">Contact</h2>
        <div className="text-md pt-1 font-thin">
          <p className="pb-1">Email: davidkatunin@gmail.com</p>
          <p>Instagram: <a className="text-[#ff006e] hover:text-[#ff4d94]" href="https://www.instagram.com/dova.visuals" target="_blank" rel="noreferrer">@dova.visuals</a></p>
        </div>
      </div>
      <div className="pt-6">
        <h2 className="text-[#666666] font-bold text-lg">Bio</h2>
        <div className="text-md pt-1 font-thin w-full max-w-3xl">
          <div className="pb-2">
            I try to take photos for fun, whether I'm traveling somewhere new, spending time with friends, or just out driving. 
            I shoot with a Sony a6600 and a Tamron 17-70mm f/2.8 lens that I picked up while visiting Tokyo, as well as a
            Sony 50mm 1.8 that I use for portaits.
          </div>
          <div>
            Photography is something I enjoy because there's no pressure behind it. I don't take it too seriously, and I think that's what makes the photos feel more natural and real. 
            I'm looking to get into videography next.
          </div>
        </div>
      </div>
      <div className="pt-6">
        <h2 className="text-[#666666] font-bold text-lg">Galleries</h2>
        <div className="pt-3">
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
            {[
              {
                title: "Japan 2026",
                slug: "japan2026",
                image: "/images/japan2026Thumbnail.jpg",
              }
            ].map((gallery) => (
              <a
                key={gallery.slug}
                href={`/photography/${gallery.slug}`}
                className="group block overflow-hidden border border-white/10 bg-[#0d122b] transition-all duration-300 hover:border-[#ff006e]/50 hover:bg-[#111936] hover:shadow-[0_0_15px_rgba(255,0,110,0.08)]"
              >
                <div className="relative aspect-[3/2] overflow-hidden bg-[#111629]">
                  <Image
                    src={gallery.image}
                    alt={gallery.title}
                    fill
                    preload
                    sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-black/0 transition-colors duration-300 group-hover:bg-black/20" />
                </div>

                <div className="flex items-center justify-between px-3 py-3">
                  <h3 className="text-sm font-medium text-white transition-colors group-hover:text-[#ff006e]">
                    {gallery.title}
                  </h3>
                  <span className="text-xs text-[#666666] transition-all duration-300 group-hover:translate-x-1 group-hover:text-[#ff006e]">
                    View gallery →
                  </span>
                </div>
              </a>
            ))}
            <div
              className="group flex aspect-[3/2] flex-col items-center justify-center border border-dashed border-[#00F5FF]/25 bg-[#0d122b] text-center transition-all duration-300 hover:border-[#00F5FF]/60 hover:bg-[#111936]"
            >
              <div className="mb-3 flex h-12 w-12 items-center justify-center border border-[#00F5FF]/30 text-[#00F5FF] transition-all duration-300 group-hover:scale-110 group-hover:border-[#00F5FF]">
                <span className="text-2xl font-light">+</span>
              </div>
              <h3 className="text-sm font-medium text-white group-hover:text-[#00F5FF]">
                More to come
              </h3>
              <p className="mt-2 max-w-[180px] text-xs font-light leading-relaxed text-[#666666]">
                New photos and videos coming soon.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}