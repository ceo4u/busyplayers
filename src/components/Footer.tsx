import React from 'react';
import { Link } from 'react-router-dom';
import { BusyPlayersLogo } from './BrandAssets';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-black text-white pt-16 pb-12 px-6">
      <div className="max-w-[1160px] mx-auto">
        {/* Top Row: Logo + 4 Columns */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10 pb-14">
          <div>
            <Link to="/" aria-label="Busy Players Home" className="inline-block">
              <BusyPlayersLogo variant="light" className="h-[36px] w-auto" />
            </Link>
          </div>

          <div>
            <h4 className="text-[18px] font-bold text-white mb-4">Discover</h4>
            <ul className="space-y-3 text-[15px] text-neutral-200">
              <li>
                <Link to="/app/athletes" className="hover:text-white transition-colors">
                  Players
                </Link>
              </li>
              <li>
                <Link to="/app/teams" className="hover:text-white transition-colors">
                  Academies
                </Link>
              </li>
              <li>
                <Link to="/app/coaches" className="hover:text-white transition-colors">
                  Coaches
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-[18px] font-bold text-white mb-4">Activity</h4>
            <ul className="space-y-3 text-[15px] text-neutral-200">
              <li>
                <Link to="/app/commitments" className="hover:text-white transition-colors">
                  Commitments
                </Link>
              </li>
              <li>
                <Link to="/app/recruiting-needs" className="hover:text-white transition-colors">
                  Recruiting needs
                </Link>
              </li>
              <li>
                <Link to="/app/portal-announcements" className="hover:text-white transition-colors">
                  Transfer portal
                </Link>
              </li>
              <li>
                <Link to="/app/job-openings" className="hover:text-white transition-colors">
                  Coaching jobs
                </Link>
              </li>
              <li>
                <Link to="/app/events/map" className="hover:text-white transition-colors">
                  Camps and events
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-[18px] font-bold text-white mb-4">About</h4>
            <ul className="space-y-3 text-[15px] text-neutral-200">
              <li>
                <Link to="/app/account/plans/athletes" className="hover:text-white transition-colors">
                  Pricing
                </Link>
              </li>
              <li>
                <Link to="/resources/recruiting-guide/" className="hover:text-white transition-colors">
                  Recruiting guide
                </Link>
              </li>
              <li>
                <Link to="/app/company" className="hover:text-white transition-colors">
                  Company
                </Link>
              </li>
              <li>
                <Link to="/support" className="hover:text-white transition-colors">
                  Contact
                </Link>
              </li>
              <li>
                <Link to="/policies/terms" className="hover:text-white transition-colors">
                  Legal
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-[18px] font-bold text-white mb-4">Account</h4>
            <ul className="space-y-3 text-[15px] text-neutral-200">
              <li>
                <Link to="/signin" className="hover:text-white transition-colors">
                  Log In
                </Link>
              </li>
              <li>
                <Link to="/join" className="hover:text-white transition-colors">
                  Sign Up
                </Link>
              </li>
              <li>
                <Link to="/support" className="hover:text-white transition-colors">
                  Help
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <hr className="border-t border-neutral-800" />

        {/* Bottom Legal, Social & App Badges */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <p className="text-[13px] text-neutral-300">&copy; 2026 Busy Players, Inc.</p>

          <div className="flex items-center gap-4">
            <span className="text-[14px] text-neutral-200">Visit us on</span>
            <div className="flex items-center gap-3">
              {/* Twitter */}
              <a
                href="#twitter"
                onClick={(e) => e.preventDefault()}
                aria-label="Busy Players on Twitter"
                className="w-6 h-6 rounded bg-white text-black flex items-center justify-center hover:opacity-85 transition-opacity"
              >
                <svg viewBox="0 0 24 24" className="w-3.5 h-3.5" fill="currentColor" aria-hidden="true">
                  <path d="M22.46 6c-.77.35-1.6.58-2.46.69a4.3 4.3 0 0 0 1.88-2.37 8.6 8.6 0 0 1-2.72 1.04 4.28 4.28 0 0 0-7.3 3.9A12.15 12.15 0 0 1 3 4.8a4.28 4.28 0 0 0 1.32 5.71 4.25 4.25 0 0 1-1.94-.54v.05a4.28 4.28 0 0 0 3.43 4.2 4.3 4.3 0 0 1-1.93.07 4.28 4.28 0 0 0 4 2.97A8.6 8.6 0 0 1 2 19.07a12.13 12.13 0 0 0 6.56 1.92c7.88 0 12.19-6.53 12.19-12.19 0-.19 0-.37-.01-.56A8.7 8.7 0 0 0 22.46 6z" />
                </svg>
              </a>
              {/* Instagram */}
              <a
                href="#instagram"
                onClick={(e) => e.preventDefault()}
                aria-label="Busy Players on Instagram"
                className="w-6 h-6 rounded bg-white text-black flex items-center justify-center hover:opacity-85 transition-opacity"
              >
                <svg viewBox="0 0 24 24" className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                </svg>
              </a>
              {/* Facebook */}
              <a
                href="#facebook"
                onClick={(e) => e.preventDefault()}
                aria-label="Busy Players on Facebook"
                className="w-6 h-6 rounded bg-white text-black flex items-center justify-center hover:opacity-85 transition-opacity"
              >
                <svg viewBox="0 0 24 24" className="w-3.5 h-3.5" fill="currentColor" aria-hidden="true">
                  <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
                </svg>
              </a>
              {/* LinkedIn */}
              <a
                href="#linkedin"
                onClick={(e) => e.preventDefault()}
                aria-label="Busy Players on LinkedIn"
                className="w-6 h-6 rounded bg-white text-black flex items-center justify-center hover:opacity-85 transition-opacity"
              >
                <svg viewBox="0 0 24 24" className="w-3.5 h-3.5" fill="currentColor" aria-hidden="true">
                  <path d="M6.94 5a2 2 0 1 1-4-.002 2 2 0 0 1 4 .002zM7 8.48H3V21h4V8.48zm6.32 0H9.34V21h3.94v-6.57c0-3.66 4.77-4 4.77 0V21H22v-7.93c0-6.17-7.06-5.94-8.72-2.91l.04-1.68z" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
