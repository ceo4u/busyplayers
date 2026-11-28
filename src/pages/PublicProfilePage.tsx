import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { CheckCircle2, MapPin, ShieldCheck, Star, Zap } from 'lucide-react';
import * as m from 'framer-motion/m';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { ease, staggerContainer, staggerItem } from '../lib/motion';

interface PublicProfileData {
  id: number;
  role: 'pending' | 'athlete' | 'coach' | 'academy';
  fullName: string;
  username: string;
  sportCategory: string | null;
  sport: string;
  level: string | null;
  city: string | null;
  country: string | null;
  createdAt: string;
}

/* ─── Avatar initials ────────────────────────────────────────── */
const Avatar: React.FC<{ name: string }> = ({ name }) => {
  const initials = name
    .split(' ')
    .map((w) => w[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return (
    <m.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3, ease: ease.entrance }}
      className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-[#0369A1] text-white flex items-center justify-center text-[22px] sm:text-[26px] font-bold tracking-tight shrink-0 select-none"
    >
      {initials}
    </m.div>
  );
};

/* ─── Role label ─────────────────────────────────────────────── */
const rolePretty = (role: PublicProfileData['role']) => {
  if (role === 'athlete') return 'Player';
  if (role === 'coach') return 'Coach';
  if (role === 'academy') return 'Academy';
  return 'Member';
};

/* ─── Badge ──────────────────────────────────────────────────── */
const Badge: React.FC<{ children: React.ReactNode; accent?: boolean }> = ({ children, accent }) => (
  <span
    className={`inline-flex items-center gap-1 px-3 py-1 rounded-md text-[13px] font-medium ${
      accent
        ? 'bg-[#0284C7]/10 text-[#0284C7]'
        : 'bg-[#F3EFEA] text-[#111827]'
    }`}
  >
    {children}
  </span>
);

/* ─── Join year ──────────────────────────────────────────────── */
const joinYear = (iso: string) => {
  try { return new Date(iso).getFullYear(); } catch { return null; }
};

/* ─── Page ───────────────────────────────────────────────────── */
export const PublicProfilePage: React.FC = () => {
  const { username } = useParams<{ username: string }>();
  const [profile, setProfile] = useState<PublicProfileData | null>(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setNotFound(false);

    fetch(`/api/profiles/${encodeURIComponent(username || '')}`)
      .then(async (res) => {
        if (!active) return;
        if (!res.ok) { setNotFound(true); setProfile(null); return; }
        const data = await res.json();
        setProfile(data.profile ?? null);
      })
      .catch(() => { if (active) setNotFound(true); })
      .finally(() => { if (active) setLoading(false); });

    return () => { active = false; };
  }, [username]);

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F5]">
      <Navbar />
      <main className="flex-1 max-w-[820px] w-full mx-auto px-4 sm:px-6 py-10">

        {/* Skeleton */}
        {loading && (
          <div className="bg-white rounded-2xl border border-[#E5E0D8] h-[260px] skeleton-shimmer" />
        )}

        {/* Not found */}
        {!loading && (notFound || !profile) && (
          <m.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.28, ease: ease.entrance }}
            className="bg-white rounded-2xl border-dashed border-2 border-[#E5E0D8] p-8 text-center space-y-3"
          >
            <h1 className="text-[22px] font-bold text-[#111827]">Profile not found</h1>
            <p className="text-sm text-[#4B5563]">
              No Busy Players profile matches @{username}.
            </p>
            <Link
              to="/app/athletes"
              className="inline-block px-5 py-2.5 rounded-lg bg-[#0284C7] hover:bg-[#0369A1] text-white font-semibold text-[14px] hover:scale-[1.02] active:scale-[0.97] transition-all duration-150"
            >
              Explore Directory
            </Link>
          </m.div>
        )}

        {/* Profile card */}
        {!loading && profile && (
          <m.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.32, ease: ease.entrance }}
            className="bg-white rounded-2xl border border-[#E5E0D8] shadow-[0_2px_10px_rgba(0,0,0,0.03)] overflow-hidden"
          >
            {/* Dark header */}
            <div className="bg-[#0B0F17] text-white px-6 sm:px-8 py-7">
              <m.div
                className="flex flex-wrap items-center gap-5"
                variants={staggerContainer}
                initial="hidden"
                animate="visible"
              >
                {/* Avatar */}
                <Avatar name={profile.fullName} />

                {/* Name block */}
                <m.div variants={staggerItem} className="flex-1 min-w-0">
                  <div className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-[12px] font-medium text-[#E0F2FE] mb-2 capitalize">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    <span>{rolePretty(profile.role)}</span>
                  </div>
                  <h1 className="text-[26px] sm:text-[30px] font-bold tracking-tight truncate">
                    {profile.fullName}
                  </h1>
                  <p className="text-[13.5px] text-neutral-400 mt-0.5">
                    @{profile.username}
                    {joinYear(profile.createdAt) && (
                      <> &bull; Member since {joinYear(profile.createdAt)}</>
                    )}
                  </p>
                </m.div>

                {/* Level seal */}
                {profile.level && (
                  <m.div
                    variants={staggerItem}
                    className="rounded-lg bg-[#0284C7] px-3.5 py-2 text-[13px] font-semibold text-white self-start"
                  >
                    {profile.level}
                  </m.div>
                )}
              </m.div>
            </div>

            {/* Body */}
            <div className="p-6 sm:p-8 space-y-6">

              {/* Sport / location badges */}
              <m.div
                className="flex flex-wrap gap-2.5"
                variants={staggerContainer}
                initial="hidden"
                animate="visible"
              >
                {profile.sport && (
                  <m.div variants={staggerItem}>
                    <Badge accent>
                      <Star className="w-3 h-3" />
                      {profile.sport}
                    </Badge>
                  </m.div>
                )}
                {profile.sportCategory && (
                  <m.div variants={staggerItem}>
                    <Badge>{profile.sportCategory}</Badge>
                  </m.div>
                )}
                {(profile.city || profile.country) && (
                  <m.div variants={staggerItem}>
                    <Badge>
                      <MapPin className="w-3.5 h-3.5 text-[#0284C7]" />
                      {[profile.city, profile.country].filter(Boolean).join(', ')}
                    </Badge>
                  </m.div>
                )}
              </m.div>

              {/* Stats row */}
              <m.div
                className="grid grid-cols-3 gap-3"
                variants={staggerContainer}
                initial="hidden"
                animate="visible"
              >
                {[
                  { label: 'Profile Views', value: 0, icon: <Zap className="w-3.5 h-3.5 text-[#0284C7]" /> },
                  { label: 'Connections', value: 0, icon: <Star className="w-3.5 h-3.5 text-[#B45309]" /> },
                  { label: 'Credits', value: 0, icon: <CheckCircle2 className="w-3.5 h-3.5 text-[#15803D]" /> },
                ].map(({ label, value, icon }) => (
                  <m.div
                    key={label}
                    variants={staggerItem}
                    className="rounded-xl bg-[#F8FAFC] border border-gray-100 px-4 py-3 text-center"
                  >
                    <div className="flex justify-center mb-1">{icon}</div>
                    <div className="text-[18px] font-bold text-[#111827]">{value}</div>
                    <div className="text-[11px] text-gray-400 mt-0.5">{label}</div>
                  </m.div>
                ))}
              </m.div>

              {/* Footer row */}
              <div className="pt-4 border-t border-gray-100 flex flex-wrap items-center justify-between gap-3 text-[13px] text-gray-500">
                <span className="inline-flex items-center gap-1.5 text-[#15803D] font-medium">
                  <CheckCircle2 className="w-4 h-4" /> Registered Busy Players Profile
                </span>
                <Link to="/app/athletes" className="text-[#0284C7] font-semibold hover:underline">
                  Back to Directory
                </Link>
              </div>
            </div>
          </m.div>
        )}
      </main>
      <Footer />
    </div>
  );
};
