"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { LEVELS } from "@/lib/curriculum";
import StatusPill from "./StatusPill";
import type { ProgressRecord } from "@/types/progress";

const ALL = "all";

export default function RosterTable({ records }: { records: ProgressRecord[] }) {
  const [coachFilter, setCoachFilter] = useState<string>(ALL);
  const [levelFilter, setLevelFilter] = useState<string>(ALL);

  const coaches = useMemo(
    () => Array.from(new Set(records.map((r) => r.coach))).sort((a, b) => a.localeCompare(b)),
    [records]
  );

  const levelsPresent = useMemo(() => {
    const present = new Set(records.map((r) => r.currentLevel));
    return LEVELS.filter((l) => present.has(l));
  }, [records]);

  const filtered = records.filter(
    (r) => (coachFilter === ALL || r.coach === coachFilter) && (levelFilter === ALL || r.currentLevel === levelFilter)
  );

  return (
    <div>
      <div className="mb-4 flex flex-wrap items-center gap-3">
        <FilterSelect label="Coach" value={coachFilter} onChange={setCoachFilter} options={coaches} />
        <FilterSelect label="Level" value={levelFilter} onChange={setLevelFilter} options={levelsPresent} />
        <span className="ml-auto text-xs text-white/40">
          {filtered.length} of {records.length} students
        </span>
      </div>

      <div className="overflow-x-auto rounded-2xl border border-teal/20 bg-white/5">
        <table className="w-full min-w-[720px] border-collapse text-sm">
          <thead>
            <tr className="border-b border-white/10 text-left text-xs uppercase tracking-wide text-white/50">
              <th className="px-4 py-3 font-heading">Student</th>
              <th className="px-4 py-3 font-heading">Level</th>
              <th className="px-4 py-3 font-heading">Coach</th>
              <th className="px-4 py-3 font-heading">% Complete</th>
              <th className="px-4 py-3 font-heading">Status</th>
              <th className="px-4 py-3 font-heading">Advancement</th>
              <th className="px-4 py-3 font-heading text-right">Parent Link</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((r) => (
              <tr key={r.id} className="border-b border-white/5 text-white/90 last:border-0 hover:bg-white/[0.03]">
                <td className="px-4 py-3 font-semibold">{r.studentName}</td>
                <td className="px-4 py-3">
                  <span className="rounded-full bg-white/10 px-2.5 py-1 text-xs font-bold text-white/80">{r.currentLevel}</span>
                </td>
                <td className="px-4 py-3 text-white/70">{r.coach}</td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-2">
                    <div className="h-1.5 w-16 overflow-hidden rounded-full bg-white/10">
                      <div className="h-full rounded-full bg-teal" style={{ width: `${r.percentComplete}%` }} />
                    </div>
                    <span className="text-xs text-white/60">{r.percentComplete}%</span>
                  </div>
                </td>
                <td className="px-4 py-3">
                  <StatusPill statusKey={r.statusKey} label={r.statusLabelEn} />
                </td>
                <td className="px-4 py-3">
                  {r.advancementFlag ? (
                    <span className="text-xs font-bold text-emerald-300">✓ YES</span>
                  ) : (
                    <span className="text-xs text-white/30">—</span>
                  )}
                </td>
                <td className="px-4 py-3 text-right">
                  <Link href={`/student/${r.id}`} target="_blank" className="text-xs font-bold text-teal hover:underline">
                    View →
                  </Link>
                </td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr>
                <td colSpan={7} className="px-4 py-8 text-center text-sm text-white/40">
                  No students match these filters.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function FilterSelect({
  label,
  value,
  onChange,
  options,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  options: string[];
}) {
  return (
    <label className="flex items-center gap-2 text-xs font-bold text-white/60">
      {label}
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="rounded-lg border border-white/15 bg-black/30 px-2.5 py-1.5 text-xs font-semibold text-white outline-none focus:border-teal"
      >
        <option value={ALL}>All</option>
        {options.map((opt) => (
          <option key={opt} value={opt}>
            {opt}
          </option>
        ))}
      </select>
    </label>
  );
}
