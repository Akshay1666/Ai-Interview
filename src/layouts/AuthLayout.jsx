import { Link, Outlet } from 'react-router-dom';

export function AuthLayout() {
  return (
    <main className="grid min-h-screen bg-surface-900 text-white lg:grid-cols-[0.95fr_1.05fr]">
      <section className="hidden bg-[radial-gradient(circle_at_25%_20%,rgba(40,120,255,0.34),transparent_32%),radial-gradient(circle_at_80%_80%,rgba(124,58,237,0.22),transparent_32%),linear-gradient(135deg,#0b1020,#11172a)] px-10 py-8 lg:flex lg:flex-col lg:justify-between">
        <Link to="/" className="text-lg font-bold">
          AI Interview Platform
        </Link>
        <div className="max-w-xl">
          <p className="text-sm font-semibold uppercase tracking-[0.28em] text-brand-100">
            Interview readiness
          </p>
          <h1 className="mt-5 text-5xl font-black leading-tight">
            Build confidence with structured AI practice.
          </h1>
          <p className="mt-5 text-lg leading-8 text-slate-300">
            Create your account, upload a resume, and start tracking interview performance across
            technical and HR rounds.
          </p>
        </div>
        <p className="text-sm text-slate-400">Secure JWT sessions with MongoDB-backed users.</p>
      </section>

      <section className="flex min-h-screen items-center justify-center px-6 py-10">
        <div className="w-full max-w-md">
          <Link to="/" className="mb-8 inline-block text-lg font-bold lg:hidden">
            AI Interview Platform
          </Link>
          <Outlet />
        </div>
      </section>
    </main>
  );
}
