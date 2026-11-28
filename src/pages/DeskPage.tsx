import React from 'react';
import { Link } from 'react-router-dom';
import { Award, CheckCircle2, ExternalLink, MapPin, Users } from 'lucide-react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { CountUp } from '../components/motion/CountUp';
import { useAuth } from '../context/AuthContext';

export const DeskPage: React.FC = () => {
  const { user, loading } = useAuth();

  return (
    <div className="min-h-screen flex flex-col bg-[#F3F5F7]">
      <Navbar />
      <main className="flex-1 max-w-[1060px] w-full mx-auto px-4 sm:px-6 py-10">
        {loading ? (
          <div className="bg-white rounded-2xl border border-gray-200 p-8 h-[240px] skeleton-shimmer" />
        ) : !user ? (
          <div className="bg-white rounded-2xl border border-gray-200 p-8 text-center space-y-4">
            <h1 className="text-[22px] font-bold text-[#111827]">Sign in to view your Desk</h1>
            <p className="text-[14px] text-gray-500">
              Manage your registered profile, board credits, and directory presence.
            </p>
            <div className="flex justify-center gap-3">
              <Link
                to="/register"
                className="px-5 py-2.5 rounded-lg bg-[#0284C7] text-white font-semibold text-[14px]"
              >
                Create Account
              </Link>
              <Link
                to="/signin"
                className="px-5 py-2.5 rounded-lg border border-gray-300 text-[#111827] font-semibold text-[14px]"
              >
                Log In
              </Link>
            </div>
          </div>
        ) : (
          <div className="space-y-6">
            <div className="bg-white rounded-2xl border border-gray-200 p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full bg-[#15803D]/10 text-[#15803D] text-[12px] font-semibold px-3 py-1 mb-3">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Profile Registered on Busy Players</span>
                </div>
                <h1 className="text-[26px] font-bold text-[#111827]">{user.fullName}</h1>
                <p className="text-[14px] text-[#6B7280] mt-1">
                  @{user.username || 'member'} &bull;{' '}
                  <span className="capitalize">
                    {user.role === 'athlete' ? 'Player' : user.role}
                  </span>
                  {user.sport ? ` • ${user.sport}` : ''}
                  {user.level ? ` • ${user.level}` : ''}
                </p>
                {(user.city || user.country) && (
                  <p className="text-[13px] text-gray-500 flex items-center gap-1 mt-1">
                    <MapPin className="w-3.5 h-3.5" />
                    {[user.city, user.country].filter(Boolean).join(', ')}
                  </p>
                )}
              </div>

              <div className="rounded-xl bg-[#0B0F17] text-white px-5 py-4 min-w-[200px]">
                <div className="text-[12px] uppercase tracking-wider text-neutral-400">
                  Board Credits
                </div>
                <div className="text-[28px] font-bold mt-1 flex items-center gap-2">
                  <Award className="w-5 h-5 text-[#B45309]" />
                  <CountUp value={user.creditBalance ?? 250} />
                </div>
                <div className="text-[12px] text-neutral-400 mt-1">credits available</div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {user.username && (
                <Link
                  to={`/u/${user.username}`}
                  className="bg-white rounded-xl border border-gray-200 p-5 hover:border-[#0284C7] transition-colors flex items-center justify-between"
                >
                  <div>
                    <div className="text-[15px] font-semibold text-[#111827]">
                      Public Profile Page
                    </div>
                    <div className="text-[13px] text-[#0284C7] mt-0.5">
                      /u/{user.username}
                    </div>
                  </div>
                  <ExternalLink className="w-4 h-4 text-[#0284C7]" />
                </Link>
              )}

              <Link
                to="/app/athletes"
                className="bg-white rounded-xl border border-gray-200 p-5 hover:border-[#0284C7] transition-colors flex items-center justify-between"
              >
                <div>
                  <div className="text-[15px] font-semibold text-[#111827]">
                    Browse People Directory
                  </div>
                  <div className="text-[13px] text-gray-500 mt-0.5">
                    Discover athletes, coaches, and academies
                  </div>
                </div>
                <Users className="w-4 h-4 text-[#0284C7]" />
              </Link>
            </div>
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
};
