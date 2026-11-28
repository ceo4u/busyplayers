import React, { useEffect, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  Building2,
  CheckCircle2,
  ChevronDown,
  Eye,
  EyeOff,
  GraduationCap,
  KeyRound,
  Loader2,
  Lock,
  Mail,
  User,
  Users,
} from 'lucide-react';
import { BusyPlayersLogo } from '../components/BrandAssets';
import { useAuth } from '../context/AuthContext';
import { COACH_GRADES, LEVELS_LIST, PLAYER_CAREER_LEVELS, SPORTS_LIST } from '../data/options';
import { AnimatePresence } from 'framer-motion';
import * as m from 'framer-motion/m';
import { durations, ease } from '../lib/motion';

type RoleType = 'athlete' | 'coach' | 'academy';

/* ─── Styled Sport Dropdown ────────────────────────────────── */
const SportSelect: React.FC<{
  value: string;
  onChange: (v: string) => void;
  id?: string;
}> = ({ value, onChange, id }) => {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  return (
    <div ref={ref} className="relative w-full" id={id}>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className={`w-full flex items-center justify-between bg-white border rounded-xl py-2.5 px-3.5 text-[14px] text-[#111827] transition-all shadow-sm hover:shadow ${
          open
            ? 'border-[#0369A1] ring-4 ring-[#0369A1]/10'
            : 'border-gray-200 hover:border-gray-300'
        }`}
      >
        <span className="font-medium truncate">{value}</span>
        <ChevronDown
          className={`w-4 h-4 text-gray-400 shrink-0 ml-2 transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
        />
      </button>

      {open && (
        <div className="absolute z-50 mt-1.5 w-full bg-white border border-gray-200 rounded-xl shadow-xl overflow-hidden">
          <div className="max-h-[220px] overflow-y-auto overscroll-contain py-1 scroll-smooth">
            {SPORTS_LIST.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => { onChange(s); setOpen(false); }}
                className={`w-full text-left px-4 py-2 text-[13.5px] transition-colors ${
                  s === value
                    ? 'bg-[#0369A1]/8 text-[#0369A1] font-semibold'
                    : 'text-[#374151] hover:bg-gray-50'
                }`}
              >
                {s}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

const ROLE_OPTIONS: Array<{
  id: RoleType;
  label: string;
  tagline: string;
  icon: React.ComponentType<{ className?: string }>;
}> = [
  {
    id: 'athlete',
    label: 'Player',
    tagline: 'Build profile & get recruited',
    icon: GraduationCap,
  },
  {
    id: 'coach',
    label: 'Coach',
    tagline: 'Promote or recruit players',
    icon: Users,
  },
  {
    id: 'academy',
    label: 'Academy',
    tagline: 'Showcase rosters & talent',
    icon: Building2,
  },
];

function getPasswordStrength(pw: string): { score: number; label: string; color: string } {
  if (!pw) return { score: 0, label: '', color: 'bg-gray-200' };
  let score = 0;
  if (pw.length >= 6) score++;
  if (pw.length >= 10) score++;
  if (/[A-Z]/.test(pw) && /[0-9]/.test(pw)) score++;
  if (/[^A-Za-z0-9]/.test(pw)) score++;

  if (score <= 1) return { score: 1, label: 'Weak', color: 'bg-red-500' };
  if (score === 2) return { score: 2, label: 'Fair', color: 'bg-amber-500' };
  if (score === 3) return { score: 3, label: 'Good', color: 'bg-sky-500' };
  return { score: 4, label: 'Strong', color: 'bg-emerald-500' };
}

interface AuthShellProps {
  mode: 'signup' | 'login';
  roleContext?: RoleType;
  children: React.ReactNode;
}

const AuthShell: React.FC<AuthShellProps> = ({ mode, roleContext = 'athlete', children }) => {
  const isSignup = mode === 'signup';

  const roleHeadline =
    roleContext === 'coach'
      ? 'Evaluate talent and fill your next roster class.'
      : roleContext === 'academy'
        ? 'Showcase your academy, rosters, and next-level prospects.'
        : 'Get discovered and earn your next-level roster spot.';

  return (
    <div className="min-h-screen flex flex-col bg-[#F4F5F7]">
      {/* Mobile / Tablet Compact Black Header */}
      <header className="lg:hidden bg-black px-5 py-4 flex items-center justify-between border-b border-neutral-800">
        <Link to="/" aria-label="Busy Players Home">
          <BusyPlayersLogo variant="light" className="h-[28px] sm:h-[32px] w-auto" />
        </Link>
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 text-[13px] font-medium text-neutral-300 hover:text-white"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Home
        </Link>
      </header>

      {/* Main Split Workspace */}
      <main className="flex-1 flex flex-col lg:grid lg:grid-cols-12">
        {/* Left Athletic Brand Panel (Desktop) */}
        <aside className="hidden lg:flex lg:col-span-5 bg-black text-white relative overflow-hidden flex-col justify-between p-10 xl:p-14">
          <div
            className="absolute -top-24 -right-24 w-[420px] h-[420px] rounded-full opacity-25 pointer-events-none"
            style={{
              background: 'radial-gradient(circle, #0284C7 0%, transparent 70%)',
            }}
          />
          <div
            className="absolute -bottom-32 -left-24 w-[380px] h-[380px] rounded-full opacity-15 pointer-events-none"
            style={{
              background: 'radial-gradient(circle, #0369A1 0%, transparent 70%)',
            }}
          />

          <div className="relative z-10">
            <div className="flex items-center justify-between">
              <Link to="/" aria-label="Busy Players Home" className="inline-block">
                <BusyPlayersLogo variant="light" className="h-[38px] w-auto" />
              </Link>
              <Link
                to="/"
                className="inline-flex items-center gap-1.5 text-[13px] font-medium text-neutral-400 hover:text-white transition-colors"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                Back to site
              </Link>
            </div>

            <div className="mt-14">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 border border-white/15 px-3 py-1 text-[11px] font-semibold tracking-wider uppercase text-sky-300">
                <Award className="w-3.5 h-3.5" />
                {isSignup ? 'Join The Recruiting Network' : 'Welcome Back'}
              </span>

              <h2 className="mt-5 text-[34px] xl:text-[38px] font-bold leading-[1.15] tracking-[-0.02em] text-white">
                {isSignup
                  ? roleHeadline
                  : 'Pick up right where your recruiting momentum left off.'}
              </h2>

              <p className="mt-4 text-[15px] text-neutral-300 leading-relaxed max-w-md">
                {isSignup
                  ? 'Connect directly across high school, academies, junior college, NAIA, and NCAA programs on one verified athletic platform.'
                  : 'Track coach activity, browse active recruiting needs, and manage player evaluations across 46 sports.'}
              </p>

              <ul className="mt-8 space-y-3.5 text-[14px] text-neutral-200">
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
                  <span>Direct coach-to-coach evaluations and verified player profiles</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
                  <span>Live recruiting needs, transfer portal updates, and camp invites</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
                  <span>Free core access for players, academies, and college recruiters</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="relative z-10 pt-10 space-y-6">
            <div className="grid grid-cols-3 gap-4 border-t border-white/15 pt-6">
              <div>
                <div className="text-[22px] font-bold text-white">1.5M+</div>
                <div className="text-[12px] text-neutral-400">Players</div>
              </div>
              <div>
                <div className="text-[22px] font-bold text-white">166.3K</div>
                <div className="text-[12px] text-neutral-400">Academies</div>
              </div>
              <div>
                <div className="text-[22px] font-bold text-white">176.7K</div>
                <div className="text-[12px] text-neutral-400">Coaches</div>
              </div>
            </div>

            <div className="rounded-xl bg-white/[0.06] border border-white/10 p-4">
              <p className="text-[13px] text-neutral-200 leading-relaxed">
                &ldquo;Through our partnership with Busy Players we have placed 90% of our players
                at the college level over the past 3 years.&rdquo;
              </p>
              <div className="mt-2.5 flex items-center gap-2.5">
                <img
                  src="/images/coach-1.jpg"
                  alt="Coach Steven Wingler"
                  className="w-7 h-7 rounded-full object-cover border border-white/20"
                />
                <div className="text-[12px]">
                  <span className="font-semibold text-white">Coach Steven Wingler</span>
                  <span className="text-neutral-400"> &bull; Southern Indiana Shock MBB</span>
                </div>
              </div>
            </div>
          </div>
        </aside>

        {/* Right Form Panel */}
        <section className="flex-1 lg:col-span-7 flex flex-col justify-between px-4 py-8 sm:px-8 sm:py-12">
          <div className="flex-1 flex items-center justify-center">
            <div className="w-full max-w-[460px] bg-white rounded-2xl border border-gray-200/90 shadow-[0_12px_36px_rgba(0,0,0,0.06)] p-6 sm:p-9">
              {/* Auth Mode Switcher Pill */}
              <div className="grid grid-cols-2 rounded-xl bg-[#F3F5F8] p-1 mb-6 border border-gray-200/80">
                <Link
                  to="/join"
                  className={`py-2 rounded-lg text-center text-[14px] font-semibold transition-all ${
                    isSignup
                      ? 'bg-white text-[#111827] shadow-sm'
                      : 'text-gray-500 hover:text-[#111827]'
                  }`}
                >
                  Sign Up
                </Link>
                <Link
                  to="/signin"
                  className={`py-2 rounded-lg text-center text-[14px] font-semibold transition-all ${
                    !isSignup
                      ? 'bg-white text-[#111827] shadow-sm'
                      : 'text-gray-500 hover:text-[#111827]'
                  }`}
                >
                  Log In
                </Link>
              </div>

              {children}
            </div>
          </div>

          <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4 max-w-[460px] mx-auto w-full text-[12.5px] text-gray-500">
            <div className="flex items-center gap-4">
              <Link to="/" className="hover:text-[#111827]">
                Home
              </Link>
              <Link to="/app/company" className="hover:text-[#111827]">
                About
              </Link>
              <Link to="/support" className="hover:text-[#111827]">
                Help
              </Link>
              <Link to="/policies/terms" className="hover:text-[#111827]">
                Legal
              </Link>
            </div>
            <div className="text-gray-400">&copy; 2026 Busy Players, Inc.</div>
          </div>
        </section>
      </main>
    </div>
  );
};

export const JoinPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const initialRole = searchParams.get('role');
  const parsedRole: RoleType =
    initialRole === 'coach' || initialRole === 'academy' ? initialRole : 'athlete';

  const { user, setAuthSession } = useAuth();
  const [role, setRole] = useState<RoleType>(parsedRole);
  const [name, setName] = useState(searchParams.get('name') || '');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [sport, setSport] = useState('Baseball');
  const [careerLevel, setCareerLevel] = useState('amateur');
  const [coachGrade, setCoachGrade] = useState('club_school');
  const [academyLevel, setAcademyLevel] = useState('Club/Travel');
  const [errorMsg, setErrorMsg] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [createdUser, setCreatedUser] = useState(false);

  useEffect(() => {
    const paramRole = searchParams.get('role');
    if (paramRole === 'coach' || paramRole === 'academy' || paramRole === 'athlete') {
      setRole(paramRole);
    }
    const paramName = searchParams.get('name');
    if (paramName) setName(paramName);
  }, [searchParams]);

  const strength = getPasswordStrength(password);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (name.trim().length < 2) {
      setErrorMsg('Please enter your first and last name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setErrorMsg('Please enter a valid email address.');
      return;
    }
    if (password.length < 6) {
      setErrorMsg('Password must be at least 6 characters.');
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch('/api/auth/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({
          role,
          fullName: name.trim(),
          email: email.trim(),
          password,
          sport,
          gradYear: null,
          programLevel:
            role === 'coach' ? coachGrade : role === 'academy' ? academyLevel : careerLevel,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setErrorMsg(data.error || 'Could not create account.');
        return;
      }

      setAuthSession(data.user, data.token);
      setCreatedUser(true);
    } catch {
      setErrorMsg('Unable to reach server. Make sure the backend API is running.');
    } finally {
      setSubmitting(false);
    }
  };

  const activeUser = createdUser ? user : null;

  return (
    <AuthShell mode="signup" roleContext={role}>
      {activeUser ? (
        <div className="text-center py-4 space-y-5">
          <div className="w-14 h-14 rounded-full bg-[#E0F2FE] text-[#0369A1] flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-8 h-8" />
          </div>
          <div>
            <span className="inline-block rounded-full bg-[#E0F2FE] text-[#0369A1] text-[12px] font-semibold px-3 py-1 mb-2 capitalize">
              {activeUser.role === 'athlete' ? 'Player' : activeUser.role} Account Saved
            </span>
            <h1 className="text-[24px] font-bold text-[#111827]">Welcome to Busy Players</h1>
            <p className="text-[14px] text-[#4B5563] mt-1.5">
              Signed up <span className="font-semibold text-[#111827]">{activeUser.fullName}</span>{' '}
              ({activeUser.email}) for <span className="font-semibold text-[#111827]">{activeUser.sport}</span>.
            </p>
          </div>
          <div className="space-y-2.5 pt-2">
            {activeUser.username && (
              <Link
                to={`/u/${activeUser.username}`}
                className="flex items-center justify-center gap-2 w-full py-3 rounded-lg bg-[#0284C7] hover:bg-[#0369A1] text-white font-semibold text-[15px] transition-colors"
              >
                <span>View Your Public Profile (@{activeUser.username})</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            )}
            <Link
              to="/desk"
              className="flex items-center justify-center gap-2 w-full py-2.5 rounded-lg border border-[#0284C7]/30 bg-[#E0F2FE]/40 text-[#0284C7] font-semibold text-[14px] hover:bg-[#E0F2FE]/70 transition-colors"
            >
              <span>Open Member Desk ({activeUser.creditBalance ?? 250} credits)</span>
            </Link>
            <Link
              to={
                activeUser.role === 'coach'
                  ? `/app/athletes?sport=${encodeURIComponent(activeUser.sport)}`
                  : `/app/recruiting-needs`
              }
              className="flex items-center justify-center gap-2 w-full py-2.5 rounded-lg border border-gray-200 text-[#111827] font-medium text-[14px] hover:bg-gray-50 transition-colors"
            >
              <span>
                {activeUser.role === 'coach'
                  ? 'Browse Matching Players'
                  : 'Explore Recruiting Needs'}
              </span>
            </Link>
          </div>
        </div>
      ) : (
        <>
          <div className="mb-5">
            <h1 className="text-[24px] font-bold text-[#111827] tracking-tight">
              Create your free account
            </h1>
            <p className="text-[13.5px] text-[#6B7280] mt-1">
              Select your role to tailor your Busy Players profile.
            </p>
          </div>

          {/* Interactive Role Cards */}
          <div className="grid grid-cols-3 gap-2 sm:gap-2.5 mb-5" role="radiogroup" aria-label="Account role">
            {ROLE_OPTIONS.map((opt) => {
              const Icon = opt.icon;
              const active = role === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  onClick={() => setRole(opt.id)}
                  className={`rounded-xl border p-2.5 sm:p-3 text-left transition-all flex flex-col gap-1.5 ${
                    active
                      ? 'border-[#0369A1] bg-[#E0F2FE]/45 ring-2 ring-[#0369A1]/15'
                      : 'border-gray-200 bg-white hover:border-gray-300'
                  }`}
                >
                  <Icon
                    className={`w-4 h-4 ${active ? 'text-[#0369A1]' : 'text-gray-500'}`}
                  />
                  <div
                    className={`text-[13.5px] font-bold leading-tight ${
                      active ? 'text-[#0369A1]' : 'text-[#111827]'
                    }`}
                  >
                    {opt.label}
                  </div>
                  <div className="text-[11px] text-gray-500 leading-tight hidden sm:block">
                    {opt.tagline}
                  </div>
                </button>
              );
            })}
          </div>

          {errorMsg && (
            <div
              key={errorMsg}
              className="animate-error-shake mb-4 rounded-lg bg-red-50 border border-[#B91C1C] px-3.5 py-2.5 text-[13px] text-red-700"
            >
              {errorMsg}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-3.5">
            <div>
              <label htmlFor="join-name" className="block text-[13px] font-semibold text-[#111827] mb-1">
                Full Name
              </label>
              <div className="relative">
                <User className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  id="join-name"
                  type="text"
                  placeholder="First and Last Name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  className="w-full bg-white border border-gray-300 rounded-lg py-2.5 pl-10 pr-4 text-[15px] text-[#111827] placeholder:text-gray-400 focus:outline-none focus:border-[#0369A1] focus:ring-4 focus:ring-[#0369A1]/10"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label htmlFor="join-sport" className="block text-[13px] font-semibold text-[#111827] mb-1">
                  Primary Sport
                </label>
                <SportSelect
                  id="join-sport"
                  value={sport}
                  onChange={setSport}
                />
              </div>

              <AnimatePresence mode="wait">
                {role === 'coach' ? (
                  <m.div
                    key="coach-level"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: durations.crossfade, ease: ease.hover }}
                  >
                    <label htmlFor="join-grade" className="block text-[13px] font-semibold text-[#111827] mb-1">
                      Coaching Grade
                    </label>
                    <select
                      id="join-grade"
                      value={coachGrade}
                      onChange={(e) => setCoachGrade(e.target.value)}
                      className="w-full bg-white border border-gray-300 rounded-lg py-2.5 px-3 text-[14px] text-[#111827] focus:outline-none focus:border-[#0284C7] focus:ring-2 focus:ring-[#0284C7]/15"
                    >
                      {COACH_GRADES.map((opt) => (
                        <option key={opt.value} value={opt.value}>
                          {opt.label}
                        </option>
                      ))}
                    </select>
                  </m.div>
                ) : role === 'academy' ? (
                  <m.div
                    key="academy-level"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: durations.crossfade, ease: ease.hover }}
                  >
                    <label htmlFor="join-academy-level" className="block text-[13px] font-semibold text-[#111827] mb-1">
                      Academy Level
                    </label>
                    <select
                      id="join-academy-level"
                      value={academyLevel}
                      onChange={(e) => setAcademyLevel(e.target.value)}
                      className="w-full bg-white border border-gray-300 rounded-lg py-2.5 px-3 text-[14px] text-[#111827] focus:outline-none focus:border-[#0284C7] focus:ring-2 focus:ring-[#0284C7]/15"
                    >
                      {LEVELS_LIST.map((lvl) => (
                        <option key={lvl} value={lvl}>
                          {lvl}
                        </option>
                      ))}
                    </select>
                  </m.div>
                ) : (
                  <m.div
                    key="athlete-level"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: durations.crossfade, ease: ease.hover }}
                  >
                    <label htmlFor="join-career-level" className="block text-[13px] font-semibold text-[#111827] mb-1">
                      Career Level
                    </label>
                    <select
                      id="join-career-level"
                      value={careerLevel}
                      onChange={(e) => setCareerLevel(e.target.value)}
                      className="w-full bg-white border border-gray-300 rounded-lg py-2.5 px-3 text-[14px] text-[#111827] focus:outline-none focus:border-[#0284C7] focus:ring-2 focus:ring-[#0284C7]/15"
                    >
                      {PLAYER_CAREER_LEVELS.map((opt) => (
                        <option key={opt.value} value={opt.value}>
                          {opt.label}
                        </option>
                      ))}
                    </select>
                  </m.div>
                )}
              </AnimatePresence>
            </div>

            <div>
              <label htmlFor="join-email" className="block text-[13px] font-semibold text-[#111827] mb-1">
                Email Address
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  id="join-email"
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="w-full bg-white border border-gray-300 rounded-lg py-2.5 pl-10 pr-4 text-[15px] text-[#111827] placeholder:text-gray-400 focus:outline-none focus:border-[#0369A1] focus:ring-4 focus:ring-[#0369A1]/10"
                />
              </div>
            </div>

            <div>
              <label htmlFor="join-password" className="block text-[13px] font-semibold text-[#111827] mb-1">
                Password
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  id="join-password"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="At least 6 characters"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  minLength={6}
                  className="w-full bg-white border border-gray-300 rounded-lg py-2.5 pl-10 pr-10 text-[15px] text-[#111827] placeholder:text-gray-400 focus:outline-none focus:border-[#0369A1] focus:ring-4 focus:ring-[#0369A1]/10"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((s) => !s)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 p-1"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>

              {password && (
                <div className="mt-2 flex items-center gap-2">
                  <div className="flex-1 grid grid-cols-4 gap-1">
                    {[1, 2, 3, 4].map((seg) => (
                      <div
                        key={seg}
                        className={`h-1 rounded-full transition-colors ${
                          strength.score >= seg ? strength.color : 'bg-gray-200'
                        }`}
                      />
                    ))}
                  </div>
                  <span className="text-[11.5px] font-medium text-gray-500">{strength.label}</span>
                </div>
              )}
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full py-3 rounded-lg bg-[#0369A1] hover:bg-[#025a8a] disabled:opacity-60 text-white font-semibold text-[15px] transition-[transform,colors] duration-[90ms] active:scale-[0.97] flex items-center justify-center gap-2 mt-2"
            >
              {submitting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Creating Account...</span>
                </>
              ) : (
                <>
                  <span>
                    Create Free {role === 'athlete' ? 'Player' : role === 'coach' ? 'Coach' : 'Academy'} Account
                  </span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>

          <p className="text-[12px] text-gray-500 text-center mt-4 leading-relaxed">
            By signing up, you agree to our{' '}
            <Link to="/policies/terms" className="text-[#0369A1] hover:underline font-medium">
              Terms
            </Link>{' '}
            and{' '}
            <Link to="/policies/terms" className="text-[#0369A1] hover:underline font-medium">
              Privacy Policy
            </Link>
            .
          </p>
        </>
      )}
    </AuthShell>
  );
};

export const SignInPage: React.FC = () => {
  const { user, setAuthSession } = useAuth();
  const [view, setView] = useState<'form' | 'forgot' | 'reset' | 'done'>('form');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [resetCode, setResetCode] = useState('');
  const [devResetHint, setDevResetHint] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [errorMsg, setErrorMsg] = useState('');
  const [successNotice, setSuccessNotice] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessNotice('');

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setErrorMsg('Please enter a valid email address.');
      return;
    }
    if (!password) {
      setErrorMsg('Please enter your password.');
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({
          email: email.trim(),
          password,
          rememberMe,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setErrorMsg(data.error || 'Invalid email or password.');
        return;
      }

      setAuthSession(data.user, data.token);
      setView('done');
    } catch {
      setErrorMsg('Unable to reach server. Make sure the backend API is running.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleForgotSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setErrorMsg('Please enter your account email address.');
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch('/api/auth/forgot-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email.trim() }),
      });
      const data = await res.json();
      if (!res.ok) {
        setErrorMsg(data.error || 'Could not process request.');
        return;
      }
      setDevResetHint(data.devResetCode || '');
      if (data.devResetCode) {
        setResetCode(data.devResetCode);
      }
      setView('reset');
    } catch {
      setErrorMsg('Unable to reach server.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleResetSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (newPassword.length < 6) {
      setErrorMsg('New password must be at least 6 characters.');
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch('/api/auth/reset-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: email.trim(),
          code: resetCode.trim(),
          newPassword,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setErrorMsg(data.error || 'Invalid or expired reset code.');
        return;
      }

      setPassword('');
      setNewPassword('');
      setResetCode('');
      setDevResetHint('');
      setSuccessNotice('Password updated! Log in below with your new password.');
      setView('form');
    } catch {
      setErrorMsg('Unable to reach server.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AuthShell mode="login">
      {view === 'done' && user ? (
        <div className="text-center py-4 space-y-5">
          <div className="w-14 h-14 rounded-full bg-[#E0F2FE] text-[#0369A1] flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-8 h-8" />
          </div>
          <div>
            <span className="inline-block rounded-full bg-[#E0F2FE] text-[#0369A1] text-[12px] font-semibold px-3 py-1 mb-2 capitalize">
              {user.role === 'athlete' ? 'Player' : user.role} &bull; {user.sport}
            </span>
            <h1 className="text-[24px] font-bold text-[#111827]">Welcome back, {user.fullName}</h1>
            <p className="text-[14px] text-[#4B5563] mt-1.5">
              Signed in with <span className="font-semibold text-[#111827]">{user.email}</span>.
            </p>
          </div>
          <div className="space-y-2.5 pt-2">
            <Link
              to="/app/athletes"
              className="flex items-center justify-center gap-2 w-full py-3 rounded-lg bg-[#0369A1] hover:bg-[#025a8a] text-white font-semibold text-[15px] transition-colors"
            >
              <span>Go to Player Directory</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/app/commitments"
              className="block w-full py-2.5 rounded-lg border border-gray-200 text-[#111827] font-medium text-[14px] hover:bg-gray-50"
            >
              View Latest Commitments
            </Link>
          </div>
        </div>
      ) : view === 'forgot' ? (
        <div>
          <button
            type="button"
            onClick={() => {
              setErrorMsg('');
              setView('form');
            }}
            className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#0369A1] hover:underline mb-4"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Back to Log In
          </button>
          <h1 className="text-[24px] font-bold text-[#111827]">Reset your password</h1>
          <p className="text-[13.5px] text-[#6B7280] mt-1 mb-5">
            Enter your account email to generate a 6-digit verification code.
          </p>

          {errorMsg && (
            <div
              key={errorMsg}
              className="animate-error-shake mb-4 rounded-lg bg-red-50 border border-[#B91C1C] px-3.5 py-2.5 text-[13px] text-red-700"
            >
              {errorMsg}
            </div>
          )}

          <form onSubmit={handleForgotSubmit} className="space-y-4">
            <div>
              <label htmlFor="reset-email" className="block text-[13px] font-semibold text-[#111827] mb-1">
                Email Address
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  id="reset-email"
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="w-full bg-white border border-gray-300 rounded-lg py-2.5 pl-10 pr-4 text-[15px] text-[#111827] focus:outline-none focus:border-[#0369A1] focus:ring-4 focus:ring-[#0369A1]/10"
                />
              </div>
            </div>
            <button
              type="submit"
              disabled={submitting}
              className="w-full py-3 rounded-lg bg-[#0369A1] hover:bg-[#025a8a] disabled:opacity-60 text-white font-semibold text-[15px] transition-[transform,colors] duration-[90ms] active:scale-[0.97] flex items-center justify-center gap-2"
            >
              {submitting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Generating Code...</span>
                </>
              ) : (
                <span>Send Reset Code</span>
              )}
            </button>
          </form>
        </div>
      ) : view === 'reset' ? (
        <div>
          <button
            type="button"
            onClick={() => {
              setErrorMsg('');
              setView('form');
            }}
            className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#0369A1] hover:underline mb-4"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Back to Log In
          </button>
          <h1 className="text-[24px] font-bold text-[#111827]">Enter reset code</h1>
          <p className="text-[13.5px] text-[#6B7280] mt-1 mb-4">
            Confirm the 6-digit code for <span className="font-semibold text-[#111827]">{email}</span> and set a new password.
          </p>

          {devResetHint && (
            <div className="mb-4 rounded-lg bg-[#E0F2FE]/60 border border-[#0369A1]/20 px-3.5 py-2.5 text-[12.5px] text-[#0369A1]">
              Dev verification code: <strong className="font-bold">{devResetHint}</strong>
            </div>
          )}

          {errorMsg && (
            <div
              key={errorMsg}
              className="animate-error-shake mb-4 rounded-lg bg-red-50 border border-[#B91C1C] px-3.5 py-2.5 text-[13px] text-red-700"
            >
              {errorMsg}
            </div>
          )}

          <form onSubmit={handleResetSubmit} className="space-y-4">
            <div>
              <label htmlFor="reset-code" className="block text-[13px] font-semibold text-[#111827] mb-1">
                6-Digit Reset Code
              </label>
              <div className="relative">
                <KeyRound className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  id="reset-code"
                  type="text"
                  placeholder="6-digit code"
                  value={resetCode}
                  onChange={(e) => setResetCode(e.target.value)}
                  required
                  className="w-full bg-white border border-gray-300 rounded-lg py-2.5 pl-10 pr-4 text-[15px] text-[#111827] focus:outline-none focus:border-[#0369A1] focus:ring-4 focus:ring-[#0369A1]/10"
                />
              </div>
            </div>

            <div>
              <label htmlFor="new-pw" className="block text-[13px] font-semibold text-[#111827] mb-1">
                New Password
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  id="new-pw"
                  type="password"
                  placeholder="At least 6 characters"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  required
                  minLength={6}
                  className="w-full bg-white border border-gray-300 rounded-lg py-2.5 pl-10 pr-4 text-[15px] text-[#111827] focus:outline-none focus:border-[#0369A1] focus:ring-4 focus:ring-[#0369A1]/10"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full py-3 rounded-lg bg-[#0369A1] hover:bg-[#025a8a] disabled:opacity-60 text-white font-semibold text-[15px] transition-[transform,colors] duration-[90ms] active:scale-[0.97] flex items-center justify-center gap-2"
            >
              {submitting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Updating Password...</span>
                </>
              ) : (
                <span>Update Password</span>
              )}
            </button>
          </form>
        </div>
      ) : (
        <>
          <div className="mb-5">
            <h1 className="text-[24px] font-bold text-[#111827] tracking-tight">
              Log in to Busy Players
            </h1>
            <p className="text-[13.5px] text-[#6B7280] mt-1">
              Access your recruiting network, messages, and evaluations.
            </p>
          </div>

          {successNotice && (
            <div className="mb-4 rounded-lg bg-emerald-50 border border-emerald-200 px-3.5 py-2.5 text-[13px] text-emerald-700">
              {successNotice}
            </div>
          )}

          {errorMsg && (
            <div
              key={errorMsg}
              className="animate-error-shake mb-4 rounded-lg bg-red-50 border border-[#B91C1C] px-3.5 py-2.5 text-[13px] text-red-700"
            >
              {errorMsg}
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label htmlFor="signin-email" className="block text-[13px] font-semibold text-[#111827] mb-1">
                Email Address
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  id="signin-email"
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  autoFocus
                  className="w-full bg-white border border-gray-300 rounded-lg py-2.5 pl-10 pr-4 text-[15px] text-[#111827] placeholder:text-gray-400 focus:outline-none focus:border-[#0369A1] focus:ring-4 focus:ring-[#0369A1]/10"
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1">
                <label htmlFor="signin-password" className="text-[13px] font-semibold text-[#111827]">
                  Password
                </label>
                <button
                  type="button"
                  onClick={() => {
                    setErrorMsg('');
                    setSuccessNotice('');
                    setView('forgot');
                  }}
                  className="text-[12.5px] font-medium text-[#0369A1] hover:underline"
                >
                  Forgot password?
                </button>
              </div>
              <div className="relative">
                <Lock className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  id="signin-password"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="w-full bg-white border border-gray-300 rounded-lg py-2.5 pl-10 pr-10 text-[15px] text-[#111827] placeholder:text-gray-400 focus:outline-none focus:border-[#0369A1] focus:ring-4 focus:ring-[#0369A1]/10"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((s) => !s)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 p-1"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <label className="flex items-center gap-2 text-[13px] text-[#374151] cursor-pointer select-none">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="w-4 h-4 rounded border-gray-300 text-[#0369A1] focus:ring-[#0369A1]"
              />
              <span>Keep me signed in on this device</span>
            </label>

            <button
              type="submit"
              disabled={submitting}
              className="w-full py-3 rounded-lg bg-[#0369A1] hover:bg-[#025a8a] disabled:opacity-60 text-white font-semibold text-[15px] transition-[transform,colors] duration-[90ms] active:scale-[0.97] flex items-center justify-center gap-2"
            >
              {submitting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Logging In...</span>
                </>
              ) : (
                <>
                  <span>Log In</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>
        </>
      )}
    </AuthShell>
  );
};
