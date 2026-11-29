import React from 'react';
import { NavLink } from 'react-router-dom';

export default function UpcomingFeature() {
  return (
    <main className="flex min-h-[calc(100vh-4rem)] items-center justify-center bg-[#0b1224] px-6 py-12 sm:px-10">
      <section className="mx-auto w-full max-w-xl rounded-2xl border border-[#1b2a4a] bg-[#111b31]/90 px-6 py-12 text-center shadow-xl shadow-black/20 sm:px-10">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-cyan-400">Upcoming feature</p>
        <h1 className="mt-3 text-3xl font-bold text-white">We are working on this</h1>
        <p className="mx-auto mt-4 max-w-md text-sm leading-7 text-slate-400 sm:text-base">
          This section will be available soon. Thank you for your patience.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <NavLink
            to="/"
            className="inline-flex items-center justify-center rounded-xl bg-cyan-400 px-5 py-3 text-sm font-bold text-slate-950 transition hover:bg-cyan-300"
          >
            Back to home
          </NavLink>
          <a
            href="https://gla-leaderboard.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center rounded-xl border border-slate-700 px-5 py-3 text-sm font-semibold text-white transition hover:border-cyan-400/60 hover:text-cyan-300"
          >
            View leaderboard
          </a>
        </div>
      </section>
    </main>
  );
}
