import { isLevelKey, type LevelKey, type PathwayKey } from "@/lib/curriculum";
import type { ProgressRecord, StatusKey } from "@/types/progress";

// PROGRESS_TRACKER headers are bilingual and two lines, e.g.
// "Student Name\nชื่อนักเรียน" (see buildProgressTracker() in
// STAGE_System_Builder.gs). We match on the English first line only, so
// this keeps working whether a CSV export preserves the line break or not.
const HEADER_ALIASES: Record<keyof RawFields, string[]> = {
  studentName: ["student name"],
  pathway: ["pathway"],
  currentLevel: ["current level"],
  coach: ["coach"],
  lastAssessment: ["last assessment"],
  skillsCompleted: ["skills completed"],
  totalSkills: ["total skills"],
  percentComplete: ["% complete", "percent complete"],
  levelStatus: ["level status", "status"],
  advancementFlag: ["advancement flag"],
  daysSince: ["days since"],
  performance: ["performance"],
  keyAchievement: ["key achievement"],
  nextFocus: ["next focus"],
  advanceReady: ["advance ready?", "advance ready"],
  lessonsPerMonth: ["lessons/month", "lessons per month"],
  coachComments: ["coach comments"],
};

interface RawFields {
  studentName: string;
  pathway: string;
  currentLevel: string;
  coach: string;
  lastAssessment: string;
  skillsCompleted: string;
  totalSkills: string;
  percentComplete: string;
  levelStatus: string;
  advancementFlag: string;
  daysSince: string;
  performance: string;
  keyAchievement: string;
  nextFocus: string;
  advanceReady: string;
  lessonsPerMonth: string;
  coachComments: string;
}

function normalizeHeader(cell: string): string {
  return cell.split("\n")[0]!.trim().toLowerCase();
}

function buildHeaderIndex(headerRow: string[]): Partial<Record<keyof RawFields, number>> {
  const normalized = headerRow.map(normalizeHeader);
  const index: Partial<Record<keyof RawFields, number>> = {};
  (Object.keys(HEADER_ALIASES) as (keyof RawFields)[]).forEach((field) => {
    const aliases = HEADER_ALIASES[field];
    const foundAt = normalized.findIndex((h) => aliases.includes(h));
    if (foundAt >= 0) index[field] = foundAt;
  });
  return index;
}

function cell(row: string[], index: Partial<Record<keyof RawFields, number>>, field: keyof RawFields): string {
  const i = index[field];
  if (i === undefined) return "";
  return (row[i] ?? "").toString().trim();
}

function parsePercent(raw: string): number {
  if (!raw) return 0;
  const cleaned = raw.replace("%", "").trim();
  const n = Number(cleaned);
  if (Number.isNaN(n)) return 0;
  // Sheets API returns the raw fraction (e.g. 0.57) for a %-formatted cell;
  // a CSV export renders the same cell as literal text like "57%".
  return n <= 1 ? Math.round(n * 100) : Math.round(n);
}

function parseIntSafe(raw: string): number {
  const n = parseInt(raw, 10);
  return Number.isNaN(n) ? 0 : n;
}

function parseDaysSince(raw: string): number | null {
  if (!raw || raw === "-") return null;
  const n = parseInt(raw, 10);
  return Number.isNaN(n) ? null : n;
}

function parsePathway(raw: string): PathwayKey {
  return raw.toLowerCase().startsWith("beginner") ? "Beginner Track" : "Aquatike Track";
}

function parseStatus(raw: string): { key: StatusKey; en: string; th: string } {
  const [enRaw, thRaw] = raw.split("|").map((s) => s.trim());
  const en = enRaw || "On Track";
  const th = thRaw || "กำลังพัฒนาได้ดี";
  const lower = en.toLowerCase();
  if (lower.includes("ready to advance")) return { key: "ready", en, th };
  if (lower.includes("needs attention")) return { key: "needs-attention", en, th };
  return { key: "on-track", en, th };
}

function slugify(name: string): string {
  return (
    name
      .toLowerCase()
      .trim()
      .normalize("NFKD")
      .replace(/[̀-ͯ]/g, "")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "") || "student"
  );
}

/**
 * Parses raw sheet rows (first row = headers) into typed ProgressRecord[].
 * Rows with no student name are skipped (matches PROGRESS_TRACKER's blank
 * formula rows, which fill down to row 200 regardless of roster size).
 */
export function parseProgressRows(rows: string[][]): ProgressRecord[] {
  if (rows.length === 0) return [];
  const [headerRow, ...dataRows] = rows;
  const index = buildHeaderIndex(headerRow!);

  const usedSlugs = new Set<string>();
  const records: ProgressRecord[] = [];

  for (const row of dataRows) {
    const studentName = cell(row, index, "studentName");
    if (!studentName) continue;

    const currentLevelRaw = cell(row, index, "currentLevel");
    const currentLevel: LevelKey = isLevelKey(currentLevelRaw) ? currentLevelRaw : "AQT I";
    const status = parseStatus(cell(row, index, "levelStatus"));

    let slug = slugify(studentName);
    let suffix = 2;
    while (usedSlugs.has(slug)) {
      slug = `${slugify(studentName)}-${suffix}`;
      suffix += 1;
    }
    usedSlugs.add(slug);

    records.push({
      id: slug,
      studentName,
      pathwayKey: parsePathway(cell(row, index, "pathway")),
      currentLevel,
      coach: cell(row, index, "coach") || "Unassigned",
      lastAssessment: cell(row, index, "lastAssessment") || "-",
      skillsCompleted: parseIntSafe(cell(row, index, "skillsCompleted")),
      totalSkills: parseIntSafe(cell(row, index, "totalSkills")) || 7,
      percentComplete: parsePercent(cell(row, index, "percentComplete")),
      statusKey: status.key,
      statusLabelEn: status.en,
      statusLabelTh: status.th,
      advancementFlag: cell(row, index, "advancementFlag").toUpperCase().startsWith("YES"),
      daysSince: parseDaysSince(cell(row, index, "daysSince")),
      performance: cell(row, index, "performance") || "-",
      keyAchievement: cell(row, index, "keyAchievement") || "-",
      nextFocus: cell(row, index, "nextFocus") || "-",
      advanceReady: cell(row, index, "advanceReady") || "-",
      lessonsPerMonth: cell(row, index, "lessonsPerMonth") || "-",
      coachComments: cell(row, index, "coachComments") || "-",
    });
  }

  return records;
}
