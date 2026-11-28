import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { CheckCircle2, MapPin, ShieldCheck } from 'lucide-react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';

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
        if (!res.ok) {
          setNotFound(true);
          setProfile(null);
          return;
        }
        const data = await res.json();
        setProfile(data.profile ?? null);
      })
      .catch(() => {
        if (active) setNotFound(true);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [username]);

  return (
    <div className="min-h-screen flex flex-col bg-[#F3F5F7]">
      <Navbar />
      <main className="flex-1 max-w-[820px] w-full mx-auto px-4 sm:px-6 py-10">
        {loading ? (
          <div className="bg-white rounded-2xl border border-gray-200 p-8 h-[220px] skeleton-shimmer" />
        ) : notFound || !profile ? (
          <div className="bg-white rounded-2xl border border-gray-200 p-8 text-center space-y-3">
            <h1 className="text-[22px] font-bold text-[#111827]">Profile not found</h1>
            <p className="text-[14px] text-gray-500">
              No Busy Players profile matches @{username}.
            </p>
            <Link
              to="/app/athletes"
              className="inline-block px-5 py-2.5 rounded-lg bg-[#0284C7] text-white font-semibold text-[14px]"
            >
              Explore Directory
            </Link>
          </div>
        ) : (
          <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
            <div className="bg-[#0B0F17] text-white px-6 sm:px-8 py-7">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <div className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-[12px] font-medium text-[#E0F2FE] mb-3 capitalize">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    <span>
                      {profile.role === 'athlete' ? 'Player' : profile.role}
                    </span>
                  </div>
                  <h1 className="text-[28px] font-bold tracking-tight">{profile.fullName}</h1>
                  <p className="text-[14px] text-neutral-300 mt-1">@{profile.username}</p>
                </div>

                {profile.level && (
                  <span className="rounded-lg bg-[#0284C7] px-3.5 py-1.5 text-[13px] font-semibold text-white">
                    {profile.level}
                  </span>
                )}
              </div>
            </div>

            <div className="p-6 sm:p-8 space-y-5">
              <div className="flex flex-wrap gap-2.5">
                {profile.sport && (
                  <span className="px-3 py-1 rounded-md bg-[#F3EFEA] text-[#111827] text-[13px] font-medium">
                    {profile.sport}
                  </span>
                )}
                {profile.sportCategory && (
                  <span className="px-3 py-1 rounded-md bg-[#F3EFEA] text-[#111827] text-[13px] font-medium">
                    {profile.sportCategory}
                  </span>
                )}
                {(profile.city || profile.country) && (
                  <span className="inline-flex items-center gap-1 px-3 py-1 rounded-md bg-[#F3EFEA] text-[#111827] text-[13px] font-medium">
                    <MapPin className="w-3.5 h-3.5 text-[#0284C7]" />
                    {[profile.city, profile.country].filter(Boolean).join(', ')}
                  </span>
                )}
              </div>

              <div className="pt-4 border-t border-gray-100 flex items-center justify-between text-[13px] text-gray-500">
                <span className="inline-flex items-center gap-1.5 text-[#15803D] font-medium">
                  <CheckCircle2 className="w-4 h-4" /> Registered Busy Players Profile
                </span>
                <Link to="/app/athletes" className="text-[#0284C7] font-semibold hover:underline">
                  Back to Directory
                </Link>
              </div>
            </div>
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
};
