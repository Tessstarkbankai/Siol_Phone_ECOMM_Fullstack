type SiolImageBannerProps = {
  src?: string;
  alt?: string;
};

export function SiolImageBanner({
  src = "/Frame 1984081513.png",
  alt = "SiOL wireless earbuds",
}: SiolImageBannerProps) {
  return (
    <section className="my-6 sm:my-12">
      <div className="w-full max-w-[1536px] mx-auto px-3 sm:px-4 lg:px-5 xl:px-6">
        <div className="overflow-hidden rounded-2xl sm:rounded-3xl bg-neutral-800 shadow-md aspect-[3/2] sm:aspect-[2/1]">
          <img
            src={src}
            alt={alt}
            loading="lazy"
            decoding="async"
            draggable={false}
            className="h-full w-full object-cover object-[center_40%] select-none"
          />
        </div>
      </div>
    </section>
  );
}

export default SiolImageBanner;
