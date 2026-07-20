import type { LevelKey } from "@/lib/curriculum";
import type { PathwayKey } from "@/lib/curriculum";

export type StatusKey = "ready" | "on-track" | "needs-attention";

export interface ProgressRecord {
  id: string; // URL slug, generated from student name
  studentName: string;
  pathwayKey: PathwayKey;
  currentLevel: LevelKey;
  coach: string;
  lastAssessment: string;
  skillsCompleted: number;
  totalSkills: number;
  percentComplete: number; // 0-100
  statusKey: StatusKey;
  statusLabelEn: string;
  statusLabelTh: string;
  advancementFlag: boolean;
  daysSince: number | null;
  performance: string;
  keyAchievement: string;
  nextFocus: string;
  advanceReady: string;
  lessonsPerMonth: string;
  coachComments: string;
}
