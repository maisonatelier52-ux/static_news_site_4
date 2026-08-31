import Link from "next/link";
import {
  FaFacebookF,
  FaXTwitter,
  FaYoutube,
  FaInstagram,
  FaLinkedinIn,
  FaTiktok,
  FaBluesky,
} from "react-icons/fa6";
import { categorySlug } from "@/lib/utils";

interface FooterProps {
  categories: string[];
}

const socials = [
  { label: "Facebook", Icon: FaFacebookF },
  { label: "X", Icon: FaXTwitter },
  { label: "YouTube", Icon: FaYoutube },
  { label: "Instagram", Icon: FaInstagram },
  { label: "LinkedIn", Icon: FaLinkedinIn },
  { label: "TikTok", Icon: FaTiktok },
  { label: "Bluesky", Icon: FaBluesky },
];

const links = [
  { label: "About", href: "/" },
  { label: "Principles & Practices", href: "/" },
  { label: "Branded Content", href: "/" },
  { label: "Contact us", href: "/" },
  { label: "RSS", href: "/" },
  { label: "Newsletters", href: "/#newsletter" },
  { label: "Notifications", href: "/" },
  { label: "Smart home", href: "/" },
  { label: "Advertisers Election Registry", href: "/" },
];

const licensingLink = { label: "The Meridian Licensing Requests", href: "/" };

const legalLinks = [
  { label: "Privacy Policy", href: "/" },
  { label: "Copyright", href: "/" },
  { label: "Terms of Use", href: "/" },
  { label: "Advertise", href: "/" },
  { label: "Advertising Standards Terms", href: "/" },
  { label: "Corus Entertainment", href: "/" },
  { label: "Accessibility", href: "/" },
];

export default function Footer({ categories }: FooterProps) {
  return (
    <footer className="mt-16">
      <div className="bg-surface-alt">
        <div className="container-page py-8">
          <div className="flex flex-wrap items-center justify-between gap-6 mb-6">
            <Link href="/" className="flex items-center gap-2">
              <span className="inline-block h-6 w-2 bg-accent" aria-hidden="true" />
              <span className="font-serif text-2xl font-semibold tracking-tight">
                The Meridian
              </span>
            </Link>
            <div className="flex items-center gap-4">
              {socials.map(({ label, Icon }) => (
                <span
                  key={label}
                  aria-label={label}
                  className="flex h-5 w-5 items-center justify-center text-ink"
                >
                  <Icon size={18} />
                </span>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap gap-x-6 gap-y-2 mb-2 font-sans text-[14px] font-semibold text-ink">
            {links.map((l) => (
              <Link key={l.label} href={l.href} className="hover:text-accent transition-colors">
                {l.label}
              </Link>
            ))}
          </div>

          <div className="mb-6 font-sans text-[14px] font-semibold text-ink">
            <Link href={licensingLink.href} className="hover:text-accent transition-colors">
              {licensingLink.label}
            </Link>
          </div>

          <div className="mb-6 flex flex-wrap gap-x-6 gap-y-2 font-sans text-[13px] font-medium text-ink-muted">
            {categories.map((cat) => (
              <Link
                key={cat}
                href={`/${categorySlug(cat)}`}
                className="hover:text-accent transition-colors"
              >
                {cat}
              </Link>
            ))}
          </div>

          <p className="font-mono text-[12px] tracking-wide text-ink-faint">
            ©{new Date().getFullYear()} THE MERIDIAN, AN INDEPENDENT DAILY. ALL RIGHTS RESERVED.
          </p>
        </div>
      </div>

      <div className="bg-masthead">
        <div className="container-page py-4 flex flex-wrap items-center gap-x-8 gap-y-3">
          <span className="font-sans text-[13px] font-extrabold uppercase tracking-wide text-white">
            Meridian.
          </span>
          <div className="flex flex-wrap gap-x-6 gap-y-2 font-sans text-[11px] font-semibold uppercase tracking-wide text-white/80">
            {legalLinks.map((l) => (
              <Link key={l.label} href={l.href} className="hover:text-white transition-colors">
                {l.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}