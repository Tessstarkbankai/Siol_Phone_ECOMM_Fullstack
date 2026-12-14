import { useRef } from "react";
import { ChevronLeft, ChevronRight, Film } from "lucide-react";
import type { CustomerHomeVideo } from "@/features/customer/home/types";
import { UniversalVideoCard } from "@/components/common/universal-video-card";

type PortraitVideoStripProps = {
  videos?: CustomerHomeVideo[];
};

// Shown fully blurred as "Revealing Soon" until real videos are added from the admin panel.
const placeholderVideos: CustomerHomeVideo[] = [
  { _id: "placeholder-1", title: "SiOL Pro Camera Review", caption: "Cinematic Test", videoUrl: "", createdAt: "" },
  { _id: "placeholder-2", title: "SiOL AI Zoom & Nightography", caption: "AI Camera", videoUrl: "", createdAt: "" },
  { _id: "placeholder-3", title: "SiOL Multitasking Experience", caption: "Productivity", videoUrl: "", createdAt: "" },
  { _id: "placeholder-4", title: "SiOL Live Audio Eraser", caption: "SiOL AI", videoUrl: "", createdAt: "" },
  { _id: "placeholder-5", title: "SiOL Gaming Benchmark", caption: "Performance", videoUrl: "", createdAt: "" },
];

export function PortraitVideoStrip({ videos = [] }: PortraitVideoStripProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  const hasRealVideos = Boolean(videos && videos.length > 0);
  const displayVideos = hasRealVideos ? videos : placeholderVideos;

  function scroll(direction: "left" | "right") {
    if (scrollRef.current) {
      const offset = direction === "left" ? -320 : 320;
      scrollRef.current.scrollBy({ left: offset, behavior: "smooth" });
    }
  }

  return (
    <section className="py-8 sm:py-14 bg-gradient-to-b from-blue-50/50 via-white to-blue-50/50 text-slate-900 border-y border-blue-100/70 mb-8 sm:mb-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-5 sm:space-y-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-blue-500/10 border border-blue-200 px-3 py-1 text-xs font-bold uppercase tracking-[0.2em] text-primary">
            <Film className="h-3.5 w-3.5" />
            <span>Real-World Performance</span>
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-black tracking-tight text-slate-900">
            Experience SIOL in Action
          </h2>
          <p className="text-sm sm:text-base text-slate-600">
            From cinematic video to demanding games, experience flagship performance in the real world.
          </p>
        </div>

        {/* Video Cards Carousel */}
        <div className="relative group">
          {/* Scroll Left Button */}
          <button
            type="button"
            onClick={() => scroll("left")}
            aria-label="Scroll left"
            className="absolute -left-3 top-1/2 -translate-y-1/2 z-20 hidden md:flex h-11 w-11 items-center justify-center rounded-full bg-white border border-blue-200/80 text-slate-800 shadow-lg transition hover:bg-neutral-50 hover:text-primary hover:scale-110"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          {/* Videos Rail */}
          <div
            ref={scrollRef}
            className="flex items-stretch gap-4 sm:gap-6 overflow-x-auto py-3 px-1 scrollbar-none scroll-smooth"
            style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
          >
            {displayVideos.map((video) => (
              <div
                key={video._id}
                className="w-[200px] sm:w-[240px] md:w-[260px] lg:w-[280px] shrink-0 transition-all duration-300 hover:-translate-y-1.5"
              >
                <UniversalVideoCard
                  videoUrl={video.videoUrl}
                  title={video.title}
                  caption={video.caption}
                  autoPlay={true}
                  comingSoon={!hasRealVideos}
                  errorAsComingSoon
                />
              </div>
            ))}
          </div>

          {/* Scroll Right Button */}
          <button
            type="button"
            onClick={() => scroll("right")}
            aria-label="Scroll right"
            className="absolute -right-3 top-1/2 -translate-y-1/2 z-20 hidden md:flex h-11 w-11 items-center justify-center rounded-full bg-white border border-blue-200/80 text-slate-800 shadow-lg transition hover:bg-neutral-50 hover:text-primary hover:scale-110"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </div>
    </section>
  );
}

export default PortraitVideoStrip;
