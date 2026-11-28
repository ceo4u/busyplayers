import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Award,
  CheckCircle2,
  ExternalLink,
  MapPin,
  Users,
  Zap,
  Star,
  TrendingUp,
  Copy,
  Check,
} from 'lucide-react';
import { AnimatePresence } from 'framer-motion';
import * as m from 'framer-motion/m';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { CountUp } from '../components/motion/CountUp';
import { Reveal } from '../components/motion/Reveal';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { ease, staggerContainer, staggerItem } from '../lib/motion';

/* ─── Stat tile ─────────────────────────────────────────────── */
interface StatTileProps {
  icon: React.ReactNode;
  label: string;
  value: number;
  suffix?: string;
  color: string;   // tailwind bg class for icon ring
}

const StatTile: React.FC<StatTileProps> = ({ icon, label, value, suffix = '', color }) => (
  <m.div
    variants={staggerItem}
    className="bg-white rounded-xl border border-[#E5E0D8] shadow-[0_2px_10px_rgba(0,0,0,0.03)] p-5 flex items-center gap-4 hover:border-[#0284C7] hover:shadow-[0_12px_24px_rgba(0,0,0,0.08)] transition-[border-color,box-shadow] duration-200"
    whileHover={{ y: -4 }}
    transition={{ duration: 0.2, ease: 'easeOut' }}
  >
    <div className={`w-10 h-10 rounded-lg ${color} flex items-center justify-center shrink-0`}>
      {icon}
    </div>
    <div>
      <div className="text-[22px] font-bold text-[#111827] leading-none">
        <CountUp value={value} />{suffix}
      </div>
      <div className="text-[12px] text-gray-500 mt-1">{label}</div>
    </div>
  </m.div>
);

/* ─── Quick action card ──────────────────────────────────────── */
interface ActionCardProps {
  to: string;
  title: string;
  desc: string;
  icon: React.ReactNode;
  accent?: boolean;
}

const ActionCard: React.FC<ActionCardProps> = ({ to, title, desc, icon, accent }) => (
  <m.div
    variants={staggerItem}
    whileHover={{ y: -4 }}
    transition={{ duration: 0.2, ease: 'easeOut' }}
  >
    <Link
      to={to}
      className={`block rounded-xl border p-5 transition-[border-color,box-shadow] duration-200 group ${
        accent
          ? 'bg-[#0284C7] border-[#0369A1] text-white shadow-[0_4px_14px_rgba(2,132,199,0.2)] hover:shadow-[0_12px_24px_rgba(2,132,199,0.28)]'
          : 'bg-white border-[#E5E0D8] shadow-[0_2px_10px_rgba(0,0,0,0.03)] hover:border-[#0284C7] hover:shadow-[0_12px_24px_rgba(0,0,0,0.08)]'
      }`}
    >
      <div className="flex items-center justify-between">
        <div>
          <div className={`text-[15px] font-bold ${accent ? 'text-white' : 'text-[#111827] group-hover:text-[#0284C7] transition-colors'}`}>
            {title}
          </div>
          <div className={`text-sm mt-0.5 ${accent ? 'text-white/85' : 'text-[#4B5563]'}`}>
            {desc}
          </div>
        </div>
        <div className={`shrink-0 ml-3 transition-transform duration-150 group-hover:translate-x-1 ${accent ? 'text-white' : 'text-[#0284C7]'}`}>
          {icon}
        </div>
      </div>
    </Link>
  </m.div>
);

/* ─── Credit pill with flash on mount ───────────────────────── */
const CreditPill: React.FC<{ balance: number }> = ({ balance }) => {
  const [flash, setFlash] = useState(false);
  const prevRef = useRef(balance);

  useEffect(() => {
    if (prevRef.current !== balance) {
      setFlash(true);
      const t = setTimeout(() => setFlash(false), 700);
      prevRef.current = balance;
      return () => clearTimeout(t);
    }
  }, [balance]);

  return (
    <m.div
      className="rounded-xl bg-[#0B0F17] text-white px-5 py-4 min-w-[200px]"
      animate={flash ? { scale: [1, 1.04, 1] } : {}}
      transition={{ duration: 0.3, ease: ease.entrance }}
    >
      <div className="text-[11px] uppercase tracking-widest text-neutral-400 mb-1">
        Board Credits
      </div>
      <div className="text-[28px] font-bold flex items-center gap-2 leading-none">
        <Award className="w-5 h-5 text-[#B45309]" />
        <CountUp value={balance} />
      </div>
      <div className="text-[11px] text-neutral-500 mt-1.5">credits available</div>
    </m.div>
  );
};

/* ─── Username copy button ──────────────────────────────────── */
const UsernameChip: React.FC<{ username: string }> = ({ username }) => {
  const [copied, setCopied] = useState(false);
  const { info } = useToast();

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(`https://busyplayers.com/u/${username}`);
      setCopied(true);
      info('Profile link copied', `busyplayers.com/u/${username}`);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* noop */
    }
  };

  return (
    <button
      onClick={copy}
      className="inline-flex items-center gap-1.5 text-[13px] text-[#0284C7] font-medium hover:underline focus-visible:ring-2 focus-visible:ring-[#0284C7]/40 rounded"
    >
      <AnimatePresence mode="wait" initial={false}>
        {copied ? (
          <m.span key="check" initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }}>
            <Check className="w-3.5 h-3.5 text-[#15803D]" />
          </m.span>
        ) : (
          <m.span key="copy" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <Copy className="w-3.5 h-3.5" />
          </m.span>
        )}
      </AnimatePresence>
      /u/{username}
    </button>
  );
};

/* ─── Page ───────────────────────────────────────────────────── */
export const DeskPage: React.FC = () => {
  const { user, loading } = useAuth();

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F5]">
      <Navbar />
      <main className="flex-1 max-w-[1060px] w-full mx-auto px-4 sm:px-6 py-10">

        {/* ── Loading skeleton ── */}
        {loading && (
          <div className="space-y-5">
            <div className="bg-white rounded-2xl border border-[#E5E0D8] h-[180px] skeleton-shimmer" />
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="bg-white rounded-xl border border-[#E5E0D8] h-20 skeleton-shimmer" />
              ))}
            </div>
          </div>
        )}

        {/* ── Unauthenticated ── */}
        {!loading && !user && (
          <m.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, ease: ease.entrance }}
            className="bg-white rounded-2xl border border-[#E5E0D8] shadow-[0_2px_10px_rgba(0,0,0,0.03)] p-8 text-center space-y-4"
          >
            <h1 className="text-[22px] font-bold text-[#111827]">Sign in to view your Desk</h1>
            <p className="text-sm text-[#4B5563]">
              Manage your registered profile, board credits, and directory presence.
            </p>
            <div className="flex justify-center gap-3">
              <Link
                to="/register"
                className="px-5 py-2.5 rounded-lg bg-[#0284C7] hover:bg-[#0369A1] text-white font-semibold text-[14px] hover:scale-[1.02] active:scale-[0.97] transition-all duration-150"
              >
                Create Account
              </Link>
              <Link
                to="/signin"
                className="px-5 py-2.5 rounded-lg border border-[#E5E0D8] hover:border-[#0284C7] text-[#111827] font-semibold text-[14px] hover:scale-[1.02] active:scale-[0.97] transition-all duration-150"
              >
                Log In
              </Link>
            </div>
          </m.div>
        )}

        {/* ── Authenticated dashboard ── */}
        {!loading && user && (
          <div className="space-y-6">

            {/* Profile header */}
            <m.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, ease: ease.entrance }}
              className="bg-white rounded-2xl border border-[#E5E0D8] shadow-[0_2px_10px_rgba(0,0,0,0.03)] p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6"
            >
              <div>
                <div className="inline-flex items-center gap-2 rounded-full bg-[#15803D]/10 text-[#15803D] text-[12px] font-semibold px-3 py-1 mb-3">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Profile Registered on Busy Players</span>
                </div>
                <h1 className="text-[26px] font-bold text-[#111827]">{user.fullName}</h1>
                <p className="text-[14px] text-[#6B7280] mt-1 flex flex-wrap items-center gap-x-2">
                  {user.username && <UsernameChip username={user.username} />}
                  <span className="capitalize">{user.role === 'athlete' ? 'Player' : user.role}</span>
                  {user.sport ? <><span className="text-gray-300">·</span><span>{user.sport}</span></> : null}
                  {user.level ? <><span className="text-gray-300">·</span><span>{user.level}</span></> : null}
                </p>
                {(user.city || user.country) && (
                  <p className="text-[13px] text-gray-500 flex items-center gap-1 mt-1">
                    <MapPin className="w-3.5 h-3.5" />
                    {[user.city, user.country].filter(Boolean).join(', ')}
                  </p>
                )}
              </div>

              <CreditPill balance={user.creditBalance ?? 250} />
            </m.div>

            {/* Stat tiles */}
            <Reveal>
              <m.div
                className="grid grid-cols-2 md:grid-cols-4 gap-4"
                variants={staggerContainer}
                initial="hidden"
                animate="visible"
              >
                <StatTile
                  icon={<Award className="w-5 h-5 text-[#B45309]" />}
                  color="bg-[#FEF3C7]"
                  label="Signup Credits"
                  value={user.creditBalance ?? 250}
                />
                <StatTile
                  icon={<Star className="w-5 h-5 text-[#0284C7]" />}
                  color="bg-[#EFF6FF]"
                  label="Profile Views"
                  value={0}
                />
                <StatTile
                  icon={<Zap className="w-5 h-5 text-[#15803D]" />}
                  color="bg-[#F0FDF4]"
                  label="Connections"
                  value={0}
                />
                <StatTile
                  icon={<TrendingUp className="w-5 h-5 text-[#B45309]" />}
                  color="bg-[#FEF3C7]"
                  label="Directory Rank"
                  value={1}
                  suffix=""
                />
              </m.div>
            </Reveal>

            {/* Quick actions */}
            <Reveal>
              <m.div
                className="grid grid-cols-1 md:grid-cols-2 gap-4"
                variants={staggerContainer}
                initial="hidden"
                animate="visible"
              >
                {user.username && (
                  <ActionCard
                    to={`/u/${user.username}`}
                    title="View Public Profile"
                    desc={`busyplayers.com/u/${user.username}`}
                    icon={<ExternalLink className="w-4.5 h-4.5" />}
                    accent
                  />
                )}

                <ActionCard
                  to="/app/athletes"
                  title="Browse People Directory"
                  desc="Discover athletes, coaches, and academies"
                  icon={<Users className="w-4.5 h-4.5" />}
                />

                <ActionCard
                  to="/onboarding"
                  title="Update Your Profile"
                  desc="Change sport, level, location, or role"
                  icon={<Zap className="w-4.5 h-4.5" />}
                />

                <ActionCard
                  to="/app/commitments"
                  title="Browse Commitments"
                  desc="See 188K+ athlete commitment announcements"
                  icon={<TrendingUp className="w-4.5 h-4.5" />}
                />
              </m.div>
            </Reveal>

            {/* Onboarding tip if still pending */}
            {user.role === 'pending' && (
              <m.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.28, delay: 0.3, ease: ease.entrance }}
                className="rounded-xl border border-[#B45309]/30 bg-[#FFFBEB] p-5 flex items-start gap-3"
              >
                <Zap className="w-4.5 h-4.5 text-[#B45309] mt-0.5 shrink-0" />
                <div>
                  <p className="text-[13.5px] font-semibold text-[#92400E]">
                    Complete your profile setup
                  </p>
                  <p className="text-[13px] text-[#B45309] mt-0.5">
                    Add your sport, level, and location to appear in the directory.{' '}
                    <Link to="/onboarding" className="underline font-semibold">
                      Finish Setup →
                    </Link>
                  </p>
                </div>
              </m.div>
            )}
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
};
