import React from 'react';
import { NavLink } from 'react-router-dom';

const features = [
  {
    title: 'Leaderboard',
    eyebrow: 'LeetCode',
    description: 'Track campus performance and celebrate consistent problem solvers.',
    href: 'https://gla-leaderboard.vercel.app/',
    action: 'View leaderboard',
    accent: 'cyan',
  },
  {
    title: 'Contest Board',
    eyebrow: 'Compete',
    description: 'Discover upcoming contests and never miss an opportunity to improve.',
    href: 'https://all-contest-board.vercel.app/',
    action: 'Explore contests',
    accent: 'violet',
  },
  {
    title: 'Practice Platform',
    eyebrow: 'Practice',
    description: 'Solve coding problems and strengthen your programming skills.',
    href: '/upcoming',
    internal: true,
    action: 'Start practice',
    accent: 'cyan',
  },
  {
    title: 'Resume Builder',
    eyebrow: 'Create',
    description: 'Create a polished resume for internships and corporate roles.',
    href: '/upcoming',
    internal: true,
    action: 'Build resume',
    accent: 'emerald',
  },
  {
    title: 'Resume Optimizer',
    eyebrow: 'Improve',
    description: 'Optimize your resume for target roles and job descriptions.',
    href: '/upcoming',
    internal: true,
    action: 'Optimize resume',
    accent: 'emerald',
  },
  {
    title: 'Code Analyser',
    eyebrow: 'Improve',
    description: 'Understand patterns in your code and identify mistakes faster.',
    href: '/upcoming',
    internal: true,
    action: 'Analyse code',
    accent: 'blue',
  },
  {
    title: 'Similar Questions',
    eyebrow: 'Practice',
    description: 'Find related LeetCode problems and build stronger problem-solving patterns.',
    href: '/upcoming',
    internal: true,
    action: 'Find questions',
    accent: 'amber',
  },
  {
    title: 'University Notes',
    eyebrow: 'Study',
    description: 'Access organised university notes and study resources.',
    href: '/upcoming',
    internal: true,
    action: 'Browse notes',
    accent: 'rose',
  },
  {
    title: 'Company-wise Sheets',
    eyebrow: 'Prepare',
    description: 'Prepare company-wise questions and interview resources.',
    href: '/upcoming',
    internal: true,
    action: 'Browse sheets',
    accent: 'violet',
  },
];

const accentStyles = {
  cyan: 'text-cyan-300',
  violet: 'text-violet-300',
  emerald: 'text-emerald-300',
  blue: 'text-blue-300',
  amber: 'text-amber-300',
  rose: 'text-rose-300',
};

export default function Home() {
  return (
    <div className="relative min-h-[calc(100vh-4rem)] overflow-hidden bg-[#0b1224]">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute left-[-12rem] top-[-10rem] h-[28rem] w-[28rem] rounded-full bg-cyan-500/[0.06] blur-3xl" />
        <div className="absolute right-[-10rem] top-[12rem] h-[26rem] w-[26rem] rounded-full bg-teal-500/[0.05] blur-3xl" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(148,163,184,0.025)_1px,transparent_1px),linear-gradient(90deg,rgba(148,163,184,0.025)_1px,transparent_1px)] bg-[size:64px_64px]" />
      </div>

      <main className="relative max-w-[1640px] mx-auto px-6 sm:px-10 lg:px-[7.5rem]">
        <section className="grid min-h-[620px] items-center gap-12 py-16 lg:grid-cols-[1.15fr_0.85fr] lg:py-14">
          <div className="max-w-[760px]">
            <div className="inline-flex items-center gap-2 rounded-full border border-slate-700 bg-[#111b31] px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-slate-300">
              <span className="h-2 w-2 rounded-full bg-teal-400" />
              Your next step starts here
            </div>

            <h1 className="mt-7 max-w-[740px] text-4xl font-bold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[4.25rem]">
              Make your next move count.
              <span className="mt-2 block text-cyan-300">
                Build skills that open doors.
              </span>
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-7 text-slate-300 sm:text-lg">
              Turn steady practice into real progress. Learn with your campus community,
              prepare with purpose, and feel ready when opportunity comes.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="https://gla-leaderboard.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-lg bg-emerald-500 px-5 py-3 text-sm font-bold text-slate-950 shadow-lg shadow-emerald-500/15 transition-colors hover:bg-emerald-400"
              >
                View leaderboard
              </a>
              <a
                href="https://all-contest-board.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-lg border border-slate-700 bg-[#111b31] px-5 py-3 text-sm font-semibold text-white transition-colors hover:border-cyan-400/60 hover:text-cyan-300"
              >
                Contest board
              </a>
            </div>
          </div>

          <div className="w-full max-w-[480px] lg:ml-auto">
            <div className="rounded-2xl border border-[#263653] bg-[#101a2d]/90 p-6 sm:p-7">
              <div className="h-1 w-10 rounded-full bg-teal-400" />
              <p className="mt-5 text-lg font-semibold text-white">Progress is a team effort.</p>
              <p className="mt-2 text-sm leading-6 text-slate-400">
                Every problem solved and every contest entered is a step forward.
              </p>
              <div className="mt-6 grid grid-cols-3 divide-x divide-slate-700/80 border-t border-slate-700/80 pt-5">
                <div className="pr-3">
                  <p className="text-xl font-bold tracking-tight text-white sm:text-2xl">3.5K+</p>
                  <p className="mt-1 text-xs leading-5 text-slate-400">Active coders</p>
                </div>
                <div className="px-3">
                  <p className="text-xl font-bold tracking-tight text-white sm:text-2xl">538K+</p>
                  <p className="mt-1 text-xs leading-5 text-slate-400">Problems solved</p>
                </div>
                <div className="pl-3">
                  <p className="text-xl font-bold tracking-tight text-white sm:text-2xl">810+</p>
                  <p className="mt-1 text-xs leading-5 text-slate-400">Contests tracked</p>
                </div>
              </div>
            </div>
          </div>

        </section>

        <section className="pb-20">
          <div className="mb-7 flex items-end justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-cyan-400">Explore the platform</p>
              <h2 className="mt-2 text-2xl font-bold text-white sm:text-3xl">Everything you need to prepare</h2>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feature) => (
              <article
                key={feature.title}
                className="group rounded-xl border border-[#263653] bg-[#101a2d]/80 p-5 transition-colors duration-200 hover:border-slate-500 hover:bg-[#14213a]"
              >
                <p className={`text-xs font-bold uppercase tracking-[0.16em] ${accentStyles[feature.accent]}`}>{feature.eyebrow}</p>
                <h3 className="mt-3 text-xl font-bold text-white">{feature.title}</h3>
                <p className="mt-2 min-h-12 text-sm leading-6 text-slate-400">{feature.description}</p>
                {feature.internal ? (
                  <NavLink
                    to={feature.href}
                    className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-slate-200 transition group-hover:text-cyan-300"
                  >
                    {feature.action}
                    <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">→</span>
                  </NavLink>
                ) : (
                  <a
                    href={feature.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-slate-200 transition group-hover:text-cyan-300"
                  >
                    {feature.action}
                    <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">→</span>
                  </a>
                )}
              </article>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
