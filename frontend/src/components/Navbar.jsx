import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { name: 'Home', href: '/', internal: true },
    { name: 'Leaderboard', href: 'https://leaderboard.careerprep.tech' },
    { name: 'Practice Platform', href: '/upcoming', internal: true },
    { name: 'Contests', href: 'https://contest.careerprep.tech' },
    { name: 'Resume Tools', href: '/upcoming', internal: true },
    { name: 'Study Material', href: '/upcoming', internal: true },
    { name: 'Login', href: '/upcoming', internal: true }
  ];

  return (
    <nav className="sticky top-0 z-50 bg-[#0b1224]/95 backdrop-blur-lg border-b border-[#1b2a4a]/80">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-6">
          <NavLink
            to="/"
            className="flex items-center gap-2 shrink-0 whitespace-nowrap"
            aria-label="CampusToCorporate home"
          >
            <span className="h-10 w-10 shrink-0 rounded-lg border border-cyan-400/40 bg-linear-to-br from-cyan-400/20 to-purple-500/20 flex items-center justify-center text-cyan-300 text-sm font-black shadow-lg shadow-cyan-500/10">
              CTC
            </span>
            <span className="text-lg xl:text-2xl font-extrabold tracking-tight leading-none">
              <span className="text-white">Campus To </span>
              <span className="text-cyan-400">Corporate</span>
            </span>
          </NavLink>

          <div className="hidden lg:block">
            <div className="ml-4 flex items-center gap-3 xl:gap-5 text-sm xl:text-base">
              {navItems.map((item) =>
                item.internal ? (
                  <NavLink
                    key={item.name}
                    to={item.href}
                    className={({ isActive }) =>
                      `relative font-semibold transition-all duration-300 hover:scale-105 transform group ${isActive ? 'text-cyan-400' : 'text-gray-300 hover:text-cyan-400'}`
                    }
                  >
                    {item.name}
                    <span className="absolute -bottom-2 left-0 w-0 h-0.5 bg-linear-to-r from-cyan-400 to-purple-400 transition-all duration-300 group-hover:w-full" />
                  </NavLink>
                ) : (
                  <a
                    key={item.name}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="relative text-gray-300 hover:text-cyan-400 font-semibold transition-all duration-300 hover:scale-105 transform group"
                  >
                    {item.name}
                    <span className="absolute -bottom-2 left-0 w-0 h-0.5 bg-linear-to-r from-cyan-400 to-purple-400 transition-all duration-300 group-hover:w-full" />
                  </a>
                )
              )}
              <a
                href="https://practice.careerprep.tech/login"
                target="_blank"
                rel="noopener noreferrer"
                className="ml-2 bg-cyan-500 hover:bg-cyan-600 text-white px-4 py-2 rounded-lg font-medium transition-all duration-200 transform hover:scale-105 hover:shadow-lg hover:shadow-cyan-500/25"
              >
                Get Started Free
              </a>
            </div>
          </div>

          <div className="lg:hidden">
            <button
              type="button"
              onClick={() => setMobileMenuOpen((open) => !open)}
              className="text-gray-400 hover:text-white focus:outline-none focus:text-white"
              aria-expanded={mobileMenuOpen}
              aria-label="Toggle navigation menu"
            >
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {mobileMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="lg:hidden bg-slate-800/95 backdrop-blur-lg border-t border-slate-700/50">
          <div className="px-4 py-3 space-y-1">
            {navItems.map((item) =>
              item.internal ? (
                <NavLink
                  key={item.name}
                  to={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={({ isActive }) =>
                    `block px-3 py-2 rounded-md text-base font-semibold transition-colors ${isActive ? 'text-cyan-400 bg-slate-700/50' : 'text-gray-300 hover:text-cyan-400 hover:bg-slate-700/50'}`
                  }
                >
                  {item.name}
                </NavLink>
              ) : (
                <a
                  key={item.name}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-3 py-2 rounded-md text-base text-gray-300 hover:text-cyan-400 hover:bg-slate-700/50 font-semibold transition-colors"
                >
                  {item.name}
                </a>
              )
            )}
            <a
              href="https://practice.careerprep.tech/login"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full bg-cyan-500 hover:bg-cyan-600 text-white px-4 py-2 rounded-lg font-medium mt-2 text-center block"
            >
              Get Started Free
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
