import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { ADMIN_COOKIE_NAME, isValidSessionToken } from "@/lib/auth";

interface PageProps {
  searchParams: Promise<{ error?: string; auth?: string }>;
}

export default async function AdminLoginPage({ searchParams }: PageProps) {
  const params = await searchParams;
  const store = await cookies();
  const token = store.get(ADMIN_COOKIE_NAME)?.value;

  if (await isValidSessionToken(token)) {
    redirect("/admin/dashboard");
  }

  return (
    <main className="min-h-screen flex items-center justify-center px-4 py-8">
      <div className="w-full max-w-sm rounded-3xl border border-teal/20 bg-white/5 p-8 backdrop-blur-sm">
        <p className="font-heading text-[11px] font-black uppercase tracking-[3px] text-teal">STAGE Swim Academy</p>
        <h1 className="mt-1 font-heading text-xl font-extrabold text-white">Coach / Admin Login</h1>
        <p className="mt-1 text-xs text-white/45">เข้าสู่ระบบสำหรับโค้ชและแอดมิน</p>

        {params.error && (
          <p className="mt-4 rounded-lg border border-red-400/40 bg-red-500/10 px-3 py-2 text-xs text-red-200">
            Incorrect password. Please try again. / รหัสผ่านไม่ถูกต้อง
          </p>
        )}
        {params.auth === "required" && !params.error && (
          <p className="mt-4 rounded-lg border border-teal/30 bg-teal/10 px-3 py-2 text-xs text-teal">
            Please log in to view the dashboard. / กรุณาเข้าสู่ระบบ
          </p>
        )}

        <form action="/api/admin-login" method="POST" className="mt-5 space-y-4">
          <div>
            <label htmlFor="password" className="mb-1 block text-xs font-bold text-white/70">
              Password
            </label>
            <input
              id="password"
              name="password"
              type="password"
              required
              autoFocus
              className="w-full rounded-lg border border-white/15 bg-black/30 px-3 py-2 text-sm text-white outline-none focus:border-teal"
            />
          </div>
          <button
            type="submit"
            className="w-full rounded-full bg-teal py-2.5 font-heading text-sm font-extrabold text-navy transition hover:brightness-110"
          >
            Log in
          </button>
        </form>
      </div>
    </main>
  );
}
