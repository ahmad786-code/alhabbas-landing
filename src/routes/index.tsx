import { createFileRoute } from "@tanstack/react-router";
import {
  Phone,
  MessageCircle,
  Star,
  MapPin,
  Truck,
  HardHat,
  Boxes,
  Warehouse,
  Factory,
  Navigation,
  ShieldCheck,
  Clock,
  Building2,
  Fuel,
  Package,
  ShoppingBag,
  CheckCircle2,
} from "lucide-react";
import heroTruck from "../assets/hero-truck.jpg";
import yardImg from "../assets/yard.jpg";

export const Route = createFileRoute("/")({
  component: Landing,
});

const PHONE = "+966 53 728 4763";
const PHONE_TEL = "+966537284763";
const WHATSAPP = "https://wa.me/966537284763";
const MAPS = "https://www.google.com/maps/search/?api=1&query=Dammam+34321+Saudi+Arabia+7XXM%2BJG";

function Landing() {
  return (
    <div className="min-h-screen bg-background text-foreground font-sans">
      <Header />
      <main>
        <Hero />
        <TrustBar />
        <Services />
        <WhyUs />
        <Industries />
        <LocationSection />
        <ContactCTA />
      </main>
      <Footer />
    </div>
  );
}

function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/90 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <a href="#" className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-md bg-primary text-primary-foreground">
            <Truck className="h-5 w-5" />
          </div>
          <div className="leading-tight">
            <div className="text-sm font-bold tracking-tight sm:text-base">ALHABBAS</div>
            <div className="text-[10px] text-muted-foreground sm:text-xs">Trading & Transport Yard</div>
          </div>
        </a>
        <nav className="hidden gap-6 text-sm font-medium text-muted-foreground md:flex">
          <a href="#services" className="hover:text-primary">Services</a>
          <a href="#why" className="hover:text-primary">Why Us</a>
          <a href="#industries" className="hover:text-primary">Industries</a>
          <a href="#location" className="hover:text-primary">Location</a>
          <a href="#contact" className="hover:text-primary">Contact</a>
        </nav>
        <a
          href={`tel:${PHONE_TEL}`}
          className="inline-flex items-center gap-2 rounded-md bg-secondary px-3 py-2 text-xs font-semibold text-secondary-foreground hover:opacity-90 sm:text-sm"
        >
          <Phone className="h-4 w-4" />
          <span className="hidden sm:inline">Call Now</span>
        </a>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden">
      <img
        src={heroTruck}
        alt="Heavy cargo trucks on highway in Saudi Arabia"
        width={1920}
        height={1080}
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-primary/95 via-primary/85 to-primary/40" />
      <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8 lg:py-36">
        <div className="max-w-2xl text-white">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-medium backdrop-blur">
            <span className="flex h-2 w-2 rounded-full bg-secondary" />
            Based in Dammam, Saudi Arabia
          </div>
          <h1 className="text-3xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
            Reliable Transport & Trucking Services in Dammam
          </h1>
          <p className="mt-5 max-w-xl text-base text-white/85 sm:text-lg">
            ALHABBAS Trading & Transport Yard provides dependable transport solutions for businesses across Dammam and Saudi Arabia — trucking, heavy equipment, and industrial logistics support.
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            <a
              href={`tel:${PHONE_TEL}`}
              className="inline-flex items-center gap-2 rounded-md bg-secondary px-5 py-3 text-sm font-semibold text-secondary-foreground shadow-lg shadow-black/20 transition hover:opacity-95"
            >
              <Phone className="h-4 w-4" /> Call Now
            </a>
            <a
              href={WHATSAPP}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-md bg-white px-5 py-3 text-sm font-semibold text-primary shadow-lg shadow-black/20 transition hover:bg-white/90"
            >
              <MessageCircle className="h-4 w-4" /> WhatsApp Us
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-md border border-white/40 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              Get Transport Quote
            </a>
          </div>

          <div className="mt-8 inline-flex items-center gap-3 rounded-lg border border-white/20 bg-white/10 px-4 py-3 backdrop-blur">
            <div className="flex items-center gap-1 text-yellow-300">
              {[0, 1, 2, 3, 4].map((i) => (
                <Star key={i} className="h-4 w-4 fill-current" />
              ))}
            </div>
            <div className="text-sm text-white">
              <span className="font-semibold">4.6</span> Google Rating
              <span className="mx-2 text-white/50">•</span>
              <span className="font-semibold">89</span> Reviews
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function TrustBar() {
  const items = [
    { icon: MapPin, label: "Based in Dammam, Saudi Arabia" },
    { icon: ShieldCheck, label: "Trusted by Local Businesses" },
    { icon: Truck, label: "Heavy Transport & Trucking Support" },
    { icon: Clock, label: "Fast Phone & WhatsApp Response" },
  ];
  return (
    <section className="border-b border-border bg-muted/40">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-4 px-4 py-8 sm:px-6 md:grid-cols-4 lg:px-8">
        {items.map(({ icon: Icon, label }) => (
          <div key={label} className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-secondary/10 text-secondary">
              <Icon className="h-5 w-5" />
            </div>
            <div className="text-sm font-medium text-foreground">{label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

function Services() {
  const services = [
    {
      icon: Truck,
      title: "Trucking & Goods Transport",
      desc: "Dependable trucking for general cargo, palletized loads, and business-to-business deliveries across the Eastern Province and Kingdom-wide.",
    },
    {
      icon: HardHat,
      title: "Heavy Equipment Transport",
      desc: "Specialized transport for excavators, loaders, generators, and oversized machinery with proper securing and route planning.",
    },
    {
      icon: Boxes,
      title: "Construction Material Transport",
      desc: "Reliable delivery of cement, steel, blocks, sand, and finishing materials to active job sites on schedule.",
    },
    {
      icon: Warehouse,
      title: "Warehouse & Yard Transport Support",
      desc: "Yard handling, container shuffling, and short-haul support for warehouses, distribution centers, and storage facilities.",
    },
    {
      icon: Factory,
      title: "Industrial & Commercial Logistics",
      desc: "Coordinated logistics for factories, plants, and commercial operators that need consistent, on-time trucking partners.",
    },
    {
      icon: Navigation,
      title: "Local Transport in Dammam",
      desc: "Same-day local moves within Dammam, Khobar, and Dhahran with experienced drivers who know the routes and industrial zones.",
    },
  ];

  return (
    <section id="services" className="py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Our Services"
          title="Transport solutions built for business"
          subtitle="From single-truck deliveries to ongoing fleet support, we move goods, equipment, and materials for businesses across Saudi Arabia."
        />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map(({ icon: Icon, title, desc }) => (
            <div
              key={title}
              className="group rounded-xl border border-border bg-card p-6 transition hover:border-secondary hover:shadow-lg"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary text-primary-foreground transition group-hover:bg-secondary">
                <Icon className="h-6 w-6" />
              </div>
              <h3 className="mt-5 text-lg font-bold text-foreground">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function WhyUs() {
  const points = [
    "Reliable transport coordination from dispatch to delivery",
    "Local Dammam presence with deep knowledge of industrial zones",
    "Suitable for factories, construction, and industrial operations",
    "Easy phone and WhatsApp contact for quick quotes",
    "Professional transport yard with organized fleet support",
    "Trusted Google reputation — 4.6 stars from 89 reviews",
  ];

  return (
    <section id="why" className="bg-primary py-20 text-primary-foreground sm:py-24">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:items-center lg:gap-16 lg:px-8">
        <div>
          <div className="text-sm font-semibold uppercase tracking-wider text-secondary">Why Choose Us</div>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">
            A transport partner Saudi businesses rely on
          </h2>
          <p className="mt-4 text-base text-white/75">
            We focus on what matters most for industrial and commercial clients: showing up on time, communicating clearly, and handling every load with care.
          </p>

          <ul className="mt-8 space-y-3">
            {points.map((p) => (
              <li key={p} className="flex items-start gap-3">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-secondary" />
                <span className="text-sm text-white/90">{p}</span>
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={`tel:${PHONE_TEL}`}
              className="inline-flex items-center gap-2 rounded-md bg-secondary px-5 py-3 text-sm font-semibold text-secondary-foreground hover:opacity-95"
            >
              <Phone className="h-4 w-4" /> Call {PHONE}
            </a>
            <a
              href={WHATSAPP}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-md border border-white/30 px-5 py-3 text-sm font-semibold text-white hover:bg-white/10"
            >
              <MessageCircle className="h-4 w-4" /> WhatsApp
            </a>
          </div>
        </div>

        <div className="relative overflow-hidden rounded-2xl border border-white/10 shadow-2xl">
          <img
            src={yardImg}
            alt="ALHABBAS transport yard with fleet of trucks"
            loading="lazy"
            width={1600}
            height={900}
            className="h-full w-full object-cover"
          />
          <div className="absolute bottom-4 left-4 right-4 rounded-lg bg-black/55 p-4 backdrop-blur">
            <div className="text-xs uppercase tracking-wider text-secondary">Our Yard</div>
            <div className="mt-1 text-sm font-semibold text-white">
              Organized fleet and yard operations in Dammam 34321
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Industries() {
  const items = [
    { icon: HardHat, label: "Construction Companies" },
    { icon: Factory, label: "Factories & Warehouses" },
    { icon: Fuel, label: "Oil & Gas Suppliers" },
    { icon: Building2, label: "Building Material Companies" },
    { icon: Package, label: "Import / Export Businesses" },
    { icon: ShoppingBag, label: "Commercial Businesses" },
  ];
  return (
    <section id="industries" className="py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Industries Served"
          title="Trusted across Saudi Arabia's key sectors"
          subtitle="We support the businesses that keep the Eastern Province moving — from construction sites to industrial supply chains."
        />
        <div className="mt-12 grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-3 lg:grid-cols-6">
          {items.map(({ icon: Icon, label }) => (
            <div
              key={label}
              className="flex flex-col items-center rounded-xl border border-border bg-card p-6 text-center transition hover:border-secondary hover:shadow-md"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-secondary/10 text-secondary">
                <Icon className="h-6 w-6" />
              </div>
              <div className="mt-3 text-sm font-semibold text-foreground">{label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function LocationSection() {
  return (
    <section id="location" className="bg-muted/40 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Find Us"
          title="Visit Our Transport Yard in Dammam"
          subtitle="Located in Dammam 34321, Saudi Arabia. Get in touch to coordinate pickups, dispatch, or yard visits."
        />

        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <div className="overflow-hidden rounded-xl border border-border shadow-sm">
              <iframe
                title="ALHABBAS Trading & Transport Yard location"
                src="https://www.google.com/maps?q=Dammam%2034321%20Saudi%20Arabia&output=embed"
                width="100%"
                height="420"
                style={{ border: 0 }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
          <div className="rounded-xl border border-border bg-card p-6">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-md bg-secondary text-secondary-foreground">
                <MapPin className="h-5 w-5" />
              </div>
              <div>
                <div className="text-sm font-semibold text-foreground">Transport Yard</div>
                <div className="text-xs text-muted-foreground">Dammam 34321, Saudi Arabia</div>
              </div>
            </div>
            <div className="mt-5 space-y-3 text-sm text-muted-foreground">
              <div>
                <div className="text-xs uppercase tracking-wider text-foreground/70">Plus Code</div>
                <div className="mt-1 font-medium text-foreground">7XXM+JG Dammam, Saudi Arabia</div>
              </div>
              <div>
                <div className="text-xs uppercase tracking-wider text-foreground/70">Phone</div>
                <a href={`tel:${PHONE_TEL}`} className="mt-1 block font-medium text-foreground hover:text-secondary">
                  {PHONE}
                </a>
              </div>
              <div>
                <div className="text-xs uppercase tracking-wider text-foreground/70">Rating</div>
                <div className="mt-1 flex items-center gap-2 font-medium text-foreground">
                  <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" /> 4.6 · 89 reviews
                </div>
              </div>
            </div>
            <a
              href={MAPS}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-md bg-primary px-4 py-3 text-sm font-semibold text-primary-foreground hover:opacity-95"
            >
              <Navigation className="h-4 w-4" /> Open in Google Maps
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function ContactCTA() {
  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-gradient-to-br from-primary via-primary to-secondary py-20 text-white sm:py-24"
    >
      <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <h2 className="text-3xl font-extrabold tracking-tight sm:text-5xl">
          Need Reliable Transport in Dammam?
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-base text-white/85 sm:text-lg">
          Contact ALHABBAS Trading & Transport Yard today for trucking, yard, and business transport support. We respond quickly by phone and WhatsApp.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <a
            href={`tel:${PHONE_TEL}`}
            className="inline-flex items-center gap-2 rounded-md bg-white px-6 py-3 text-sm font-semibold text-primary shadow-lg hover:bg-white/90"
          >
            <Phone className="h-4 w-4" /> Call {PHONE}
          </a>
          <a
            href={WHATSAPP}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-md border border-white/40 bg-white/10 px-6 py-3 text-sm font-semibold text-white backdrop-blur hover:bg-white/20"
          >
            <MessageCircle className="h-4 w-4" /> WhatsApp {PHONE}
          </a>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-border bg-primary text-primary-foreground">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-3 lg:px-8">
        <div>
          <div className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-md bg-secondary text-secondary-foreground">
              <Truck className="h-5 w-5" />
            </div>
            <div className="leading-tight">
              <div className="text-sm font-bold">ALHABBAS</div>
              <div className="text-xs text-white/70">Trading & Transport Yard</div>
            </div>
          </div>
          <p className="mt-4 max-w-sm text-sm text-white/70">
            Trucking & transport company supporting construction, industrial, and commercial businesses across Dammam and Saudi Arabia.
          </p>
        </div>

        <div>
          <div className="text-xs uppercase tracking-wider text-secondary">Contact</div>
          <ul className="mt-3 space-y-2 text-sm text-white/85">
            <li className="flex items-start gap-2">
              <MapPin className="mt-0.5 h-4 w-4 text-secondary" />
              Dammam 34321, Saudi Arabia
            </li>
            <li className="flex items-center gap-2">
              <Phone className="h-4 w-4 text-secondary" />
              <a href={`tel:${PHONE_TEL}`} className="hover:text-white">{PHONE}</a>
            </li>
            <li className="flex items-center gap-2">
              <MessageCircle className="h-4 w-4 text-secondary" />
              <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="hover:text-white">
                WhatsApp
              </a>
            </li>
          </ul>
        </div>

        <div>
          <div className="text-xs uppercase tracking-wider text-secondary">Business</div>
          <ul className="mt-3 space-y-2 text-sm text-white/85">
            <li>Trucking & Transport Company</li>
            <li>Heavy Equipment Transport</li>
            <li>Industrial & Commercial Logistics</li>
            <li className="flex items-center gap-2">
              <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" /> 4.6 · 89 Google Reviews
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto max-w-7xl px-4 py-5 text-center text-xs text-white/60 sm:px-6 lg:px-8">
          © {new Date().getFullYear()} ALHABBAS Trading & Transport Yard. All rights reserved.
        </div>
      </div>
    </footer>
  );
}

function SectionHeading({
  eyebrow,
  title,
  subtitle,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
}) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      <div className="text-sm font-semibold uppercase tracking-wider text-secondary">{eyebrow}</div>
      <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">{title}</h2>
      {subtitle && <p className="mt-3 text-base text-muted-foreground">{subtitle}</p>}
    </div>
  );
}
