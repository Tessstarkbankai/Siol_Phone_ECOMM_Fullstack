import { useEffect, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { Building2, Headset, Mail, Megaphone, UserRound } from "lucide-react";
import { SUPPORT_CONFIG } from "@/config/support";

const COMPANY_NAME = "SiOL Technologies India Pvt. Ltd.";

const GRIEVANCE_OFFICER = {
  name: "Rohit Kak",
  email: "rohit.kak@siol.in",
  phone: "+91 98221 09381",
};

const SERVICE_EMAIL = "service@siol.in";

const CORPORATE_ADDRESS =
  "502, Mayfair Towers-2 (5th Floor), Sphurti Society, Wakadewadi, Shivajinagar, Pune, Maharashtra 411005";

const DIRECTIONS_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(CORPORATE_ADDRESS)}`;

const SOCIAL_LINKS = [
  {
    label: "Facebook",
    href: "https://facebook.com",
    icon: (
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
    ),
  },
  {
    label: "Instagram",
    href: "https://instagram.com",
    icon: (
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z" />
    ),
  },
  {
    label: "X",
    href: "https://twitter.com",
    icon: (
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    ),
  },
  {
    label: "YouTube",
    href: "https://youtube.com",
    icon: (
      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
    ),
  },
  {
    label: "LinkedIn",
    href: "https://linkedin.com",
    icon: (
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.125 2.062 2.062 0 0 1 0 4.125zM7.119 20.452H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    ),
  },
];

const linkClass = "font-semibold text-[#1d1d1f] underline underline-offset-4 hover:text-[#0071e3] transition-colors";

function ContactCard({ icon, title, children }: { icon: ReactNode; title: string; children: ReactNode }) {
  return (
    <div className="flex flex-col items-center text-center rounded-xl border border-neutral-200 bg-gradient-to-b from-white to-neutral-100 px-6 py-8 shadow-[0_2px_8px_rgba(0,0,0,0.06)]">
      <div className="mb-4 text-[#1d1d1f]">{icon}</div>
      <h2 className="text-lg sm:text-xl font-semibold text-[#1d1d1f] mb-2">{title}</h2>
      <div className="space-y-1 text-sm sm:text-[15px] text-neutral-500 leading-relaxed">{children}</div>
    </div>
  );
}

export function SupportContactPage() {
  useEffect(() => {
    document.title = "Contact Us | SiOL Support";
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute(
        "content",
        "Contact SiOL. Toll-free helpline, grievance officer, service contacts, corporate address and official social handles.",
      );
    }
  }, []);

  const iconClass = "h-12 w-12 stroke-[1.25]";

  return (
    <div className="min-h-screen bg-white text-[#1d1d1f] antialiased">
      {/* Hero */}
      <section className="relative h-48 sm:h-64 overflow-hidden bg-neutral-900">
        <img
          src="/siol-support-hero.jpg"
          alt=""
          className="absolute inset-0 h-full w-full object-cover grayscale opacity-70"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-black/10" />
        <div className="relative flex h-full flex-col items-center justify-center px-4 text-center text-white">
          <p className="text-xs font-semibold uppercase tracking-widest text-white/70">
            <Link to="/support" className="hover:text-white transition-colors">Support</Link> / Contact Us
          </p>
          <h1 className="mt-2 text-3xl sm:text-5xl font-semibold tracking-tight">Contact Us</h1>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
        {/* Action buttons */}
        <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-8">
          <a
            href={`mailto:${SERVICE_EMAIL}`}
            className="rounded-full border border-[#1d1d1f] px-8 py-2.5 text-base sm:text-lg text-[#1d1d1f] hover:bg-[#1d1d1f] hover:text-white transition-colors"
          >
            Write To Us
          </a>
          <Link
            to="/contact"
            className="rounded-full border border-[#1d1d1f] px-8 py-2.5 text-base sm:text-lg text-[#1d1d1f] hover:bg-[#1d1d1f] hover:text-white transition-colors"
          >
            Sales Enquiry
          </Link>
        </div>

        {/* Company */}
        <div className="mt-14 text-center">
          <h2 className="text-xl sm:text-2xl font-bold uppercase tracking-tight">{COMPANY_NAME}</h2>
        </div>

        {/* Cards */}
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <ContactCard icon={<Headset className={iconClass} />} title="Toll-Free Helpline Number">
            <p>{SUPPORT_CONFIG.helplineFormatted}</p>
            <p className="pt-1">
              <a href={`tel:${SUPPORT_CONFIG.helpline.replace(/\s+/g, "")}`} className={linkClass}>
                Call Us
              </a>
            </p>
          </ContactCard>

          <ContactCard icon={<UserRound className={iconClass} />} title="Grievance Officer">
            <p className="font-medium text-[#1d1d1f]">{GRIEVANCE_OFFICER.name}</p>
            <p>
              <a href={`mailto:${GRIEVANCE_OFFICER.email}`} className="hover:text-[#0071e3] transition-colors">
                {GRIEVANCE_OFFICER.email}
              </a>
            </p>
            <p>
              <a href={`tel:${GRIEVANCE_OFFICER.phone.replace(/\s+/g, "")}`} className="hover:text-[#0071e3] transition-colors">
                {GRIEVANCE_OFFICER.phone}
              </a>
            </p>
          </ContactCard>

          <ContactCard icon={<Mail className={iconClass} />} title="Service Contacts">
            <p>
              Email:{" "}
              <a href={`mailto:${SERVICE_EMAIL}`} className="hover:text-[#0071e3] transition-colors">
                {SERVICE_EMAIL}
              </a>
            </p>
          </ContactCard>

          <ContactCard icon={<Building2 className={iconClass} />} title="Corporate Address">
            <p>{CORPORATE_ADDRESS}</p>
            <p className="pt-1">
              <a href={DIRECTIONS_URL} target="_blank" rel="noopener noreferrer" className={linkClass}>
                Get Direction
              </a>
            </p>
          </ContactCard>

          <ContactCard icon={<Megaphone className={iconClass} />} title="Social Handles">
            <div className="flex items-center justify-center gap-5 pt-2">
              {SOCIAL_LINKS.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="text-neutral-400 hover:text-[#1d1d1f] transition-colors"
                >
                  <svg className="h-6 w-6 fill-current" viewBox="0 0 24 24">
                    {s.icon}
                  </svg>
                </a>
              ))}
            </div>
          </ContactCard>
        </div>
      </div>
    </div>
  );
}

export default SupportContactPage;
