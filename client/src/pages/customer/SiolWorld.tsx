type Banner = { src: string; alt: string; width: number; height: number };

// Full-width feature banners, shown in order. The artwork carries its own headlines.
const banners: Banner[] = [
  { src: "/siol-world/hero-siol-ui.webp", alt: "SiOL smartphones showing the SiOL interface", width: 1800, height: 1724 },
  { src: "/siol-world/colours.webp", alt: "SiOL smartphones in Lavender Purple and Mint Green", width: 1407, height: 1800 },
  { src: "/siol-world/glossy-design.webp", alt: "Premium glossy back design", width: 1310, height: 1800 },
  { src: "/siol-world/ai-companions.webp", alt: "Next-Gen Bro: AI Math Teacher, AI English Teacher and AI companions", width: 1800, height: 1750 },
  { src: "/siol-world/processor.webp", alt: "Powerful processor", width: 1800, height: 1800 },
  { src: "/siol-world/ram-rom.webp", alt: "High performance RAM and ROM", width: 1800, height: 1800 },
  { src: "/siol-world/charging-battery.webp", alt: "Fast charging and powerful battery", width: 1715, height: 1800 },
  { src: "/siol-world/camera.webp", alt: "Clear camera", width: 1651, height: 1800 },
  { src: "/siol-world/service-at-home.webp", alt: "Free service at home", width: 1800, height: 1421 },
];

export function SiolWorldPage() {
  return (
    <div className="bg-[#1a73e8]">
      <h1 className="sr-only">SiOL World</h1>
      {banners.map((banner, index) => (
        <img
          key={banner.src}
          src={banner.src}
          alt={banner.alt}
          width={banner.width}
          height={banner.height}
          loading={index === 0 ? "eager" : "lazy"}
          fetchPriority={index === 0 ? "high" : "auto"}
          decoding="async"
          className="block h-auto w-full"
        />
      ))}
    </div>
  );
}

export default SiolWorldPage;
