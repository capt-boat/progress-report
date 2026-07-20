import { getProgressTracker, isUsingLiveSheet } from "@/lib/sheets";
import RosterTable from "@/components/admin/RosterTable";

export const revalidate = 60;

export default async function AdminDashboardPage() {
  const records = await getProgressTracker();
  const live = isUsingLiveSheet();

  return (
    <main className="min-h-screen px-4 py-8 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="mb-6 flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="font-heading text-[11px] font-black uppercase tracking-[3px] text-teal">STAGE Swim Academy</p>
            <h1 className="mt-1 font-heading text-2xl font-extrabold text-white">Coach Dashboard</h1>
            <p className="mt-1 text-xs text-white/45">
              {live ? "Live data from Google Sheets" : "Showing sample CSV data — connect a Google Sheet in .env.local to go live"}
            </p>
          </div>
          <form action="/api/admin-logout" method="POST">
            <button
              type="submit"
              className="rounded-full border border-white/15 px-4 py-2 text-xs font-bold text-white/70 hover:border-white/30 hover:text-white"
            >
              Log out
            </button>
          </form>
        </div>

        <RosterTable records={records} />
      </div>
    </main>
  );
}
