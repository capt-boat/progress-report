import fs from "node:fs";
import path from "node:path";
import { unstable_cache } from "next/cache";
import Papa from "papaparse";
import { parseProgressRows } from "@/lib/progress";
import type { ProgressRecord } from "@/types/progress";

const PROGRESS_TRACKER_TAB = "PROGRESS_TRACKER";
const PROGRESS_TRACKER_RANGE = `${PROGRESS_TRACKER_TAB}!A:Q`;
const SAMPLE_CSV_PATH = path.join(process.cwd(), "data", "progress_tracker.sample.csv");

function hasLiveSheetsConfig(): boolean {
  return Boolean(
    process.env.GOOGLE_SHEETS_ID &&
      process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL &&
      process.env.GOOGLE_PRIVATE_KEY
  );
}

// TODO(live-sheets): this is the only place that talks to the Google
// Sheets API. Once GOOGLE_SHEETS_ID / GOOGLE_SERVICE_ACCOUNT_EMAIL /
// GOOGLE_PRIVATE_KEY are set (see .env.local.example + README), every page
// automatically switches from the bundled CSV sample to live data — no
// other code changes needed.
async function fetchLiveProgressTrackerRows(): Promise<string[][]> {
  const { google } = await import("googleapis");

  const auth = new google.auth.JWT({
    email: process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL,
    key: process.env.GOOGLE_PRIVATE_KEY?.replace(/\\n/g, "\n"),
    scopes: ["https://www.googleapis.com/auth/spreadsheets.readonly"],
  });

  const sheets = google.sheets({ version: "v4", auth });
  const res = await sheets.spreadsheets.values.get({
    spreadsheetId: process.env.GOOGLE_SHEETS_ID,
    range: PROGRESS_TRACKER_RANGE,
  });

  return (res.data.values as string[][] | undefined) ?? [];
}

function readSampleCsvRows(): string[][] {
  if (!fs.existsSync(SAMPLE_CSV_PATH)) return [];
  const raw = fs.readFileSync(SAMPLE_CSV_PATH, "utf-8");
  const parsed = Papa.parse<string[]>(raw.trim(), { skipEmptyLines: true });
  return parsed.data;
}

async function loadProgressTrackerRows(): Promise<string[][]> {
  if (hasLiveSheetsConfig()) {
    const rows = await fetchLiveProgressTrackerRows();
    if (rows.length > 0) return rows;
  }
  return readSampleCsvRows();
}

// Cached for 60s so the parent view and admin dashboard don't hit the
// Sheets API on every single request, while still staying close to live.
export const getProgressTracker = unstable_cache(
  async (): Promise<ProgressRecord[]> => {
    const rows = await loadProgressTrackerRows();
    return parseProgressRows(rows);
  },
  ["progress-tracker"],
  { revalidate: 60, tags: ["progress-tracker"] }
);

export function isUsingLiveSheet(): boolean {
  return hasLiveSheetsConfig();
}
