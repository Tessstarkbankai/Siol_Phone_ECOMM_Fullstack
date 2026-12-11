import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

export function AudioShowcaseBanner() {
  return (
    <section className="py-4 sm:py-6 my-2">
      <div className="w-full max-w-[1536px] mx-auto px-3 sm:px-4 lg:px-5 xl:px-6">
        <div className="group relative overflow-hidden rounded-2xl sm:rounded-3xl border border-slate-200/80 shadow-lg shadow-slate-950/5">
          {/* Panoramic Image Showcase Card */}
          <div className="relative w-full aspect-[2.67/1] sm:aspect-[2.67/1] md:aspect-[2.67/1] lg:aspect-[2.8/1] xl:aspect-[3.2/1] flex items-center justify-center overflow-hidden bg-slate-950">
            <img
              src="/buds.png"
              alt="SiOL Buds Pro Wireless Earbuds"
              className="w-full h-full object-contain sm:object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.015] select-none"
              loading="lazy"
            />

            {/* Subtle Vignette for Contrast */}
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/40 via-transparent to-transparent pointer-events-none" />

            {/* Floating Coming Soon Pill */}
            <div className="absolute bottom-1.5 right-1.5 sm:bottom-6 sm:right-6 lg:bottom-8 lg:right-10 xl:right-16 z-10">
              <div className="flex items-center gap-2 sm:gap-3 rounded-lg sm:rounded-2xl bg-slate-950/90 backdrop-blur-md border border-white/20 px-3 py-1.5 sm:px-5 sm:py-3 shadow-2xl">
                <span className="h-2 w-2 rounded-full bg-amber-400 animate-pulse shrink-0" />
                <div>
                  <div className="text-[7.5px] sm:text-[10px] uppercase font-bold tracking-wider text-slate-400 leading-tight">
                    SiOL TWS &amp; Audio
                  </div>
                  <div className="text-[11px] sm:text-base font-bold text-white leading-tight mt-0.5">
                    Coming Soon
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default AudioShowcaseBanner;
