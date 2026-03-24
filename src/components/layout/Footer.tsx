import Link from "next/link";
import Image from "next/image";

const footerLinks = [
  { label: "Flights", href: "/flights" },
  { label: "Track booking", href: "/track-booking" },
  { label: "Gift cards", href: "/gift-cards" },
  { label: "Blog", href: "/blog" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-primary/20 bg-primary text-primary-foreground">
      <div className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-accent/15 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-16 left-10 h-48 w-48 rounded-full bg-white/5 blur-2xl" />

      <div className="relative mx-auto max-w-7xl px-4 py-14">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="flex items-center gap-3">
              <Image src="/logo.svg" alt="Easyflynstay" width={48} height={48} className="h-12 w-12 rounded-2xl bg-white/10 p-1" />
              <h3 className="font-heading text-xl font-semibold tracking-tight">EasyFlyNStay</h3>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-primary-foreground/80">
              Premium business and first class flight booking. Inspired journeys, human support, and fares you won&apos;t find on public engines.
            </p>
            <div className="mt-6 flex gap-3">
              <a
                href="#"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 transition hover:bg-accent hover:text-white"
                aria-label="Facebook"
              >
                <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" />
                </svg>
              </a>
              <a
                href="#"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 transition hover:bg-accent hover:text-white"
                aria-label="Twitter"
              >
                <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z" />
                </svg>
              </a>
              <a
                href="#"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 transition hover:bg-accent hover:text-white"
                aria-label="Instagram"
              >
                <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                </svg>
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-heading text-sm font-semibold uppercase tracking-widest text-accent">Quick links</h4>
            <ul className="mt-4 space-y-2.5 text-sm text-primary-foreground/85">
              {footerLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="transition hover:text-accent">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-heading text-sm font-semibold uppercase tracking-widest text-accent">Contact</h4>
            <p className="mt-4 text-sm text-primary-foreground/85">+91 7090005700</p>
            <p className="text-sm text-primary-foreground/85">support@easyflynstay.com</p>
            <p className="mt-3 text-sm leading-relaxed text-primary-foreground/75">
              Ground Floor, Plot No: 128-P2, Near Ginger Hotel, EPIP Zone, Whitefield, Bengaluru, Karnataka 560066
            </p>
          </div>

          <div>
            <h4 className="font-heading text-sm font-semibold uppercase tracking-widest text-accent">Download app</h4>
            <p className="mt-4 text-sm text-primary-foreground/80">Manage trips and chat with concierge on the go. (PWA / apps — ask us for the link.)</p>
            <div className="mt-4 flex flex-wrap gap-2">
              <span className="rounded-xl bg-white/10 px-4 py-2 text-xs font-semibold">App Store</span>
              <span className="rounded-xl bg-white/10 px-4 py-2 text-xs font-semibold">Google Play</span>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-white/10 pt-8">
          <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-2 text-sm text-primary-foreground/70">
            <Link href="/terms" className="hover:text-accent">
              Terms &amp; conditions
            </Link>
            <Link href="/privacy" className="hover:text-accent">
              Privacy policy
            </Link>
            <Link href="/refund-cancellation" className="hover:text-accent">
              Refund &amp; cancellation
            </Link>
          </div>
          <p className="mt-4 text-center text-sm text-primary-foreground/55">
            &copy; {new Date().getFullYear()} EasyFlyNStay. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
