import { motion } from 'framer-motion';
import { FiArrowRight, FiBarChart2, FiCpu, FiMic, FiShield } from 'react-icons/fi';
import { Link } from 'react-router-dom';
import { Button } from '../../components/ui/Button.jsx';

const features = [
  {
    title: 'Resume-aware interviews',
    description: 'Parse resumes and generate personalized questions from skills and experience.',
    icon: FiCpu,
  },
  {
    title: 'Voice and text practice',
    description: 'Run mock interviews with speech recognition, synthesis, and typed answers.',
    icon: FiMic,
  },
  {
    title: 'Performance analytics',
    description: 'Track weekly progress, category scores, strengths, and improvement areas.',
    icon: FiBarChart2,
  },
  {
    title: 'Secure SaaS foundation',
    description: 'Designed for JWT auth, protected routes, role access, and admin workflows.',
    icon: FiShield,
  },
];

const sessionSteps = [
  { label: 'Question generation', status: 'Complete', progressClassName: 'w-full' },
  { label: 'Voice capture', status: 'Complete', progressClassName: 'w-full' },
  { label: 'AI evaluation', status: 'Ready', progressClassName: 'w-[72%]' },
];

export function LandingPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-surface-900 text-white">
      <section className="relative isolate min-h-screen px-6 py-6">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_left,rgba(40,120,255,0.30),transparent_34%),radial-gradient(circle_at_85%_20%,rgba(124,58,237,0.26),transparent_30%),linear-gradient(135deg,#0b1020_0%,#11172a_52%,#101827_100%)]" />
        <motion.div
          aria-hidden="true"
          className="absolute left-1/2 top-20 -z-10 h-72 w-72 rounded-full bg-brand-500/20 blur-3xl"
          animate={{ x: [-120, 80, -120], y: [0, 60, 0] }}
          transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
        />

        <nav className="mx-auto flex max-w-7xl items-center justify-between rounded-lg border border-white/10 bg-white/10 px-4 py-3 backdrop-blur-xl">
          <a href="/" className="text-base font-bold tracking-wide">
            AI Interview Platform
          </a>
          <div className="hidden items-center gap-6 text-sm text-slate-300 md:flex">
            <a className="transition hover:text-white" href="#features">
              Features
            </a>
            <a className="transition hover:text-white" href="#how-it-works">
              How it works
            </a>
            <a className="transition hover:text-white" href="#pricing">
              Pricing
            </a>
          </div>
          <Link to="/login">
            <Button size="sm" variant="secondary">
              Sign in
            </Button>
          </Link>
        </nav>

        <div className="mx-auto grid max-w-7xl items-center gap-12 pb-20 pt-20 lg:grid-cols-[1.05fr_0.95fr] lg:pt-28">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <p className="text-sm font-semibold uppercase tracking-[0.28em] text-brand-100">
              AI-powered interview readiness
            </p>
            <h1 className="mt-5 max-w-4xl text-5xl font-black leading-tight md:text-7xl">
              Practice smarter interviews with resume-aware AI feedback.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
              Generate tailored interview questions, answer by voice or text, and receive structured
              scoring across strengths, weaknesses, and next steps.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link to="/register">
                <Button size="lg">
                  Start Interview <FiArrowRight aria-hidden="true" />
                </Button>
              </Link>
              <Link to="/register">
                <Button size="lg" variant="secondary">
                  Upload Resume
                </Button>
              </Link>
            </div>
          </motion.div>

          <motion.div
            className="rounded-lg border border-white/10 bg-white/10 p-5 shadow-2xl backdrop-blur-xl"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.15, duration: 0.7 }}
          >
            <div className="rounded-lg border border-white/10 bg-surface-800/80 p-5">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-400">Current session</p>
                  <h2 className="mt-1 text-2xl font-bold">React Technical</h2>
                </div>
                <span className="rounded-lg bg-brand-500/20 px-3 py-2 text-sm font-semibold text-brand-100">
                  Live
                </span>
              </div>
              <div className="mt-8 space-y-4">
                {sessionSteps.map((step) => (
                  <div key={step.label} className="rounded-lg bg-white/[0.07] p-4">
                    <div className="flex items-center justify-between text-sm">
                      <span>{step.label}</span>
                      <span className="text-brand-100">{step.status}</span>
                    </div>
                    <div className="mt-3 h-2 rounded-full bg-white/10">
                      <div
                        className={`h-2 rounded-full bg-gradient-to-r from-brand-500 to-accent-500 ${step.progressClassName}`}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section id="features" className="bg-surface-800 px-6 py-20">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-brand-100">
              Foundation features
            </p>
            <h2 className="mt-4 text-4xl font-bold">Built like a real SaaS product.</h2>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {features.map((feature) => {
              const Icon = feature.icon;

              return (
                <motion.article
                  key={feature.title}
                  className="rounded-lg border border-white/10 bg-white/[0.07] p-6 backdrop-blur"
                  whileHover={{ y: -6 }}
                >
                  <Icon className="h-7 w-7 text-brand-100" aria-hidden="true" />
                  <h3 className="mt-5 text-lg font-bold">{feature.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-slate-300">{feature.description}</p>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>
    </main>
  );
}
