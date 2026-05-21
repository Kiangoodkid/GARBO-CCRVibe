import type { Metadata }   from "next";
import { createSupabaseServerClientReadOnly } from "../../../../supabase/server";
import { getOperations }   from "@/services/operations.service";
import { getSchedules, getSitios } from "@/services/schedules.service";
import { LogbookClient }   from "./LogbookClient";
import { daysAgoISO, todayISO } from "@/lib/utils/date";

export const metadata: Metadata = { title: "Logbook" };
export const revalidate = 30;

export default async function LogbookPage({
  searchParams,
}: {
  searchParams: { search?: string | string[] };
}) {
  const supabase = await createSupabaseServerClientReadOnly();
  const rawSearch = Array.isArray(searchParams.search)
    ? searchParams.search[0]
    : searchParams.search;
  const searchQuery = rawSearch?.trim() || null;

  // Default: show last 30 days
  const [operations, sitios] = await Promise.all([
    getOperations(supabase, {
      dateRange: { from: daysAgoISO(30), to: todayISO() },
      sitioId:   null,
      status:    null,
      query:     searchQuery,
    }),
    getSitios(supabase),
  ]);

  const scheduleMatches = searchQuery ? await getSchedules(supabase, { query: searchQuery }) : [];
  const sitioMatches = searchQuery ? await getSitios(supabase, searchQuery) : [];

  return (
    <LogbookClient
      operations={operations}
      sitios={sitios}
      searchQuery={searchQuery}
      scheduleMatches={scheduleMatches}
      sitioMatches={sitioMatches}
    />
  );
}