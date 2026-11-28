import React, { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, Building2, GraduationCap, Loader2, MapPin, Users } from 'lucide-react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import {
  COACH_GRADES,
  COUNTRIES_LIST,
  LEVELS_LIST,
  PLAYER_CAREER_LEVELS,
  SPORTS_LIST,
} from '../data/options';

const SPORT_CATEGORIES = [
  'Team Sports',
  'Racquet Sports',
  'Track & Aquatics',
  'Combat & Strength',
  'Individual & Precision',
];

const ROLES: Array<{ id: 'athlete' | 'coach' | 'academy'; label: string; icon: React.ComponentType<{ className?: string }> }> = [
  { id: 'athlete', label: 'Player', icon: GraduationCap },
  { id: 'coach', label: 'Coach', icon: Users },
  { id: 'academy', label: 'Academy', icon: Building2 },
];

export const OnboardingPage: React.FC = () => {
  const navigate = useNavigate();
  const { user, token, setAuthSession } = useAuth();
  const { success } = useToast();

  const [role, setRole] = useState<'athlete' | 'coach' | 'academy'>(
    user?.role && user.role !== 'pending' ? user.role : 'athlete'
  );
  const [sportCategory, setSportCategory] = useState(user?.sportCategory || 'Team Sports');
  const [sport, setSport] = useState(user?.sport || 'Football');
  const [level, setLevel] = useState(user?.level || 'Amateur');
  const [city, setCity] = useState(user?.city || '');
  const [country, setCountry] = useState(user?.country || 'United States');
  const [errorMsg, setErrorMsg] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const levelOptions = useMemo(() => {
    if (role === 'coach') return COACH_GRADES.map((g) => g.label);
    if (role === 'academy') return LEVELS_LIST;
    return PLAYER_CAREER_LEVELS.map((l) => l.label);
  }, [role]);

  const handleRoleSwitch = (nextRole: 'athlete' | 'coach' | 'academy') => {
    setRole(nextRole);
    if (nextRole === 'coach') setLevel(COACH_GRADES[0].label);
    else if (nextRole === 'academy') setLevel('Club/Travel');
    else setLevel(PLAYER_CAREER_LEVELS[0].label);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;
    setErrorMsg('');

    if (!city.trim() || !country.trim()) {
      setErrorMsg('Please enter both your city and country.');
      return;
    }

    setSubmitting(true);
    try {
      const headers: Record<string, string> = {
        'Content-Type': 'application/json',
      };
      if (token) {
        headers.Authorization = `Bearer ${token}`;
      }

      const res = await fetch('/api/auth/onboard', {
        method: 'PUT',
        headers,
        credentials: 'include',
        body: JSON.stringify({
          role,
          sport_category: sportCategory,
          sport,
          level,
          city: city.trim(),
          country: country.trim(),
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setErrorMsg(data.error || 'Could not save onboarding profile.');
        return;
      }

      setAuthSession(data.user, data.token);
      success('Profile set up!', `You're live on Busy Players as @${data.user.username}.`);
      navigate('/desk');
    } catch {
      setErrorMsg('Unable to reach server. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F5]">
      <Navbar />
      <main className="flex-1 flex items-center justify-center px-4 py-12">
        <div className="w-full max-w-[520px] bg-white rounded-2xl border border-[#E5E0D8] shadow-[0_12px_36px_rgba(0,0,0,0.06)] p-6 sm:p-9">
          <div className="mb-6">
            <span className="inline-block rounded-full bg-[#E0F2FE] text-[#0284C7] text-[12px] font-semibold px-3 py-1 mb-2">
              Step 2 of 2 &bull; Complete Your Profile
            </span>
            <h1 className="text-[24px] font-bold text-[#111827] tracking-tight">
              Set up your athletic identity
            </h1>
            <p className="text-[13.5px] text-[#6B7280] mt-1">
              {user?.username ? (
                <>
                  Your public handle <strong className="text-[#111827]">@{user.username}</strong> is reserved.
                </>
              ) : (
                'Complete your sport, level, and location to publish your profile.'
              )}
            </p>
          </div>

          {!user && (
            <div className="mb-5 rounded-lg bg-[#FAF8F5] border border-[#B45309]/30 px-4 py-3 text-[13px] text-[#111827]">
              Please{' '}
              <Link to="/register" className="text-[#0284C7] font-semibold hover:underline">
                create an account
              </Link>{' '}
              or{' '}
              <Link to="/signin" className="text-[#0284C7] font-semibold hover:underline">
                log in
              </Link>{' '}
              first before onboarding.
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

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-[13px] font-semibold text-[#111827] mb-1.5">
                Profile Role
              </label>
              <div className="grid grid-cols-3 gap-2.5">
                {ROLES.map((item) => {
                  const Icon = item.icon;
                  const active = role === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleRoleSwitch(item.id)}
                      className={`rounded-xl border p-3 text-left transition-all flex items-center gap-2 ${
                        active
                          ? 'border-[#0284C7] bg-[#E0F2FE]/45 text-[#0284C7] font-semibold'
                          : 'border-gray-200 bg-white text-[#111827] hover:border-gray-300'
                      }`}
                    >
                      <Icon className="w-4 h-4 shrink-0" />
                      <span className="text-[14px]">{item.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div>
                <label htmlFor="onb-category" className="block text-[13px] font-semibold text-[#111827] mb-1">
                  Sport Category
                </label>
                <select
                  id="onb-category"
                  value={sportCategory}
                  onChange={(e) => setSportCategory(e.target.value)}
                  className="w-full bg-white border border-gray-300 rounded-lg py-2.5 px-3 text-[14px] text-[#111827] focus:outline-none focus:border-[#0284C7]"
                >
                  {SPORT_CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="onb-sport" className="block text-[13px] font-semibold text-[#111827] mb-1">
                  Primary Sport
                </label>
                <select
                  id="onb-sport"
                  value={sport}
                  onChange={(e) => setSport(e.target.value)}
                  className="w-full bg-white border border-gray-300 rounded-lg py-2.5 px-3 text-[14px] text-[#111827] focus:outline-none focus:border-[#0284C7]"
                >
                  {SPORTS_LIST.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label htmlFor="onb-level" className="block text-[13px] font-semibold text-[#111827] mb-1">
                Competitive Level
              </label>
              <select
                id="onb-level"
                value={level}
                onChange={(e) => setLevel(e.target.value)}
                className="w-full bg-white border border-gray-300 rounded-lg py-2.5 px-3 text-[14px] text-[#111827] focus:outline-none focus:border-[#0284C7]"
              >
                {levelOptions.map((lvl) => (
                  <option key={lvl} value={lvl}>
                    {lvl}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div>
                <label htmlFor="onb-city" className="block text-[13px] font-semibold text-[#111827] mb-1">
                  City
                </label>
                <div className="relative">
                  <MapPin className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    id="onb-city"
                    type="text"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="e.g. Mumbai"
                    required
                    className="w-full bg-white border border-gray-300 rounded-lg py-2.5 pl-9 pr-3 text-[14px] text-[#111827] focus:outline-none focus:border-[#0284C7]"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="onb-country" className="block text-[13px] font-semibold text-[#111827] mb-1">
                  Country
                </label>
                <select
                  id="onb-country"
                  value={country}
                  onChange={(e) => setCountry(e.target.value)}
                  className="w-full bg-white border border-gray-300 rounded-lg py-2.5 px-3 text-[14px] text-[#111827] focus:outline-none focus:border-[#0284C7]"
                >
                  {COUNTRIES_LIST.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <button
              type="submit"
              disabled={submitting || !user}
              className="w-full py-3 rounded-lg bg-[#0284C7] hover:bg-[#0369A1] disabled:opacity-60 text-white font-semibold text-[15px] hover:scale-[1.02] active:scale-[0.97] transition-all duration-150 flex items-center justify-center gap-2 mt-2"
            >
              {submitting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Publishing Profile...</span>
                </>
              ) : (
                <>
                  <span>Complete Onboarding</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>
        </div>
      </main>
      <Footer />
    </div>
  );
};
