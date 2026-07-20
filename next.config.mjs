/** @type {import('next').NextConfig} */
// Not statically exported: parent pages and the admin dashboard both read
// live data at request time (Google Sheets API or CSV fallback) and the
// admin area needs server-side cookie auth, neither of which `output:
// "export"` supports. Deploy target is Vercel — see README.md.
const nextConfig = {};

export default nextConfig;
