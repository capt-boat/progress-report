export default function StudentNotFound() {
  return (
    <main className="min-h-screen flex items-center justify-center px-4 py-8">
      <div className="max-w-md w-full rounded-3xl border border-teal/20 bg-white/5 p-8 text-center backdrop-blur-sm">
        <p className="font-heading text-lg font-extrabold text-white">Student not found</p>
        <p className="mt-2 text-sm text-white/60">
          This link may be out of date, or the student may have been removed from the roster.
          <br />
          ไม่พบข้อมูลนักเรียน ลิงก์นี้อาจไม่ถูกต้อง หรือนักเรียนอาจถูกลบออกจากรายชื่อแล้ว
        </p>
      </div>
    </main>
  );
}
