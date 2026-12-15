import { ArrowUpRight } from "lucide-react";

export interface UserManual {
  id: string;
  name: string;
  /** Link to the PDF. Leave empty until the manual is uploaded. */
  url: string;
}

// Placeholder list. Replace with API data once manuals are uploaded.
const USER_MANUALS: UserManual[] = [
  { id: "siol-phone-1", name: "SiOL Smartphone Model 1", url: "" },
  { id: "siol-phone-2", name: "SiOL Smartphone Model 2", url: "" },
  { id: "siol-phone-3", name: "SiOL Smartphone Model 3", url: "" },
  { id: "siol-feature-1", name: "SiOL Feature Phone Model 1", url: "" },
  { id: "siol-tablet-1", name: "SiOL Tablet Model 1", url: "" },
  { id: "siol-tablet-2", name: "SiOL Tablet Model 2", url: "" },
  { id: "siol-laptop-1", name: "SiOL Laptop Model 1", url: "" },
  { id: "siol-buds-1", name: "SiOL Earbuds Model 1", url: "" },
  { id: "siol-buds-2", name: "SiOL Earbuds Model 2", url: "" },
  { id: "siol-watch-1", name: "SiOL Smartwatch Model 1", url: "" },
  { id: "siol-charger-1", name: "SiOL Charger Model 1", url: "" },
  { id: "siol-speaker-1", name: "SiOL Speaker Model 1", url: "" },
];

function PdfIcon() {
  return (
    <svg viewBox="0 0 24 28" className="h-7 w-6 shrink-0" aria-hidden="true">
      <path
        d="M3 1.5h12l6 6V25a1.5 1.5 0 0 1-1.5 1.5h-16A1.5 1.5 0 0 1 2 25V3a1.5 1.5 0 0 1 1-1.5Z"
        fill="#fff"
        stroke="#e2231a"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <path d="M15 1.5V7.5h6" fill="none" stroke="#e2231a" strokeWidth="1.4" strokeLinejoin="round" />
      <text
        x="11.5"
        y="22"
        textAnchor="middle"
        fontSize="6"
        fontWeight="700"
        fill="#e2231a"
        fontFamily="system-ui, sans-serif"
      >
        PDF
      </text>
    </svg>
  );
}

function ManualCard({ manual }: { manual: UserManual }) {
  const content = (
    <>
      <PdfIcon />
      <span className="flex-1 text-sm sm:text-[15px] font-medium text-neutral-900 truncate">
        {manual.name}
      </span>
      <ArrowUpRight className="h-4 w-4 shrink-0 text-[#e2231a] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
    </>
  );

  const className =
    "group flex items-center gap-3 rounded-xl bg-neutral-50 border border-neutral-100 px-4 py-4 transition hover:bg-white hover:shadow-md hover:border-neutral-200";

  if (!manual.url) {
    return (
      <div className={`${className} cursor-default`} title="Manual coming soon">
        {content}
      </div>
    );
  }

  return (
    <a href={manual.url} target="_blank" rel="noopener noreferrer" className={className}>
      {content}
    </a>
  );
}

export function UserManualsPage() {
  return (
    <div className="min-h-screen bg-white">
      <section className="relative h-56 sm:h-72 lg:h-80 w-full overflow-hidden">
        <img
          src="/tablet-repair.jpg"
          alt=""
          className="absolute inset-0 h-full w-full object-cover select-none"
        />
        <div className="absolute inset-0 bg-black/55" />
        <div className="relative z-10 flex h-full items-center justify-center px-4">
          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-white text-center">
            User Manuals
          </h1>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {USER_MANUALS.map((manual) => (
            <ManualCard key={manual.id} manual={manual} />
          ))}
        </div>
      </section>
    </div>
  );
}

export default UserManualsPage;
