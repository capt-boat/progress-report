export type Lang = "en" | "th";

export const PATHWAY_LABELS: Record<"Aquatike Track" | "Beginner Track", Record<Lang, string>> = {
  "Aquatike Track": { en: "Aquatike Track", th: "สายอะควาติก" },
  "Beginner Track": { en: "Beginner Track", th: "สายเริ่มต้น" },
};

export const STATUS_LABELS: Record<"ready" | "on-track" | "needs-attention", Record<Lang, string>> = {
  ready: { en: "Ready to Advance", th: "พร้อมขึ้นระดับ" },
  "on-track": { en: "On Track", th: "กำลังพัฒนาได้ดี" },
  "needs-attention": { en: "Needs Attention", th: "ต้องการความช่วยเหลือ" },
};

export const UI: Record<string, Record<Lang, string>> = {
  eyebrow: { en: "STAGE Swim Academy — SSI Progress Journey", th: "STAGE Swim Academy — เส้นทางความก้าวหน้า SSI" },
  legendCompleted: { en: "Completed", th: "ผ่านแล้ว" },
  legendCurrent: { en: "Current level", th: "ระดับปัจจุบัน" },
  legendUpcoming: { en: "Upcoming", th: "ระดับถัดไป" },
  legendTap: { en: "Tap any level to see skills", th: "แตะระดับใดก็ได้เพื่อดูทักษะ" },
  tapHint: { en: "tap", th: "แตะ" },
  hereLabel: { en: "📍 Here", th: "📍 อยู่ที่นี่" },
  finalGoal: { en: "Final goal:", th: "เป้าหมายสุดท้าย:" },
  skillsOf: { en: "of 7 skills completed", th: "จาก 7 ทักษะที่ผ่าน" },
  keyAchievement: { en: "Key Achievement", th: "ความสำเร็จหลัก" },
  nextFocus: { en: "Next Focus", th: "จุดที่ต้องพัฒนา" },
  lastAssessed: { en: "Last assessed", th: "ประเมินล่าสุด" },
  coach: { en: "Coach", th: "โค้ช" },
  footer: { en: "STAGE · SSI Certified Curriculum · Tap any level to see skill details", th: "STAGE · หลักสูตรรับรองโดย SSI · แตะระดับใดก็ได้เพื่อดูรายละเอียดทักษะ" },
};
