export default function SupabaseConfigError() {
  return (
    <div className="flex min-h-svh items-center justify-center bg-[#F0F0EB] p-6">
      <div className="max-w-lg rounded-[28px] bg-white p-8 shadow-[0_8px_32px_rgba(0,0,0,0.08)]">
        <h1 className="text-xl font-extrabold text-[#121212]">Portal configuration incomplete</h1>
        <p className="mt-3 text-sm leading-relaxed text-[#666]">
          This build is missing Supabase environment variables. Add them in your hosting dashboard,
          then <strong>redeploy</strong> (a new build is required).
        </p>
        <ul className="mt-4 space-y-1 font-mono text-sm text-[#444]">
          <li>VITE_SUPABASE_URL</li>
          <li>VITE_SUPABASE_ANON_KEY</li>
        </ul>
        <p className="mt-4 text-xs text-[#888]">
          Vercel: Project → Settings → Environment Variables → Production → Redeploy.
        </p>
      </div>
    </div>
  )
}