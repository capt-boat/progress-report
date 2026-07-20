import Link from "next/link";

export default function HomePage() {
  return (
    <main className="flex min-h-screen items-center justify-center px-4 py-8">
      <div className="w-full max-w-md rounded-3xl border border-teal/20 bg-white/5 p-8 text-center backdrop-blur-sm">
        <p className="font-heading text-[11px] font-black uppercase tracking-[3px] text-teal">STAGE Swim Academy</p>
        <h1 className="mt-2 font-heading text-2xl font-extrabold text-white">Progress Reports</h1>
        <p className="mt-3 text-sm leading-relaxed text-white/60">
          Parents: your child&apos;s progress link is sent directly by your coach — check your messages from the academy.
          <br />
          <span className="text-white/40">
            ผู้ปกครอง: ลิงก์ความก้าวหน้าของบุตรหลานจะถูกส่งโดยตรงจากโค้ช กรุณาตรวจสอบข้อความจากทางสถาบัน
          </span>
        </p>
        <Link
          href="/admin"
          className="mt-6 inline-block rounded-full bg-teal px-6 py-2.5 font-heading text-sm font-extrabold text-navy transition hover:brightness-110"
        >
          Coach / Admin Login
        </Link>
      </div>
    </main>
  );
}
