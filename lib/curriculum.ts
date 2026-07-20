// Curriculum content (level names, goals, skill copy — EN + TH) transcribed
// directly from SKILL_DATA in STAGE_System_Builder.gs, the script that
// generates the Form and the LEVEL_MATRIX tab from this same object. This
// content changes only when the curriculum itself changes, so — like
// journey-map.html before it — it's checked in here rather than fetched
// from the Sheet on every request. Per-student data (PROGRESS_TRACKER)
// still comes live from the Sheet; see lib/sheets.ts.
//
// If SKILL_DATA in STAGE_System_Builder.gs ever changes, mirror the change
// here too.

export type LevelKey =
  | "AQT I"
  | "AQT II"
  | "AQT III"
  | "BEG I"
  | "BEG II"
  | "BEG III"
  | "INT I"
  | "INT II"
  | "ADV I"
  | "ADV II"
  | "STP";

export type LevelGroup = "AQT" | "BEG" | "INT" | "ADV" | "STP";

export interface Skill {
  en: string;
  th: string;
}

export interface LevelDef {
  key: LevelKey;
  group: LevelGroup;
  nameEn: string;
  nameTh: string;
  goalEn: string;
  goalTh: string;
  skills: Skill[];
  image: string;
}

export const LEVELS: LevelKey[] = [
  "AQT I",
  "AQT II",
  "AQT III",
  "BEG I",
  "BEG II",
  "BEG III",
  "INT I",
  "INT II",
  "ADV I",
  "ADV II",
  "STP",
];

export type PathwayKey = "Aquatike Track" | "Beginner Track";

// Per-student advancement order. Note the Aquatike track skips BEG I,
// rejoining the Beginner track at BEG II — this is intentional and mirrors
// PATHS in journey-map.html.
export const PATHS: Record<PathwayKey, LevelKey[]> = {
  "Aquatike Track": ["AQT I", "AQT II", "AQT III", "BEG II", "BEG III", "INT I", "INT II", "ADV I", "ADV II", "STP"],
  "Beginner Track": ["BEG I", "BEG II", "BEG III", "INT I", "INT II", "ADV I", "ADV II", "STP"],
};

const IMAGES: Record<LevelKey, string> = {
  "AQT I": "/characters/aqt-1.png",
  "AQT II": "/characters/aqt-2.png",
  "AQT III": "/characters/aqt-3.png",
  "BEG I": "/characters/beg-1.png",
  "BEG II": "/characters/beg-2.png",
  "BEG III": "/characters/beg-3.png",
  "INT I": "/characters/int-1.png",
  "INT II": "/characters/int-2.png",
  "ADV I": "/characters/adv-1.png",
  "ADV II": "/characters/adv-2.png",
  STP: "/characters/stp.svg",
};

const GROUP_MAP: Record<LevelKey, LevelGroup> = {
  "AQT I": "AQT",
  "AQT II": "AQT",
  "AQT III": "AQT",
  "BEG I": "BEG",
  "BEG II": "BEG",
  "BEG III": "BEG",
  "INT I": "INT",
  "INT II": "INT",
  "ADV I": "ADV",
  "ADV II": "ADV",
  STP: "STP",
};

interface RawLevelData {
  fullName: string; // "English Name | ชื่อภาษาไทย"
  goal: string;
  goalTH: string;
  skills: Skill[];
}

const SKILL_DATA: Record<LevelKey, RawLevelData> = {
  "AQT I": {
    fullName: "Aquatike I | อะควาติก 1",
    goal: "Swim 2M Reach & Pull | 10 Count Face Underwater | 5 Count Independent Back Float",
    goalTH: "ว่ายน้ำ 2 ม. แบบ Reach & Pull | จุ่มหน้าใต้น้ำ 10 วินาที | ลอยหงายได้เอง 5 วินาที",
    skills: [
      { en: "Wall Safety — Independent Entry, Turn, Grab Wall, Climb Out", th: "ความปลอดภัยที่ขอบสระ — เข้าสระ หมุนตัว จับขอบสระ และปีนออกได้เอง" },
      { en: "Kicking — Kick to Destination with Large Barbell", th: "การเตะขา — เตะขาไปถึงจุดหมายด้วยบาร์เบลล์ใหญ่" },
      { en: "Back Float — Assisted Back Float, comfortable", th: "การลอยหงาย — ลอยหงายโดยมีผู้ช่วยอย่างสบาย" },
      { en: "Breath Control — Hum with Nose Underwater, 5 Count", th: "การควบคุมลมหายใจ — ฮัมเพลงขณะจุ่มจมูกใต้น้ำ 5 วินาที" },
      { en: "Back Float — 5 Count Independent Back Float", th: "การลอยหงาย — ลอยหงายได้เองนาน 5 วินาที" },
      { en: "Reach & Pull — Independent Reach & Pull 2M", th: "การดึงน้ำ — ยื่นแขนและดึงน้ำได้เองระยะ 2 เมตร" },
      { en: "Face Underwater — 10 Count Face Underwater", th: "การจุ่มหน้าใต้น้ำ — จุ่มหน้าใต้น้ำนาน 10 วินาที" },
    ],
  },
  "AQT II": {
    fullName: "Aquatike II | อะควาติก 2",
    goal: "Swim 3M with Windmill Arms | Independent Rollover Breath",
    goalTH: "ว่ายน้ำ 3 ม. ด้วยแขน Windmill | หายใจด้วยการหมุนตัวได้เอง",
    skills: [
      { en: "Wall Safety — Independent Jump, Turn & Grab Wall, Climb Out", th: "ความปลอดภัยที่ขอบสระ — กระโดด หมุนตัว จับขอบสระ และปีนออกได้เอง" },
      { en: "Streamline Kick — Streamline Kick 10 Count, Face in Water", th: "การเตะขาสตรีมไลน์ — เตะขาท่าสตรีมไลน์จุ่มหน้านาน 10 วินาที" },
      { en: "Back Float — 8 Count Independent Back Float", th: "การลอยหงาย — ลอยหงายได้เองนาน 8 วินาที" },
      { en: "Windmill Arms — 3 Independent Strokes to Destination", th: "การกวักแขนวินด์มิล — กวักแขนได้เอง 3 ครั้งไปถึงจุดหมาย" },
      { en: "Fall and Float — Independent Fall and Float", th: "การพลัดตกและลอยตัว — พลัดตกและลอยตัวได้เอง" },
      { en: "Rollover Breath — Assisted Roll to Back Float while Swimming", th: "การหมุนตัวหายใจ — หมุนตัวไปลอยหงายขณะว่ายน้ำโดยมีผู้ช่วย" },
      { en: "Windmill Arms — Swim 3M with Independent Rollover Breath", th: "การกวักแขนวินด์มิล — ว่ายน้ำ 3 ม. พร้อมหมุนตัวหายใจได้เอง" },
    ],
  },
  "AQT III": {
    fullName: "Aquatike III | อะควาติก 3",
    goal: "Swim 6M Windmill Arms | Independent Rollover Breath | Resume Windmill Arms",
    goalTH: "ว่ายน้ำ 6 ม. ด้วยแขน Windmill | หมุนตัวหายใจได้เอง | กลับมาวินด์มิลได้",
    skills: [
      { en: "Safety — Independent Entry, Fall & Float, Climb Out", th: "ความปลอดภัย — เข้าสระ พลัดตกและลอยตัว และปีนออกได้เอง" },
      { en: "Streamline Kick — Streamline Kick 6M Independently", th: "การเตะขาสตรีมไลน์ — เตะขาสตรีมไลน์ได้เอง 6 เมตร" },
      { en: "Back Glide — Independent Back Glide with Arms by Sides 6M", th: "การลื่นไถลหงาย — ลื่นไถลหงายแขนแนบลำตัวได้เอง 6 เมตร" },
      { en: "Windmill Arms — Swim 5M with Windmill Arms", th: "การกวักแขนวินด์มิล — ว่ายน้ำ 5 เมตรด้วยแขนวินด์มิล" },
      { en: "Rollover Breath — Assisted Windmill Rollover Breath, Arm by Ear", th: "การหมุนตัวหายใจ — หมุนตัวหายใจวินด์มิลแขนชิดหูโดยมีผู้ช่วย" },
      { en: "Dives — Independent Standing Dive", th: "การดำน้ำ — ดำน้ำแบบยืนได้เอง" },
      { en: "Windmill Arms — Swim 6M, Rollover Breath, Resume Windmill Arms", th: "การกวักแขนวินด์มิล — ว่ายน้ำ 6 ม. หมุนตัวหายใจ กลับมาวินด์มิลได้เอง" },
    ],
  },
  "BEG I": {
    fullName: "Beginner I | เริ่มต้น 1",
    goal: "Swim 6M Windmill Arms | Independent Rollover Breath | Resume Windmill Arms",
    goalTH: "ว่ายน้ำ 6 ม. ด้วยแขน Windmill | หมุนตัวหายใจได้เอง | กลับมาวินด์มิลได้",
    skills: [
      { en: "Safety — Independent Entry, Turn & Grab Wall, Climb Out", th: "ความปลอดภัย — เข้าสระ หมุนตัว จับขอบสระ และปีนออกได้เอง" },
      { en: "Streamline Kick — Independent Streamline Kick 6M, Face in Water", th: "การเตะขาสตรีมไลน์ — เตะขาสตรีมไลน์จุ่มหน้าได้เอง 6 เมตร" },
      { en: "Back Float — Independent Fall & Float", th: "การลอยหงาย — พลัดตกและลอยตัวได้เอง" },
      { en: "Windmill Arms — Swim 3M with Windmill Arms", th: "การกวักแขนวินด์มิล — ว่ายน้ำ 3 เมตรด้วยแขนวินด์มิล" },
      { en: "Back Glide — Independent Back Glide with Arms at Sides 6M", th: "การลื่นไถลหงาย — ลื่นไถลหงายแขนแนบลำตัวได้เอง 6 เมตร" },
      { en: "Rollover Breath — Windmill Arms, Rollover to Back Glide, Independently", th: "การหมุนตัวหายใจ — กวักแขนวินด์มิล หมุนตัวไปลื่นไถลหงายได้เอง" },
      { en: "Dives — Standing Dive with 5 to 10 Count Streamline Kick", th: "การดำน้ำ — ดำน้ำแบบยืนพร้อมเตะขาสตรีมไลน์ 5–10 วินาที" },
    ],
  },
  "BEG II": {
    fullName: "Beginner II | เริ่มต้น 2",
    goal: "Swim 12M Windmill Arms | Independent Rollover Breath | Resume Windmill Arms",
    goalTH: "ว่ายน้ำ 12 ม. ด้วยแขน Windmill | หมุนตัวหายใจได้เอง | กลับมาวินด์มิลได้",
    skills: [
      { en: "Safety — Independent Entry, Turn & Grab Wall, Independent Fall & Float", th: "ความปลอดภัย — เข้าสระ หมุนตัว จับขอบสระ พลัดตกและลอยตัวได้เอง" },
      { en: "Streamline Kick — Streamline Kick 12M Independently", th: "การเตะขาสตรีมไลน์ — เตะขาสตรีมไลน์ได้เอง 12 เมตร" },
      { en: "Windmill Arms — Swim 9M with Windmill Arms", th: "การกวักแขนวินด์มิล — ว่ายน้ำ 9 เมตรด้วยแขนวินด์มิล" },
      { en: "Back Glide — Back Glide 6M with Arms in Streamline", th: "การลื่นไถลหงาย — ลื่นไถลหงายแขนสตรีมไลน์ 6 เมตร" },
      { en: "Elementary Backstroke Arms — Independent Elementary Backstroke Arms", th: "กรรเชียงพื้นฐาน — กวักแขนกรรเชียงพื้นฐานได้เอง" },
      { en: "Whip Kick — Whip Kick in Noodle, Knees Stay in Water", th: "การเตะขากบ — เตะขากบคาบยาง เข่าอยู่ในน้ำ" },
      { en: "Windmill Arms — Swim 12M with Independent Rollover Breath and Resume Windmill Arms", th: "การกวักแขนวินด์มิล — ว่ายน้ำ 12 ม. พร้อมหมุนตัวหายใจและกลับมาวินด์มิลได้เอง" },
    ],
  },
  "BEG III": {
    fullName: "Beginner III | เริ่มต้น 3",
    goal: "Swim 12M Windmill | Rollover Breath Arm by Ear | Elementary Backstroke 12M",
    goalTH: "ว่ายน้ำ 12 ม. วินด์มิล | หมุนตัวหายใจแขนชิดหู | กรรเชียงพื้นฐาน 12 ม.",
    skills: [
      { en: "Safety — Independent Entry, Turn & Grab Wall, Independent Fall & Float", th: "ความปลอดภัย — เข้าสระ หมุนตัว จับขอบสระ พลัดตกและลอยตัวได้เอง" },
      { en: "Streamline — Streamline Kick or Back Glide with Kick Independently 12M", th: "การสตรีมไลน์ — เตะขาสตรีมไลน์หรือลื่นไถลหงายได้เอง 12 เมตร" },
      { en: "Windmill Arms — Swim 12M with Windmill Arms", th: "การกวักแขนวินด์มิล — ว่ายน้ำ 12 เมตรด้วยแขนวินด์มิล" },
      { en: "Rollover Breath — Independent Rollover Breath with Arm by Ear 12M", th: "การหมุนตัวหายใจ — หมุนตัวหายใจแขนชิดหูได้เอง 12 เมตร" },
      { en: "Side Breath — Head on Shoulder, Arm Straight, Alternate Right/Left", th: "การหายใจด้านข้าง — หัวบนไหล่ แขนตรง สลับซ้าย-ขวา" },
      { en: "Whip Kick — Feet Flex & Point, Knees Under Water", th: "การเตะขากบ — เท้ากระดกและเหยียด เข่าอยู่ใต้น้ำ" },
      { en: "Elementary Backstroke — Independent Elementary Backstroke 12M", th: "กรรเชียงพื้นฐาน — ว่ายกรรเชียงพื้นฐานได้เอง 12 เมตร" },
    ],
  },
  "INT I": {
    fullName: "Intermediate I | กลาง 1",
    goal: "25M Freestyle | Bilateral Breathing | Flip Turns",
    goalTH: "ฟรีสไตล์ 25 ม. | หายใจสลับข้าง | Flip Turn",
    skills: [
      { en: "Freestyle — Freestyle 6M, 1-2-Breathe", th: "ฟรีสไตล์ — ว่ายฟรีสไตล์ 6 ม. \"1, 2, หายใจ\"" },
      { en: "Freestyle — Freestyle 12M with Bilateral Breathing", th: "ฟรีสไตล์ — ว่ายฟรีสไตล์ 12 ม. พร้อมหายใจสลับข้าง" },
      { en: "Flip Turn — Somersault at Wall", th: "การกลับตัว Flip Turn — ตีลังกาที่ขอบสระ" },
      { en: "Flip Turn — Freestyle & Flip Turn, Push Off in Streamline, Resume Freestyle", th: "การกลับตัว Flip Turn — ว่ายฟรีสไตล์ กลับตัว ดันออกสตรีมไลน์ กลับมาว่ายได้" },
      { en: "Back Skill — Elementary Backstroke 12M", th: "ทักษะกรรเชียง — กรรเชียงพื้นฐาน 12 เมตร" },
      { en: "Treading Water — 2 Minutes Treading", th: "การเหยียบน้ำ — เหยียบน้ำนาน 2 นาที" },
      { en: "Freestyle — 25M Freestyle with Bilateral Breathing and Flip Turns", th: "ฟรีสไตล์ — ว่ายฟรีสไตล์ 25 ม. พร้อมหายใจสลับข้างและ Flip Turn" },
    ],
  },
  "INT II": {
    fullName: "Intermediate II | กลาง 2",
    goal: "Freestyle 25M | Competitive Backstroke 25M with Flip Turn",
    goalTH: "ฟรีสไตล์ 25 ม. | กรรเชียงแข่งขัน 25 ม. พร้อม Flip Turn",
    skills: [
      { en: "Freestyle — 25M with Flip Turns, maintained", th: "ฟรีสไตล์ — ว่าย 25 ม. พร้อม Flip Turn ได้ต่อเนื่อง" },
      { en: "Backstroke Drill — Washing Machine Drill with Small Barbell 25M", th: "การฝึกกรรเชียง — ฝึก Washing Machine ด้วยบาร์เบลล์เล็ก 25 เมตร" },
      { en: "Competitive Backstroke — Competitive Backstroke 12M", th: "กรรเชียงแข่งขัน — ว่ายกรรเชียงแข่งขัน 12 เมตร" },
      { en: "Backstroke Flip Turn — Count Strokes, Rollover, Push Off on Back, Resume Backstroke", th: "Backstroke Flip Turn — นับจังหวะ กลิ้งตัว ดันออกสตรีมไลน์หงาย กลับมากรรเชียง" },
      { en: "Competitive Backstroke — Competitive Backstroke with Flip Turns 25M", th: "กรรเชียงแข่งขัน — ว่ายกรรเชียงแข่งขันพร้อม Flip Turn 25 เมตร" },
      { en: "Whip Kick — Whip Kick with Kickboard, Face In, Every Kick 12M", th: "การเตะขากบ — เตะขากบถือกระดาน จุ่มหน้า หายใจทุกจังหวะ 12 เมตร" },
      { en: "Treading — 2 to 3 Minutes", th: "การเหยียบน้ำ — เหยียบน้ำนาน 2–3 นาที" },
    ],
  },
  "ADV I": {
    fullName: "Advanced I | ขั้นสูง 1",
    goal: "Freestyle 50M | Competitive Backstroke 50M | Breaststroke 25M",
    goalTH: "ฟรีสไตล์ 50 ม. | กรรเชียงแข่งขัน 50 ม. | กบ 25 ม.",
    skills: [
      { en: "Freestyle — Freestyle 50M with Bilateral Breathing and Flip Turns", th: "ฟรีสไตล์ — ว่ายฟรีสไตล์ 50 ม. พร้อมหายใจสลับข้างและ Flip Turn" },
      { en: "Competitive Backstroke — Backstroke with Flip Turns 50M", th: "กรรเชียงแข่งขัน — ว่ายกรรเชียงพร้อม Flip Turn 50 เมตร" },
      { en: "Breaststroke Arms — Breaststroke Arms with Noodle Under Arms", th: "แขนท่ากบ — กวักแขนท่ากบคาบยางด้านใต้แขน หายใจทุกจังหวะ" },
      { en: "Whip Kick — Whip Kick Holding Kickboard, Face In, 25M", th: "การเตะขากบ — เตะขากบถือกระดาน จุ่มหน้า 25 เมตร" },
      { en: "Breaststroke — Breaststroke 12M, Pull-Breathe-Kick-Glide", th: "ท่ากบ — ว่ายกบ 12 ม. \"ดึง หายใจ เตะ เหยียด 2 3\"" },
      { en: "Breaststroke — Breaststroke 25M with 2 Hand Turns & Finishes", th: "ท่ากบ — ว่ายกบ 25 ม. พร้อมแตะ 2 มือที่ขอบสระ" },
      { en: "Racing Dive — Racing Dive, Freestyle 12M + Racing Dive Breaststroke 12M", th: "การออกตัวแข่งขัน — ออกตัวแบบแข่งขัน ฟรีสไตล์ 12 ม. + ออกตัวกบ 12 ม." },
    ],
  },
  "ADV II": {
    fullName: "Advanced II | ขั้นสูง 2",
    goal: "50M Individual Medley | All 4 Strokes 50M | Butterfly 25M",
    goalTH: "IM 50 ม. | ทุกท่า 50 ม. | ผีเสื้อ 25 ม.",
    skills: [
      { en: "Backstroke — Racing Start, Backstroke with Racing Finishes 50M", th: "กรรเชียง — ออกตัวแบบแข่งขัน ว่ายกรรเชียงพร้อม Racing Finish 50 เมตร" },
      { en: "Breaststroke — Breaststroke 50M with 2 Hand Turns & Finishes", th: "ท่ากบ — ว่ายกบ 50 ม. พร้อมแตะ 2 มือที่ขอบสระ" },
      { en: "Dolphin Kick — Dolphin Kick in Streamline 12M", th: "การเตะขาโลมา — เตะขาโลมาท่าสตรีมไลน์ 12 เมตร" },
      { en: "Butterfly — Butterfly 12M with 2 Hand Turns & Finishes", th: "ท่าผีเสื้อ — ว่ายผีเสื้อ 12 ม. พร้อมแตะ 2 มือที่ขอบสระ" },
      { en: "Butterfly — Butterfly 25M with 2 Hand Touches and Finishes", th: "ท่าผีเสื้อ — ว่ายผีเสื้อ 25 ม. พร้อมแตะ 2 มือและ Finish ถูกต้อง" },
      { en: "Individual Medley — Individual Medley 12M each stroke", th: "Individual Medley — ว่าย IM ครบ 4 ท่า ท่าละ 12 เมตร" },
      { en: "Racing Dive — Racing Dive, Individual Medley", th: "การออกตัวแข่งขัน — ออกตัวแบบแข่งขัน ว่าย Individual Medley" },
    ],
  },
  STP: {
    fullName: "Squad Prep | เตรียมทีม",
    goal: "800M Freestyle | 400M IM Without Any DQ Techniques",
    goalTH: "ฟรีสไตล์ 800 ม. | IM 400 ม. โดยไม่ผิดกติกา",
    skills: [
      { en: "All Strokes Drills — Complete structured drill sets, all 4 strokes", th: "การฝึกทุกท่า — ฝึก Drill ครบชุดสำหรับทุก 4 ท่า" },
      { en: "Starts, Turns, Finishes — All strokes, no DQ technique", th: "การออกตัว กลับตัว และสัมผัสขอบ — ทุกท่าไม่ผิดกติกา" },
      { en: "Freestyle Distance — Continuous 400M Freestyle", th: "ฟรีสไตล์ระยะไกล — ว่ายฟรีสไตล์ต่อเนื่อง 400 เมตร" },
      { en: "Individual Medley — 400M IM without any DQ technique", th: "Individual Medley — ว่าย IM 400 ม. โดยไม่ผิดกติกา" },
      { en: "Test Set — 10x100M Freestyle, maintaining target time for all 10", th: "ชุดทดสอบ — ว่าย 10×100 ม. ฟรีสไตล์ รักษาเวลาเป้าหมายครบทุกเที่ยว" },
      { en: "Distance Mile — 1 Mile continuous freestyle, second mile faster", th: "ระยะ 1 ไมล์ — ว่าย 1 ไมล์ต่อเนื่อง ไมล์ที่ 2 เร็วกว่าไมล์แรก" },
      { en: "Freestyle — 800M Freestyle, continuous, for time", th: "ฟรีสไตล์ — ว่ายฟรีสไตล์ 800 ม. ต่อเนื่อง จับเวลา" },
    ],
  },
};

export const LEVEL_DEFS: LevelDef[] = LEVELS.map((key) => {
  const data = SKILL_DATA[key];
  const [nameEn, nameTh] = data.fullName.split(" | ");
  return {
    key,
    group: GROUP_MAP[key],
    nameEn: nameEn ?? key,
    nameTh: nameTh ?? key,
    goalEn: data.goal,
    goalTh: data.goalTH,
    skills: data.skills,
    image: IMAGES[key],
  };
});

export const LEVEL_DEFS_BY_KEY: Record<LevelKey, LevelDef> = Object.fromEntries(
  LEVEL_DEFS.map((l) => [l.key, l])
) as Record<LevelKey, LevelDef>;

export function isLevelKey(value: string): value is LevelKey {
  return (LEVELS as string[]).includes(value);
}

export function splitSkill(skill: Skill, lang: "en" | "th"): { name: string; standard: string } {
  const text = lang === "en" ? skill.en : skill.th;
  const [name, ...rest] = text.split(" — ");
  return { name: name ?? text, standard: rest.join(" — ") };
}
