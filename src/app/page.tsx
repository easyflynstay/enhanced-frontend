"use client";

import { useState, useEffect, Suspense } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { HeroSearch } from "@/components/hero/HeroSearch";
import { SearchModeTabs, type SearchMode } from "@/components/hero/SearchModeTabs";
import { DealCard } from "@/components/deals/DealCard";
import { Button } from "@/components/ui/button";
import { SectionReveal } from "@/components/ui/section-reveal";
import { formatUsdAsInr } from "@/lib/currency";

const heroSlides = [
  {
    src: "https://images.unsplash.com/photo-1506929562872-bb421503ef21?w=1920&h=1080&fit=crop&q=90",
    alt: "Tropical beach destination",
  },
  {
    src: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=1920&h=1080&fit=crop&q=90",
    alt: "Mountain travel adventure",
  },
  {
    src: "https://images.unsplash.com/photo-1488085061387-422e29b40080?w=1920&h=1080&fit=crop&q=90",
    alt: "Airport and journey",
  },
];

const deals = [
  {
    title: "India",
    description: "Privately negotiated business class. Save 50–77% off retail fares.",
    priceUsd: 1529,
    badge: "BIZ CLASS",
    image: "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=800&h=500&fit=crop&q=85",
  },
  {
    title: "Italy",
    description: "Exclusive business class deals to Rome, Milan & Venice.",
    priceUsd: 1919,
    badge: "30% OFF",
    image: "https://images.unsplash.com/photo-1552832230-c0197dd311b5?w=800&h=500&fit=crop&q=85",
  },
  {
    title: "United Kingdom",
    description: "Save up to 50% on premium fares to London & beyond.",
    priceUsd: 1879,
    badge: "BIZ CLASS",
    image: "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=800&h=500&fit=crop&q=85",
  },
  {
    title: "France",
    description: "Business class to Paris for less. Enjoy the City of Light.",
    priceUsd: 1039,
    badge: "30% OFF",
    image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=800&h=500&fit=crop&q=85",
  },
];

const whyChoose = [
  {
    title: "Personal travel manager",
    desc: "A dedicated flight designer focused on your routes, cabin, and budget.",
    icon: (
      <svg className="h-8 w-8" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z"
        />
      </svg>
    ),
  },
  {
    title: "24/7 live concierge",
    desc: "Changes, cancellations, and last-minute support from real humans.",
    icon: (
      <svg className="h-8 w-8" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
  {
    title: "Unpublished fares",
    desc: "Privately negotiated rates you won’t see on public booking sites.",
    icon: (
      <svg className="h-8 w-8" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M2.25 18.75a60.07 60.07 0 0115.797 2.101c.727.198 1.453-.342 1.453-1.096V18.75M3.75 4.5v.75A.75.75 0 013 6h-.75m0 0v-.375c0-.621.504-1.125 1.125-1.125H20.25M2.25 6v9m18-10.5v.75c0 .414.336.75.75.75h.75m-1.5-1.5h.375c.621 0 1.125.504 1.125 1.125v9.75c0 .621-.504 1.125-1.125 1.125h-.375m1.5-1.5H21a.75.75 0 00-.75.75v.75m0 0H3.75m0 0h-.375a1.125 1.125 0 01-1.125-1.125V15m1.5 1.5v-.75A.75.75 0 003 15h-.75M15 10.5a3 3 0 11-6 0 3 3 0 016 0zm3 0h.008v.008H18V10.5zm-12 0h.008v.008H6V10.5z"
        />
      </svg>
    ),
  },
  {
    title: "Trusted worldwide",
    desc: "Secure payments, transparent policies, and travelers who book again and again.",
    icon: (
      <svg className="h-8 w-8" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z"
        />
      </svg>
    ),
  },
];

const testimonials = [
  {
    name: "Rajesh Sharma",
    text: "Saved over ₹2,55,000 on business class to London. The team went above and beyond.",
    from: "Mumbai, India",
    image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=200&h=200&fit=crop&crop=face&q=85",
    rating: 5,
  },
  {
    name: "Christine Mueller",
    text: "From booking to boarding, seamless. Concierge helped with a last-minute date change.",
    from: "Los Angeles, USA",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop&crop=face&q=85",
    rating: 5,
  },
  {
    name: "Ananya Patel",
    text: "Professional, reliable, and the best fares I could find anywhere.",
    from: "Delhi, India",
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=200&h=200&fit=crop&crop=face&q=85",
    rating: 5,
  },
];

const blogPosts = [
  {
    tag: "Travel",
    title: "How to book business class for less without sacrificing flexibility",
    read: "5 min read",
    image: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=600&h=400&fit=crop&q=85",
    href: "/blog",
  },
  {
    tag: "Guides",
    title: "Long-haul comfort: picking the right cabin and seat",
    read: "4 min read",
    image: "https://images.unsplash.com/photo-1569629743817-70d8db6c323b?w=600&h=400&fit=crop&q=85",
    href: "/blog",
  },
  {
    tag: "News",
    title: "Route updates and seasonal fare windows explained",
    read: "6 min read",
    image: "https://images.unsplash.com/photo-1437843617322-a1951940885a?w=600&h=400&fit=crop&q=85",
    href: "/blog",
  },
];

const destinations = [
  { name: "Paris", tours: "05+", img: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=600&h=720&fit=crop&q=85" },
  { name: "Dubai", tours: "08+", img: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=600&h=720&fit=crop&q=85" },
  { name: "New York", tours: "06+", img: "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=600&h=720&fit=crop&q=85" },
  { name: "Maldives", tours: "07+", img: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=600&h=720&fit=crop&q=85" },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.08 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.45 } },
};

export default function HomePage() {
  const [slide, setSlide] = useState(0);
  const [searchMode, setSearchMode] = useState<SearchMode>("flights");

  useEffect(() => {
    const id = setInterval(() => setSlide((s) => (s + 1) % heroSlides.length), 7000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Navbar />
      <main className="flex-1">
        {/* Hero — Tourex-style slider + headline + search */}
        <section className="relative min-h-[880px] overflow-hidden">
          <AnimatePresence mode="sync">
            <motion.div
              key={slide}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.1 }}
              className="absolute inset-0"
            >
              <Image
                src={heroSlides[slide]?.src ?? heroSlides[0].src}
                alt={heroSlides[slide]?.alt ?? ""}
                fill
                priority={slide === 0}
                className="scale-105 object-cover animate-hero-ken"
              />
            </motion.div>
          </AnimatePresence>
          <div className="hero-overlay-tourex absolute inset-0" />
          <div className="pointer-events-none absolute -left-20 top-32 h-56 w-56 rounded-full bg-accent/20 blur-3xl" />
          <div className="pointer-events-none absolute bottom-20 right-10 h-40 w-40 shape-blob bg-white/10 opacity-50" />

          <div className="relative z-10 mx-auto max-w-7xl px-4 pb-8 pt-16 md:pt-24">
            <div className="grid items-end gap-10 lg:grid-cols-12 lg:gap-8">
              <div className="lg:col-span-5">
                <motion.div
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6 }}
                  className="space-y-5 text-white"
                >
                  <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-white/95 backdrop-blur-sm">
                    <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                    Limited season offers
                  </span>
                  <h1 className="font-heading text-4xl font-bold leading-tight md:text-5xl lg:text-[3.25rem]">
                    Discover the world with{" "}
                    <span className="text-accent">premium flights</span> — for less
                  </h1>
                  <p className="max-w-md text-base text-white/85 md:text-lg">
                    Expert first &amp; business class travel by EasyFlyNStay. Search live inventory, then let our team fine-tune the best unpublished fares.
                  </p>
                  <div className="flex flex-wrap items-center gap-4">
                    <Link href="/flights">
                      <Button size="lg" className="rounded-full px-8 font-bold shadow-lg">
                        Explore flights
                      </Button>
                    </Link>
                    <div className="rounded-2xl border border-white/25 bg-white/10 px-5 py-3 backdrop-blur-md">
                      <p className="text-xs font-semibold uppercase tracking-wider text-white/70">Business deals from</p>
                      <p className="font-heading text-2xl font-bold text-accent">{formatUsdAsInr(899)}*</p>
                    </div>
                  </div>
                </motion.div>
              </div>

              <div className="lg:col-span-7">
                <motion.div
                  initial={{ opacity: 0, y: 32 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.15, duration: 0.65 }}
                  className="lg:pl-4"
                >
                  <SearchModeTabs active={searchMode} onChange={setSearchMode} />
                  {searchMode === "flights" && (
                    <Suspense
                      fallback={
                        <div className="flex h-64 items-center justify-center rounded-3xl bg-white/20 text-white/90 backdrop-blur-sm">
                          Loading search…
                        </div>
                      }
                    >
                      <HeroSearch />
                    </Suspense>
                  )}
                </motion.div>
              </div>
            </div>
          </div>
        </section>

        {/* Trust strip */}
        <section className="border-b border-border bg-white py-8">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-8 px-4 text-sm font-semibold text-muted-foreground"
          >
            <span className="flex items-center gap-2 text-primary">
              <svg className="h-5 w-5 text-accent" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
              </svg>
              Best-price focus
            </span>
            <span className="flex items-center gap-2 text-primary">
              <svg className="h-5 w-5 text-accent" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z" />
              </svg>
              Secure booking flow
            </span>
            <span className="flex items-center gap-2 text-accent">
              <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              24/7 concierge
            </span>
          </motion.div>
        </section>

        {/* Deals */}
        <section className="py-16">
          <SectionReveal className="mx-auto max-w-7xl px-4">
            <div className="mb-2 flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="text-sm font-bold uppercase tracking-widest text-accent">Most popular</p>
                <h2 className="font-heading mt-2 text-3xl font-bold text-foreground md:text-4xl">
                  Let&apos;s discover the world with excellent fares
                </h2>
                <p className="mt-2 max-w-2xl text-muted-foreground">
                  Curated business class routes with privately negotiated pricing — the same product requirements as our classic site, in a fresher layout.
                </p>
              </div>
              <Link href="/flights" className="text-sm font-bold text-primary hover:text-accent">
                View all deals →
              </Link>
            </div>
            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
            >
              {deals.map((d) => (
                <motion.div key={d.title} variants={itemVariants}>
                  <DealCard
                    title={d.title}
                    description={d.description}
                    price={`${formatUsdAsInr(d.priceUsd)}*`}
                    badge={d.badge}
                    image={d.image}
                  />
                </motion.div>
              ))}
            </motion.div>
          </SectionReveal>
        </section>

        {/* Split CTA — summer deals band */}
        <section className="relative overflow-hidden bg-secondary py-16">
          <div className="pointer-events-none absolute right-0 top-0 h-64 w-64 translate-x-1/3 rounded-full bg-accent/20 blur-3xl" />
          <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 md:grid-cols-2">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <p className="text-sm font-bold uppercase tracking-widest text-accent">Travel smarter</p>
              <h2 className="font-heading mt-3 text-3xl font-bold text-foreground md:text-4xl">Enjoy seasonal deals up to 40% off retail*</h2>
              <p className="mt-4 text-muted-foreground">
                Combine our search with a quick concierge review — we often beat published premium cabin prices on busy routes.
              </p>
              <Link href="/contact" className="mt-6 inline-block">
                <Button variant="outline" size="lg" className="rounded-full border-2 border-primary px-8 font-bold">
                  Talk to an expert
                </Button>
              </Link>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative h-72 overflow-hidden rounded-3xl shadow-card-hover md:h-80"
            >
              <Image
                src="https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=900&h=600&fit=crop&q=90"
                alt="Aircraft window view"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-primary/80 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 rounded-2xl bg-white/95 px-5 py-4 shadow-lg">
                <p className="text-xs font-bold uppercase text-muted-foreground">Featured</p>
                <p className="font-heading text-xl font-bold text-primary">Premium cabin specialists</p>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Destinations grid */}
        <section className="py-16">
          <SectionReveal className="mx-auto max-w-7xl px-4 text-center">
            <p className="text-sm font-bold uppercase tracking-widest text-accent">Next adventure</p>
            <h2 className="font-heading mt-2 text-3xl font-bold md:text-4xl">Popular destinations worldwide</h2>
            <p className="mx-auto mt-3 max-w-2xl text-muted-foreground">
              Start from inspiration — then run a live flight search for dates that work for you.
            </p>
            <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {destinations.map((d, i) => (
                <motion.div
                  key={d.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.06 }}
                  whileHover={{ y: -6 }}
                  className="group relative aspect-[4/5] overflow-hidden rounded-3xl shadow-card"
                >
                  <Image src={d.img} alt={d.name} fill className="object-cover transition duration-700 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/20 to-transparent" />
                  <div className="absolute bottom-5 left-5 right-5 text-left text-white">
                    <p className="text-sm font-semibold text-accent">{d.tours} routes</p>
                    <h3 className="font-heading text-2xl font-bold">{d.name}</h3>
                  </div>
                  <Link href="/flights" className="absolute inset-0 z-10" aria-label={`Search flights to ${d.name}`} />
                </motion.div>
              ))}
            </div>
            <Link href="/flights" className="mt-10 inline-block">
              <Button size="lg" className="rounded-full px-10 font-bold">
                Book your trip now
              </Button>
            </Link>
          </SectionReveal>
        </section>

        {/* Why us */}
        <section className="border-t border-border bg-muted/40 py-16">
          <div className="mx-auto max-w-7xl px-4">
            <SectionReveal>
              <h2 className="text-center font-heading text-3xl font-bold md:text-4xl">Why travelers choose us</h2>
              <p className="mx-auto mt-2 max-w-xl text-center text-muted-foreground">Human expertise plus powerful search — built for premium cabins.</p>
            </SectionReveal>
            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
            >
              {whyChoose.map((w) => (
                <motion.div
                  key={w.title}
                  variants={itemVariants}
                  whileHover={{ y: -6 }}
                  className="rounded-3xl border border-border bg-card p-6 shadow-soft transition-shadow hover:shadow-card"
                >
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-accent/15 text-accent">{w.icon}</div>
                  <h3 className="mt-4 font-heading text-lg font-bold text-primary">{w.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{w.desc}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="py-16">
          <div className="mx-auto max-w-7xl px-4">
            <SectionReveal>
              <p className="text-center text-sm font-bold uppercase tracking-widest text-accent">Clients feedback</p>
              <h2 className="mt-2 text-center font-heading text-3xl font-bold md:text-4xl">Lovely words from travelers</h2>
            </SectionReveal>
            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="mt-10 grid gap-6 md:grid-cols-3"
            >
              {testimonials.map((t) => (
                <motion.div
                  key={t.name}
                  variants={itemVariants}
                  className="rounded-3xl border border-border bg-card p-6 shadow-soft"
                >
                  <div className="mb-4 flex items-center gap-3">
                    <div className="relative h-14 w-14 overflow-hidden rounded-full border-2 border-accent/40">
                      <Image src={t.image} alt={t.name} fill className="object-cover" />
                    </div>
                    <div>
                      <p className="font-heading font-bold">{t.name}</p>
                      <p className="text-xs text-muted-foreground">{t.from}</p>
                    </div>
                  </div>
                  <div className="mb-3 flex text-accent">
                    {[...Array(t.rating)].map((_, i) => (
                      <svg key={i} className="h-4 w-4" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                  <p className="text-sm italic leading-relaxed text-muted-foreground">&ldquo;{t.text}&rdquo;</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Blog strip */}
        <section className="border-t border-border bg-white py-16">
          <div className="mx-auto max-w-7xl px-4">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="text-sm font-bold uppercase tracking-widest text-accent">Blog &amp; articles</p>
                <h2 className="font-heading mt-2 text-3xl font-bold">Latest news &amp; tips</h2>
              </div>
              <Link href="/blog" className="text-sm font-bold text-primary hover:text-accent">
                View more →
              </Link>
            </div>
            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {blogPosts.map((post) => (
                <Link key={post.title} href={post.href} className="group block overflow-hidden rounded-3xl border border-border bg-card shadow-soft transition hover:shadow-card">
                  <div className="relative h-48 w-full overflow-hidden">
                    <Image src={post.image} alt="" fill className="object-cover transition duration-500 group-hover:scale-105" />
                  </div>
                  <div className="p-5">
                    <span className="text-xs font-bold uppercase tracking-wider text-accent">{post.tag}</span>
                    <h3 className="font-heading mt-2 text-lg font-bold text-primary group-hover:text-accent">{post.title}</h3>
                    <p className="mt-2 text-xs text-muted-foreground">{post.read}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Gift cards teaser */}
        <section className="relative overflow-hidden bg-primary py-16 text-primary-foreground">
          <div className="pointer-events-none absolute -left-16 top-1/2 h-72 w-72 -translate-y-1/2 rounded-full bg-accent/25 blur-3xl" />
          <SectionReveal className="relative mx-auto max-w-5xl px-4">
            <div className="grid items-center gap-10 md:grid-cols-2">
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-accent">The gift of travel</p>
                <h2 className="font-heading mt-3 text-3xl font-bold md:text-4xl">Premium gift cards</h2>
                <p className="mt-4 text-primary-foreground/80">
                  Prime, Signature &amp; Elite tiers — same fulfillment as the main site, wrapped in a bold visual story.
                </p>
                <Link href="/gift-cards" className="mt-6 inline-block">
                  <Button size="lg" className="rounded-full px-8 font-bold">
                    Explore gift cards
                  </Button>
                </Link>
              </div>
              <div className="flex justify-center">
                <div className="relative h-56 w-full max-w-sm rounded-3xl bg-gradient-to-br from-amber-300 via-yellow-200 to-amber-400 p-6 shadow-2xl">
                  <p className="text-xs font-bold uppercase tracking-widest text-amber-950/60">EasyFlyNStay</p>
                  <p className="font-heading mt-2 text-2xl font-bold text-amber-950">Signature</p>
                  <p className="mt-8 font-mono text-lg text-amber-950/90">•••• •••• •••• 5678</p>
                </div>
              </div>
            </div>
          </SectionReveal>
        </section>

        {/* Final CTA */}
        <section className="relative min-h-[320px] overflow-hidden">
          <Image
            src="https://images.unsplash.com/photo-1464037866556-6812c9d1c72e?w=1920&h=700&fit=crop&q=90"
            alt="Sunset over clouds"
            fill
            className="object-cover"
          />
          <div className="hero-overlay-tourex absolute inset-0 opacity-90" />
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative z-10 mx-auto max-w-3xl px-4 py-20 text-center text-white"
          >
            <h2 className="font-heading text-3xl font-bold md:text-4xl">Ready to fly?</h2>
            <p className="mt-4 text-lg text-white/90">Search premium cabins, track your booking, or talk to concierge anytime.</p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Link href="/flights">
                <Button size="lg" className="rounded-full px-8 font-bold">
                  Search flights
                </Button>
              </Link>
              <Link href="/track-booking">
                <Button
                  size="lg"
                  variant="outline"
                  className="rounded-full border-2 border-white bg-transparent px-8 font-bold text-white hover:bg-white hover:text-primary"
                >
                  Track booking
                </Button>
              </Link>
            </div>
          </motion.div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
