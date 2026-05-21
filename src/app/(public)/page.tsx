/**
 * GARBO — Public Landing Page (Enhanced UI)
 * Matches Image 1 (Main2 screenshot) layout with elevated visual aesthetics.
 * - Public top nav: LOG IN | ABOUT US | HOME
 * - Hero section with "NO DUMPIN" imagery aesthetic
 * - "Our Approach" section
 * - Feature cards grid
 * - "Manage Waste. Monitor Better. Serve Smarter." tagline
 * - Footer
 *
 * This page is publicly accessible (no auth required).
 */

import type { Metadata } from "next";
import Link   from "next/link";
import { Trash2, Calendar, BarChart3, Megaphone, AlertTriangle, FileSpreadsheet, ShieldCheck, ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "GARBO — Manage Waste. Monitor Better. Serve Smarter.",
  description:
    "GARBO is a smart Waste Management and Monitoring System designed to help " +
    "barangay officials manage collection, inventory, and reporting more efficiently.",
};

// ─────────────────────────────────────────────────────────────────────────────
// Nav link
// ─────────────────────────────────────────────────────────────────────────────
function NavLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      className="text-xs font-bold tracking-wider text-[var(--color-text-secondary)] hover:text-[var(--color-primary)] transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)] rounded px-2 py-1"
    >
      {children}
    </Link>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Feature card
// ─────────────────────────────────────────────────────────────────────────────
function FeatureCard({
  icon: Icon, title, description,
}: { icon: React.ComponentType<{ className?: string; size?: number }>; title: string; description: string }) {
  return (
    <div
      className="group relative bg-[var(--color-bg-surface)] border border-[var(--color-border)] p-8 rounded-2xl flex flex-col gap-4 shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1"
    >
      {/* Decorative accent top boundary on card hover */}
      <div className="absolute top-0 left-0 right-0 h-1 rounded-t-2xl bg-[var(--color-primary)] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      
      <div 
        className="w-12 h-12 rounded-xl flex items-center justify-center transition-transform duration-300 group-hover:scale-110"
        style={{ background: "rgba(var(--color-primary-rgb, 79, 111, 82), 0.1)" }}
      >
        <Icon className="text-[var(--color-primary)] animate-pulse-soft" size={24} />
      </div>

      <h3
        className="text-lg font-bold text-[var(--color-text-primary)] tracking-tight mt-2"
        style={{ fontFamily: "var(--font-heading)" }}
      >
        {title}
      </h3>
      <p className="text-sm text-[var(--color-text-muted)] leading-relaxed font-normal">
        {description}
      </p>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Page
// ─────────────────────────────────────────────────────────────────────────────
export default function LandingPage() {
  return (
    <div
      className="min-h-screen font-sans selection:bg-[var(--color-accent)] selection:text-[var(--color-primary-dark)]"
      style={{ background: "var(--color-bg-page)" }}
    >
      {/* ── Top Navigation ──────────────────────────────────────────── */}
      <header
        className="sticky top-0 z-[var(--z-sticky)] border-b border-[var(--color-border)] backdrop-blur-md"
        style={{ background: "rgba(245,236,213,0.85)" }}
      >
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          {/* Logo */}
          <Link
            href="/"
            className="flex items-center gap-2.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)] rounded-md p-1 group"
            aria-label="GARBO home"
          >
            <div
              className="w-8 h-8 rounded-lg flex items-center justify-center transition-transform duration-300 group-hover:rotate-12 shadow-sm"
              style={{ background: "var(--color-primary)" }}
            >
              <Trash2 size={16} className="text-white" aria-hidden="true" />
            </div>
            <span
              className="text-lg font-black text-[var(--color-primary)] tracking-widest"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              GARBO
            </span>
          </Link>

          {/* Nav links — matches Image 1 */}
          <nav className="flex items-center gap-1 md:gap-4" aria-label="Main navigation">
            <NavLink href="/">HOME</NavLink>
            <NavLink href="/#about">ABOUT US</NavLink>
            <NavLink href="/feed">FEED</NavLink>
            <NavLink href="/register">SIGN UP</NavLink>
            <Link
              href="/login"
              className="ml-2 text-xs font-bold tracking-wider px-4 py-2 rounded-lg border border-[var(--color-primary)] text-[var(--color-primary)] hover:bg-[var(--color-primary)] hover:text-white transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]"
            >
              LOG IN
            </Link>
          </nav>
        </div>
      </header>

      {/* ── Hero Section ─────────────────────────────────────────────── */}
      <section
        className="relative overflow-hidden flex items-center"
        style={{
          background: `linear-gradient(135deg, var(--color-primary) 0%, var(--color-primary-dark) 100%)`,
          minHeight: "520px",
        }}
        aria-label="Hero Introduction"
      >
        {/* Background diagonal lines texture */}
        <div
          className="absolute inset-0 opacity-10 pointer-events-none"
          style={{
            backgroundImage: `repeating-linear-gradient(
              45deg,
              rgba(255,255,255,0.05) 0px,
              rgba(255,255,255,0.05) 1px,
              transparent 1px,
              transparent 16px
            )`,
          }}
          aria-hidden="true"
        />

        {/* Dynamic backdrop orb blobs for deep modern aesthetic */}
        <div className="absolute -top-40 -right-40 w-96 h-96 rounded-full bg-white/5 blur-3xl pointer-events-none" />
        <div className="absolute -bottom-20 -left-20 w-80 h-80 rounded-full bg-[var(--color-accent)]/10 blur-3xl pointer-events-none" />

        <div className="relative max-w-6xl mx-auto px-6 py-16 md:py-24 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center w-full">
          {/* Text and Actions Left Column */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            <div
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-bold mb-6 border border-white/10 shadow-inner"
              style={{ background: "rgba(255,255,255,0.12)", color: "rgba(255,255,255,0.95)" }}
            >
              <span className="w-2 h-2 rounded-full bg-[var(--color-accent)] animate-ping" />
              Barangay Banilad · Digital Waste Monitoring
            </div>

            <h1
              className="text-5xl lg:text-6xl font-black text-white mb-6 tracking-tight drop-shadow-sm"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              GARBO
            </h1>

            <p className="text-base md:text-lg leading-relaxed mb-8 font-normal" style={{ color: "rgba(255,255,255,0.85)" }}>
              A specialized Waste Management and Monitoring System engineered to transform traditional manual tracking into a real-time digital workspace. Designed comprehensively for barangay officials to establish seamless control over collection itineraries, systematic reporting profiles, and asset accountability.
            </p>

            <Link
              href="/login"
              className="group inline-flex items-center gap-3 px-7 py-3.5 rounded-xl font-bold text-sm tracking-wide shadow-md transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-primary)] active:scale-95"
              style={{
                background:  "var(--color-accent)",
                color:       "var(--color-primary-dark)",
              }}
            >
              Access Dashboard 
              <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
            </Link>
          </div>

          {/* "NO DUMPIN" Signboard Component Right Column */}
          <div className="hidden lg:col-span-5 lg:flex justify-end">
            <div
              className="w-80 h-56 rounded-2xl flex flex-col items-center justify-center shadow-2xl relative overflow-hidden group border border-white/10 transition-transform duration-500 hover:rotate-1"
              style={{ background: "rgba(0,0,0,0.25)", backdropFilter: "blur(8px)" }}
              aria-label="No dumping authorization banner"
              role="img"
            >
              <div
                className="absolute inset-0 transition-opacity duration-300 group-hover:opacity-90"
                style={{
                  background: `linear-gradient(180deg, rgba(34,46,36,0.7) 0%, rgba(15,23,17,0.9) 100%)`,
                }}
              />
              {/* Internal Framing Border */}
              <div className="absolute inset-3 border border-white/10 rounded-xl pointer-events-none" />
              
              <p
                className="relative text-[3.25rem] font-black text-white text-center leading-none tracking-tighter filter drop-shadow-[0_4px_12px_rgba(0,0,0,0.6)]"
                style={{ fontFamily: "var(--font-heading)" }}
                aria-hidden="true"
              >
                NO<br />DUMPIN
              </p>
              <p className="relative mt-4 text-xs font-bold text-[rgba(255,255,255,0.5)] uppercase tracking-widest bg-black/30 px-3 py-1 rounded-full border border-white/5">
                Keep Banilad Clean
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── Our Approach ─────────────────────────────────────────────── */}
      <section id="about" className="max-w-4xl mx-auto px-6 py-24 text-center scroll-mt-16">
        <h2
          className="text-3xl font-extrabold text-[var(--color-text-primary)] mb-6 tracking-tight"
          style={{ fontFamily: "var(--font-heading)" }}
        >
          Our Approach
        </h2>
        <p className="text-[var(--color-text-muted)] leading-relaxed text-base md:text-lg max-w-2xl mx-auto font-normal mb-8">
          To support local government units in scaling clean, structured, and ecologically balanced workflows. By digitized tracking frameworks and refining data pipelines, GARBO drives local administrative visibility directly back into operational control and clear community transparency.
        </p>
        <div
          className="w-20 h-1 rounded-full mx-auto shadow-sm"
          style={{ background: "var(--color-secondary)" }}
          aria-hidden="true"
        />
      </section>

      {/* ── Challenge / Context Block ─────────────────────────────────── */}
      <section
        className="py-16 shadow-inner"
        style={{ 
          background: "var(--color-bg-surface)", 
          borderTop: "1px solid var(--color-border)", 
          borderBottom: "1px solid var(--color-border)" 
        }}
      >
        <div className="max-w-4xl mx-auto px-6">
          <p className="text-base text-[var(--color-text-muted)] leading-relaxed font-normal text-center italic">
            "We understand the exact administrative loops faced by local officers — from reconciling recurring neighborhood collection tasks to organizing incident documentation reports and processing audits. GARBO eliminates traditional bottlenecks with accessible interfaces, rigid relational integrity, and analytical insights."
          </p>
        </div>
      </section>

      {/* ── Feature Cards Grid ────────────────────────────────────────── */}
      <section className="max-w-6xl mx-auto px-6 py-24">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <FeatureCard
            icon={Calendar}
            title="Schedule Management"
            description="Build, optimize, and distribute localized automated itineraries per Sitio. Systems instantiate operational task blocks safely at automated cron boundaries."
          />
          <FeatureCard
            icon={BarChart3}
            title="Real-Time KPI Dashboard"
            description="Analyze workflow operations, outstanding tickets, and performance indicators live through centralized graphical summaries."
          />
          <FeatureCard
            icon={Megaphone}
            title="Public Announcements"
            description="Auto-format public announcements regarding unexpected disruptions or schedule variations, prepared instantly for dissemination boards."
          />
          <FeatureCard
            icon={AlertTriangle}
            title="Incident Logging"
            description="Enforce structured tracking of service disruptions or prohibited waste drop-offs with contextual indicators, location labels, and target parameters."
          />
          <FeatureCard
            icon={FileSpreadsheet}
            title="Reports & Export"
            description="Package compliant summary models into CSV or flat document layout files. Track volume analytics, completion indexes, and fuel distributions seamlessly."
          />
          <FeatureCard
            icon={ShieldCheck}
            title="Secure & Reliable"
            description="Enforced row-level validation access scopes safeguard operational writes to verified system administrators. Low-latency edge execution backed via optimized cloud architecture."
          />
        </div>
      </section>

      {/* ── Tagline Section ──────────────────────────────────────────── */}
      <section
        className="relative py-24 overflow-hidden text-center"
        style={{ background: "var(--color-primary)" }}
        aria-label="Action Directive Callout"
      >
        <div className="absolute inset-0 bg-black/5 pointer-events-none" />
        <div className="relative max-w-4xl mx-auto px-6 z-10">
          <h2
            className="text-4xl lg:text-5xl font-black text-white leading-tight tracking-tight"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            Manage Waste.{" "}
            <span style={{ color: "var(--color-accent)" }}>Monitor Better.</span>
            <br className="sm:hidden" />
            {" "}Serve{" "}
            <span
              style={{
                color:              "var(--color-accent)",
                textDecoration:     "underline",
                textUnderlineOffset:"8px",
              }}
            >
              Smarter.
            </span>
          </h2>
          <p className="mt-6 text-sm font-semibold tracking-wide text-white/70 uppercase">
            Built for Barangay Banilad by CCRVibe Tech
          </p>
          <div className="mt-10">
            <Link
              href="/login"
              className="inline-flex items-center justify-center px-10 py-4 rounded-xl font-bold text-sm tracking-wider shadow-lg transition-all duration-200 hover:-translate-y-0.5 hover:shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white active:scale-95"
              style={{ background: "var(--color-accent)", color: "var(--color-primary-dark)" }}
            >
              Get Started Now
            </Link>
          </div>
        </div>
      </section>

      {/* ── Footer ───────────────────────────────────────────────────── */}
      <footer
        className="border-t border-[var(--color-border)] py-8"
        style={{ background: "var(--color-bg-surface)" }}
      >
        <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-6 text-xs font-medium text-[var(--color-text-muted)]">
          <p>© {new Date().getFullYear()} GARBO. All system rights reserved.</p>
          <div className="flex gap-6 tracking-wide">
            <a href="#" className="hover:text-[var(--color-primary)] transition-colors duration-150">Privacy Policy</a>
            <a href="#" className="hover:text-[var(--color-primary)] transition-colors duration-150">Terms of Service</a>
            <a href="#" className="hover:text-[var(--color-primary)] transition-colors duration-150">Contact Us</a>
          </div>
        </div>
      </footer>
    </div>
  );
}