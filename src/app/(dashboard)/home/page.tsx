import type { Metadata } from "next";
import Link from "next/link";
import { createSupabaseServerClientReadOnly } from "../../../../supabase/server";
import type { SupabaseClient } from "@supabase/supabase-js";
import { getDashboardKPIs, getTodayRoutes } from "@/services/dashboard.service";
import { StatusPill } from "@/components/atoms/StatusPill";
import { formatDateWithDay, todayISO } from "@/lib/utils/date";
import type { Database } from "@/types/database.types";
import type { OperationStatus } from "@/types/app.types";

export const metadata: Metadata = { title: "Home" };
export const revalidate = 60;

export default async function HomePage() {
  const supabase = await createSupabaseServerClientReadOnly();

  const [kpis, todayRoutes, { data: { user } }] = await Promise.all([
    getDashboardKPIs(supabase as unknown as SupabaseClient<Database>),
    getTodayRoutes(supabase as unknown as SupabaseClient<Database>),
    supabase.auth.getUser(),
  ]);

  const adminName = user?.email?.split("@")[0]?.split(".")?.[0] ?? "Admin";
  const greeting = getGreeting();
  const dateLabel = formatDateWithDay(todayISO());

  const totalRoutes =
    kpis.pendingRoutes + kpis.completedToday + kpis.delayedToday + kpis.missedToday;

  const statusCounts = todayRoutes.reduce(
    (acc, route) => {
      acc[route.status] += 1;
      return acc;
    },
    {
      Pending: 0,
      Completed: 0,
      Delayed: 0,
      Missed: 0,
    } as Record<OperationStatus, number>
  );

  return (
    <div className="animate-fade-in max-w-[1360px]">
      {/* Row 1 — Welcome Header + Global Search */}
      <div className="space-y-4 mb-8">
        <div className="space-y-3">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[var(--color-primary)]">
            Admin homepage
          </p>
          <div className="space-y-2">
            <h1 className="text-3xl font-semibold text-[var(--color-text-primary)]">
              {greeting} <span className="text-[var(--color-primary)] capitalize">{adminName}</span>
            </h1>
            <p className="max-w-2xl text-sm text-[var(--color-text-muted)]">
              {dateLabel} · {totalRoutes} routes scheduled today · {kpis.openIncidents} open incidents.
            </p>
          </div>
        </div>
      </div>

      {/* Row 2 — Four-column KPI box grid */}
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4 mb-8">
        <div className="card p-5">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--color-text-muted)]">
            Today&apos;s Routes
          </span>
          <p className="mt-4 text-3xl font-semibold text-[var(--color-text-primary)]">
            {totalRoutes}
          </p>
          <p className="mt-3 text-sm text-[var(--color-text-secondary)]">
            Total routes today · {kpis.sitiosDeployed} active sitios deployed
          </p>
        </div>

        <div className="card p-5">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--color-text-muted)]">
            Completion Rate
          </span>
          <p className="mt-4 text-3xl font-semibold text-[var(--color-text-primary)]">
            {kpis.completionRate}%
          </p>
          <div className="mt-5 h-2.5 overflow-hidden rounded-full bg-[var(--color-bg-table-stripe)]">
            <div
              className="h-full rounded-full bg-[var(--color-primary)] transition-all duration-300"
              style={{ width: `${kpis.completionRate}%` }}
            />
          </div>
          <p className="mt-3 text-sm text-[var(--color-text-secondary)]">
            Progress across today&apos;s active collection routes.
          </p>
        </div>

        <div className="card p-5">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--color-text-muted)]">
            Open Incidents
          </span>
          <p className="mt-4 text-3xl font-semibold text-[var(--color-text-primary)]">
            {kpis.openIncidents}
          </p>
          <p className="mt-3 text-sm text-[var(--color-text-secondary)]">
            Active alerts from the last 7 days.
          </p>
        </div>

        <div className="card p-5">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--color-text-muted)]">
            Organic Waste
          </span>
          <p className="mt-4 text-3xl font-semibold text-[var(--color-text-primary)]">
            {kpis.totalWasteKg.toLocaleString(undefined, { maximumFractionDigits: 0 })} kg
          </p>
          <p className="mt-3 text-sm text-[var(--color-text-secondary)]">
            Month-to-date collection volume.
          </p>
        </div>
      </section>

      {/* Row 3 — Split grid (65% / 35%) */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-[1.65fr_1fr]">
        <section className="card p-5" aria-labelledby="sitio-progress-heading">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <h2
                id="sitio-progress-heading"
                className="text-lg font-semibold text-[var(--color-text-primary)]"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                Today&apos;s Live Sitio Progress
              </h2>
              <p className="mt-2 text-sm text-[var(--color-text-muted)]">
                Active sitios and live collection status for today.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-2 text-xs text-[var(--color-text-muted)]">
              <div className="rounded-full border border-[var(--color-border)] px-3 py-2">
                <span className="block text-[var(--color-text-primary)] font-semibold">
                  {statusCounts.Completed}
                </span>
                Completed
              </div>
              <div className="rounded-full border border-[var(--color-border)] px-3 py-2">
                <span className="block text-[var(--color-text-primary)] font-semibold">
                  {statusCounts.Pending}
                </span>
                Pending
              </div>
            </div>
          </div>

          <div className="mt-5 overflow-x-auto rounded-xl border border-[var(--color-border)]">
            <table className="min-w-full text-sm">
              <thead className="bg-[var(--color-bg-table-stripe)]">
                <tr>
                  <th className="px-4 py-3 text-left font-semibold text-[var(--color-text-secondary)]">
                    Sitio
                  </th>
                  <th className="px-4 py-3 text-left font-semibold text-[var(--color-text-secondary)]">
                    Route
                  </th>
                  <th className="px-4 py-3 text-left font-semibold text-[var(--color-text-secondary)]">
                    Status
                  </th>
                </tr>
              </thead>
              <tbody>
                {todayRoutes.map((route) => (
                  <tr key={route.operationId} className="border-t border-[var(--color-border)]">
                    <td className="px-4 py-3 font-medium text-[var(--color-text-primary)]">
                      {route.sitioName}
                    </td>
                    <td className="px-4 py-3 text-[var(--color-text-secondary)]">
                      {route.routeName}
                    </td>
                    <td className="px-4 py-3">
                      <StatusPill status={route.status} size="sm" />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="card p-5" aria-labelledby="quick-actions-heading">
          <div className="mb-5">
            <h2
              id="quick-actions-heading"
              className="text-lg font-semibold text-[var(--color-text-primary)]"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              Quick Actions Matrix
            </h2>
            <p className="mt-2 text-sm text-[var(--color-text-muted)]">
              Fast access to the most important admin actions.
            </p>
          </div>

          <div className="grid gap-3">
            <Link
              href="/alerts"
              className="inline-flex h-12 items-center justify-center rounded-xl bg-[var(--color-primary)] text-sm font-semibold text-[var(--color-text-on-primary)] transition hover:bg-[var(--color-primary-dark)] hover:text-[var(--color-text-on-primary)]"
            >
              + Log Incident
            </Link>
            <Link
              href="/announcements/new"
              className="inline-flex h-12 items-center justify-center rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-surface)] text-sm font-semibold text-[var(--color-text-primary)] transition hover:border-[var(--color-primary)] hover:text-[var(--color-primary)]"
            >
              + Post Notice
            </Link>
            <Link
              href="/schedule"
              className="inline-flex h-12 items-center justify-center rounded-xl bg-[var(--color-bg-surface)] text-sm font-semibold text-[var(--color-text-primary)] border border-[var(--color-border)] hover:border-[var(--color-primary)] hover:text-[var(--color-primary)] transition"
            >
              View Full Schedule
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}

function getGreeting(): string {
  const hour = new Date().getHours();
  if (hour < 12) return "Good morning,";
  if (hour < 18) return "Good afternoon,";
  return "Good evening,";
}
