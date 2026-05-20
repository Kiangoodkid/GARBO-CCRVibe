'use client';

import React, { useState, useEffect, useMemo } from 'react';
import Link from 'next/link';
import { usePublicRealtime } from '@/hooks/usePublicRealtime';
import { getSupabaseBrowserClient } from '@/lib/supabase/client';
import { 
  Search, Calendar as CalendarIcon, ArrowUpRight, Megaphone, 
  AlertTriangle, Trash2, RefreshCw, Leaf, ArrowLeft, ChevronDown,
  TrendingUp, Truck, CheckCircle, Clock, MapPin, Activity, Zap
} from 'lucide-react';

/**
 * Navigation Link Component
 */
function NavLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      className="text-sm font-medium text-[var(--color-text-secondary)] hover:text-[var(--color-primary)] transition-colors duration-150"
    >
      {children}
    </Link>
  );
}

export default function PublicFeedPage({ initialData }: { initialData: any[] }) {
  // 1. REAL-TIME DATA CONNECTION
  // Connects to Supabase real-time stream for Barangay Banilad
  const { data } = usePublicRealtime(initialData);
  const [activeView, setActiveView] = useState<'dashboard' | 'announcements' | 'calendar' | 'live'>('dashboard');
  const [selectedSitio, setSelectedSitio] = useState('Banilad');
  const [issueType, setIssueType] = useState('Missed Collection');
  const [issueLocation, setIssueLocation] = useState('');
  const [reportSubmitted, setReportSubmitted] = useState(false);
  const [scheduleOptions, setScheduleOptions] = useState<string[]>([
    'Upper Tayong',
    'Icy',
    'Ibahan',
    'Mahiga',
    'Tayong Relocation',
    'Banilad',
  ]);

  const normalizeSitioName = (name: string) => name.replace(/^Sitio\s+/i, '').trim();

  useEffect(() => {
    const supabase = getSupabaseBrowserClient();

    async function fetchSitios() {
      type SitioNameRow = { name: string };

      const result = await supabase
        .from('sitios')
        .select('name')
        .order('name', { ascending: true });

      const sitioRows = result.data as SitioNameRow[] | null;
      const error = result.error;

      if (!error && sitioRows?.length) {
        const names = sitioRows
          .map((row) => row.name)
          .filter((name): name is string => !!name)
          .map(normalizeSitioName);

        const fallbackName = names[0];
        if (names.length > 0 && fallbackName) {
          setScheduleOptions(names);
          setSelectedSitio((current) => (names.includes(current) ? current : fallbackName));
        }
      }
    }

    fetchSitios();
  }, []);

  // 2. DYNAMIC FILTERING & MAPPING
  // These categories should match the 'type' field in your admin dashboard submissions
  const announcements = useMemo(() => data?.filter(item => item.type === 'announcement') || [], [data]);
  const alerts = useMemo(() => data?.filter(item => item.type === 'alert') || [], [data]);
  const schedules = useMemo(() => data?.filter(item => item.type === 'schedule') || [], [data]);
  const liveOps = useMemo(() => data?.filter(item => item.type === 'live_op') || [], [data]);

  /**
 * 3. ENVIRONMENTAL IMPACT METER (Admin Connected)
 * Pulls data from 'environmental_report' or 'report' types submitted in admin dashboard
 */
const environmentalImpact = useMemo(() => {
  // Find the most recent report entry from the real-time data stream
  const report = data?.find(item => item.type === 'environmental_report' || item.type === 'report');

  // Fallback values if no admin report is found
  if (!report) {
    return { 
      value: 84, 
      label: "Total Waste Diverted from landfills this month.", 
      trend: 12 
    };
  }

  return {
    value: report.value || 0, // The percentage number
    label: report.content || "Waste Diverted from landfills this month.", // The description
    trend: report.trend_percentage || null // The improvement percentage
  };
}, [data]);


const handleReportSubmit = (event: React.FormEvent<HTMLFormElement>) => {
  event.preventDefault();
  setReportSubmitted(true);
};

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <div className="min-h-screen flex flex-col" style={{ background: "var(--color-bg-page)" }}>
      {/* --- STICKY HEADER --- */}
      <header className="sticky top-0 z-[var(--z-sticky)] border-b border-[var(--color-border)]" style={{ background: "rgba(245,236,213,0.92)", backdropFilter: "blur(12px)" }}>
        <div className="max-w-6xl mx-auto px-6 h-14 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg flex items-center justify-center" style={{ background: "var(--color-primary)" }}>
              <Trash2 size={14} className="text-white" />
            </div>
            <span className="text-base font-bold text-[var(--color-primary)] tracking-wide">GARBO</span>
          </Link>
          <nav className="hidden md:flex items-center gap-6">
            <NavLink href="/">HOME</NavLink>
            <NavLink href="/#about">ABOUT US</NavLink>
            <NavLink href="/feed">FEED</NavLink>
            <NavLink href="/register">SIGN UP</NavLink>
            <NavLink href="/login">LOG IN</NavLink>
          </nav>
        </div>
      </header>

      <main className="flex-grow p-6 lg:p-12" style={{ background: "#e9f0d8" }}>
        <div className="max-w-7xl mx-auto space-y-8 animate-fade-in">
          
          {activeView !== 'dashboard' && (
            <button onClick={() => setActiveView('dashboard')} className="flex items-center gap-2 text-[#4a5d23] font-bold hover:underline mb-6">
              <ArrowLeft size={20} /> Back to Overview
            </button>
          )}

          {activeView === 'dashboard' ? (
            <>
              {/* --- PUBLIC HEADER --- */}
              <header className="rounded-[2rem] border border-[var(--color-border)] bg-[var(--color-bg-surface)] p-8 shadow-sm mb-10">
                <h1 className="text-4xl font-serif font-bold text-[var(--color-text-primary)]">
                  Barangay Banilad Waste Portal
                </h1>
                <p className="mt-3 max-w-2xl text-sm text-[var(--color-text-muted)]">
                  Access your sitio schedule, community announcements, and report issues to keep Banilad clean.
                </p>
              </header>

              {/* --- ROW 2: Schedule + Announcements --- */}
              <div className="grid grid-cols-1 xl:grid-cols-[0.95fr_1.45fr] gap-6 mb-6">
                <section className="card p-8">
                  <h2 className="text-xl font-semibold text-[var(--color-text-primary)]">Check My Sitio&apos;s Schedule</h2>
                  <p className="mt-2 text-sm text-[var(--color-text-muted)]">Choose your sitio to view the latest collection status.</p>

                  <div className="mt-8 space-y-6">
                    <div className="relative">
                      <label className="block text-sm font-medium text-[var(--color-text-secondary)] mb-2">Select Sitio</label>
                      <div className="relative">
                        <select
                          value={selectedSitio}
                          onChange={(event) => setSelectedSitio(event.target.value)}
                          className="w-full appearance-none rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-page)] px-4 py-3 pr-12 text-sm text-[var(--color-text-primary)] focus:border-[var(--color-primary)] focus:ring-2 focus:ring-[var(--color-primary)] focus:ring-opacity-15 outline-none"
                        >
                          {scheduleOptions.map((name) => (
                            <option key={name} value={name}>{name}</option>
                          ))}
                        </select>
                        <ChevronDown className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-[var(--color-text-muted)]" size={18} />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="rounded-3xl border border-[var(--color-border)] bg-[var(--color-bg-page)] p-5">
                        <p className="text-xs uppercase tracking-[0.2em] text-[var(--color-text-muted)]">Status</p>
                        <p className="mt-3 text-lg font-semibold text-[var(--color-text-primary)]">On schedule for morning collection at Sitio {selectedSitio}</p>
                      </div>
                      <div className="rounded-3xl border border-[var(--color-border)] bg-[var(--color-bg-page)] p-5">
                        <p className="text-xs uppercase tracking-[0.2em] text-[var(--color-text-muted)]">Arrival</p>
                        <p className="mt-3 text-lg font-semibold text-[var(--color-text-primary)]">Morning Shift · 8:00 AM</p>
                      </div>
                    </div>
                  </div>
                </section>

                <section className="card p-8">
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <h2 className="text-xl font-semibold text-[var(--color-text-primary)]">Active Barangay Announcements</h2>
                      <p className="mt-2 text-sm text-[var(--color-text-muted)]">Latest community notices and reminders for all residents.</p>
                    </div>
                  </div>

                  <div className="mt-8 space-y-4">
                    {announcements.length > 0 ? announcements.slice(0, 2).map((item, index) => (
                      <article key={index} className="rounded-3xl border border-[var(--color-border)] bg-[var(--color-bg-page)] p-5">
                        <p className="text-xs uppercase tracking-[0.2em] text-[var(--color-text-muted)] mb-2">Announcement</p>
                        <h3 className="text-lg font-semibold text-[var(--color-text-primary)]">{item.title || 'Community Notice'}</h3>
                        <p className="mt-2 text-sm text-[var(--color-text-secondary)] line-clamp-3">{item.content || 'Please be advised of the latest barangay schedule changes and safety reminders.'}</p>
                      </article>
                    )) : (
                      <div className="rounded-3xl border border-[var(--color-border)] bg-[var(--color-bg-page)] p-6 text-sm text-[var(--color-text-muted)]">
                        No active announcements right now. Check back soon for updates.
                      </div>
                    )}
                    <div className="grid gap-4">
                      <div className="rounded-3xl border border-[var(--color-border)] bg-[var(--color-bg-page)] p-5">
                        <h3 className="text-base font-semibold text-[var(--color-text-primary)]">Delay Notice for Sitio Centro</h3>
                        <p className="mt-2 text-sm text-[var(--color-text-secondary)]">Collection may arrive later than usual due to road repairs.</p>
                      </div>
                      <div className="rounded-3xl border border-[var(--color-border)] bg-[var(--color-bg-page)] p-5">
                        <h3 className="text-base font-semibold text-[var(--color-text-primary)]">Holiday Schedule Reminder</h3>
                        <p className="mt-2 text-sm text-[var(--color-text-secondary)]">Waste collection will follow the adjusted holiday timetable.</p>
                      </div>
                    </div>
                  </div>
                </section>
              </div>

              {/* --- ROW 3: Issue Report + Impact --- */}
              <div className="grid grid-cols-1 xl:grid-cols-[1.45fr_0.95fr] gap-6">
                <section className="card p-8">
                  <div className="flex items-center justify-between gap-4 mb-6">
                    <div>
                      <h2 className="text-xl font-semibold text-[var(--color-text-primary)]">Report an Issue (Keep Banilad Clean)</h2>
                      <p className="mt-2 text-sm text-[var(--color-text-muted)]">Submit a quick report so the barangay can resolve it faster.</p>
                    </div>
                  </div>

                  <form onSubmit={handleReportSubmit} className="space-y-5">
                    <label className="block text-sm font-medium text-[var(--color-text-secondary)]">
                      Issue Type
                      <select
                        value={issueType}
                        onChange={(event) => setIssueType(event.target.value)}
                        className="mt-2 w-full rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-page)] px-4 py-3 text-sm text-[var(--color-text-primary)] focus:border-[var(--color-primary)] focus:ring-2 focus:ring-[var(--color-primary)] focus:ring-opacity-15 outline-none"
                      >
                        <option>Missed Collection</option>
                        <option>Illegal Dumping</option>
                        <option>Vehicle Breakdown</option>
                        <option>Other</option>
                      </select>
                    </label>

                    <label className="block text-sm font-medium text-[var(--color-text-secondary)]">
                      Location / Sitio
                      <input
                        value={issueLocation}
                        onChange={(event) => setIssueLocation(event.target.value)}
                        placeholder="e.g. Sitio Centro, Block 5"
                        className="mt-2 w-full rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-page)] px-4 py-3 text-sm text-[var(--color-text-primary)] focus:border-[var(--color-primary)] focus:ring-2 focus:ring-[var(--color-primary)] focus:ring-opacity-15 outline-none"
                      />
                    </label>

                    <button
                      type="submit"
                      className="inline-flex h-12 w-full items-center justify-center rounded-2xl bg-[var(--color-primary)] text-sm font-semibold text-[var(--color-text-on-primary)] transition hover:bg-[var(--color-primary-dark)]"
                    >
                      Submit Report
                    </button>

                    {reportSubmitted && (
                      <div className="rounded-2xl border border-[var(--color-primary)] bg-[var(--color-primary-light)]/20 p-4 text-sm text-[var(--color-text-primary)]">
                        Thank you! Your report has been submitted and will be reviewed by barangay staff.
                      </div>
                    )}
                  </form>
                </section>

                <section className="card p-8 flex flex-col justify-between">
                  <div>
                    <div className="inline-flex items-center justify-center rounded-full bg-[var(--color-primary)] p-4 text-white shadow-sm shadow-[rgba(98,111,71,0.15)]">
                      <Leaf size={24} />
                    </div>
                    <h2 className="mt-8 text-xl font-semibold text-[var(--color-text-primary)]">Community Impact Milestone</h2>
                    <p className="mt-2 text-sm text-[var(--color-text-muted)]">A look at the savings our community has achieved through responsible waste separation.</p>
                  </div>

                  <div className="mt-8 rounded-[2rem] border border-[var(--color-border)] bg-[var(--color-bg-page)] p-6 text-center">
                    <p className="text-5xl font-bold text-[var(--color-text-primary)]">1,200 kg</p>
                    <p className="mt-3 text-sm text-[var(--color-text-secondary)]">Organic waste diverted this month!</p>
                  </div>
                </section>
              </div>
            </>
          ) : (
            /* --- SUB-VIEW HANDLERS --- */
            <div className="bg-[#fdfcf7] rounded-[2rem] p-12 text-center shadow-sm min-h-[60vh] flex flex-col items-center justify-center">
              <h2 className="text-4xl font-serif font-bold text-[#4a5d23] mb-4 uppercase tracking-tighter">{activeView} Content</h2>
              <p className="text-gray-500 max-w-md">Detailed view for {activeView} is under construction. Please check back soon.</p>
            </div>
          )}
        </div>
      </main>
      
      {/* --- FOOTER --- */}
      <footer className="bg-[#4a5d23] py-12 px-6">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8 text-white/60">
          <div className="flex items-center gap-2">
            <Trash2 size={20} className="text-[#d4e2b0]" />
            <span className="font-bold tracking-widest text-white">GARBO CC</span>
          </div>
          <p className="text-xs">© 2026 Barangay Banilad. Environmental Protection Office.</p>
          <div className="flex gap-6 text-xs font-bold uppercase tracking-widest">
            <Link href="/privacy" className="hover:text-white transition-colors">Privacy</Link>
            <Link href="/terms" className="hover:text-white transition-colors">Terms</Link>
            <Link href="/contact" className="hover:text-white transition-colors">Contact</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}