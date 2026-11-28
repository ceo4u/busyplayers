import React, { useEffect, useMemo, useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { Timer, Video, CheckCircle2, MapPin, X } from 'lucide-react';
import { AnimatePresence } from 'framer-motion';
import * as m from 'framer-motion/m';
import { DirectoryShell } from '../components/DirectoryShell';
import { TeamCrest } from '../components/BrandAssets';
import { AnimatedModal } from '../components/motion/AnimatedModal';
import { ease } from '../lib/motion';

interface LiveProfileItem {
  id: number;
  role: 'athlete' | 'coach' | 'academy';
  fullName: string;
  username: string;
  sportCategory: string | null;
  sport: string;
  level: string | null;
  city: string | null;
  country: string | null;
}

function useLiveProfiles(role: 'athlete' | 'coach' | 'academy', sport: string, search: string) {
  const [profiles, setProfiles] = useState<LiveProfileItem[]>([]);

  useEffect(() => {
    let active = true;
    const params = new URLSearchParams({ role });
    if (sport) params.set('sport', sport);
    if (search) params.set('q', search);

    fetch(`/api/profiles?${params.toString()}`)
      .then((res) => (res.ok ? res.json() : { profiles: [] }))
      .then((data) => {
        if (active && Array.isArray(data.profiles)) {
          setProfiles(data.profiles);
        }
      })
      .catch(() => {
        if (active) setProfiles([]);
      });

    return () => {
      active = false;
    };
  }, [role, sport, search]);

  return profiles;
}
import {
  ATHLETES_CAROUSEL,
  AthleteProfile,
  COACHES_CAROUSEL,
  TEAMS_CAROUSEL,
} from '../data/mockData';
import {
  COACH_GRADES,
  CONFERENCES_LIST,
  COUNTRIES_LIST,
  LEVELS_LIST,
  LOCATIONS_LIST,
  PLAYER_CAREER_LEVELS,
  POSITIONS_LIST,
  SPORTS_LIST,
} from '../data/options';

export const AthletesPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [search, setSearch] = useState(searchParams.get('q') || '');
  const [sport, setSport] = useState(searchParams.get('sport') || '');
  const [level, setLevel] = useState(searchParams.get('level') || '');
  const [position, setPosition] = useState(searchParams.get('pos') || '');
  const [state, setState] = useState(searchParams.get('state') || '');
  const [country, setCountry] = useState(searchParams.get('country') || '');
  const [sort, setSort] = useState('Distance');
  const [page, setPage] = useState(1);
  const [selectedAthlete, setSelectedAthlete] = useState<AthleteProfile | null>(null);
  const livePlayers = useLiveProfiles('athlete', sport, search);

  const resetAll = () => {
    setSearch('');
    setSport('');
    setLevel('');
    setPosition('');
    setState('');
    setCountry('');
    setSearchParams({});
  };

  const filtered = useMemo(() => {
    return ATHLETES_CAROUSEL.filter((a) => {
      if (search && !a.name.toLowerCase().includes(search.toLowerCase()) && !a.listName.toLowerCase().includes(search.toLowerCase())) {
        return false;
      }
      if (sport && a.sport !== sport) return false;
      if (level && a.level !== level) return false;
      if (position && !a.positions.split(',').map((p) => p.trim()).includes(position)) return false;
      if (state && a.state !== state) return false;
      if (country && a.country !== country) return false;
      return true;
    }).sort((a, b) => (sort === 'Newest' ? b.gradYear.localeCompare(a.gradYear) : 0));
  }, [search, sport, level, position, state, country, sort]);

  return (
    <DirectoryShell
      title="Players"
      searchPlaceholder="Search by player name"
      searchValue={search}
      onSearchChange={setSearch}
      filters={[
        { key: 'sport', label: 'All Sports', value: sport, options: SPORTS_LIST, onChange: setSport, isPrimaryOutline: true },
        {
          key: 'level',
          label: 'Any Level',
          value: level,
          options: PLAYER_CAREER_LEVELS.map((o) => o.label),
          onChange: setLevel,
        },
        { key: 'pos', label: 'Position', value: position, options: POSITIONS_LIST, onChange: setPosition },
        { key: 'country', label: 'Any Country', value: country, options: COUNTRIES_LIST, onChange: setCountry },
        { key: 'state', label: 'State', value: state, options: LOCATIONS_LIST, onChange: setState },
      ]}
      onResetFilters={resetAll}
      countText={`${filtered.length + livePlayers.length} matching players (1.5M+ total network)`}
      sortValue={sort}
      onSortChange={setSort}
      totalPages={400}
      currentPage={page}
      onPageChange={setPage}
    >
      {filtered.length > 0 || livePlayers.length > 0 ? (
        <AnimatePresence mode="wait">
          <m.div
            key={`${search}|${sport}|${level}|${position}|${state}|${country}|${sort}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.14, ease: ease.hover }}
            className="divide-y divide-gray-200"
          >
            {livePlayers.map((lp, idx) => (
              <m.div
                key={`live-${lp.id}`}
                initial={idx < 12 ? { opacity: 0, y: 10 } : false}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.18, ease: ease.entrance, delay: idx * 0.04 }}
                className="group px-5 py-4 flex items-center justify-between gap-4 hover:-translate-y-[2px] hover:bg-gray-50/80 transition-[transform,background-color] duration-[180ms] ease-[cubic-bezier(0.4,0,0.2,1)] motion-reduce:hover:translate-y-0"
              >
                <div className="flex items-start gap-4 min-w-0">
                  <div className="w-14 h-14 rounded-full bg-[#0284C7]/10 text-[#0284C7] font-bold text-[18px] flex items-center justify-center border border-[#0284C7]/20 shrink-0">
                    {lp.fullName.charAt(0).toUpperCase()}
                  </div>
                  <div className="min-w-0">
                    <Link
                      to={`/u/${lp.username}`}
                      className="text-[16px] font-semibold text-[#0284C7] hover:underline truncate block"
                    >
                      {lp.fullName}
                    </Link>
                    <div className="text-[13.5px] text-[#374151] mt-0.5">
                      @{lp.username} &bull; {lp.level || 'Member'}
                      {lp.city || lp.country ? ` • ${[lp.city, lp.country].filter(Boolean).join(', ')}` : ''}
                    </div>
                    <div className="flex flex-wrap gap-1.5 mt-2">
                      {lp.sport && (
                        <span className="px-2 py-0.5 rounded bg-[#E0F2FE]/60 text-[#0284C7] text-[12px] font-medium">
                          {lp.sport}
                        </span>
                      )}
                      <span className="px-2 py-0.5 rounded bg-[#15803D]/10 text-[#15803D] text-[12px] font-medium">
                        Registered Profile
                      </span>
                    </div>
                  </div>
                </div>
              </m.div>
            ))}
            {filtered.map((athlete, idx) => (
              <m.div
                key={athlete.id}
                initial={idx < 12 ? { opacity: 0, y: 10 } : false}
                animate={{ opacity: 1, y: 0 }}
                transition={
                  idx < 12
                    ? { duration: 0.18, ease: ease.entrance, delay: idx * 0.04 }
                    : { duration: 0 }
                }
                onClick={() => setSelectedAthlete(athlete)}
                className="group px-5 py-4 flex items-center justify-between gap-4 hover:-translate-y-[2px] hover:bg-gray-50/80 transition-[transform,background-color] duration-[180ms] ease-[cubic-bezier(0.4,0,0.2,1)] motion-reduce:hover:translate-y-0 cursor-pointer"
              >
                <div className="flex items-start gap-4 min-w-0">
                  <img
                    src={athlete.avatar}
                    alt={athlete.name}
                    className="w-14 h-14 rounded-full object-cover border border-gray-200 shrink-0"
                  />
                  <div className="min-w-0">
                    <div className="text-[16px] font-semibold text-[#0369A1] hover:underline truncate">
                      {athlete.listName}
                    </div>
                    <div className="text-[13.5px] text-[#374151] mt-0.5">
                      {athlete.level} &bull; {athlete.city}, {athlete.state}
                    </div>
                    <div className="flex flex-wrap gap-1.5 mt-2">
                      <span className="px-2 py-0.5 rounded bg-[#F3F4F6] text-[#4B5563] text-[12px]">
                        {athlete.positions}
                      </span>
                      <span className="px-2 py-0.5 rounded bg-[#F3F4F6] text-[#4B5563] text-[12px]">
                        {athlete.heightWeight}
                      </span>
                      <span className="px-2 py-0.5 rounded bg-[#F3F4F6] text-[#4B5563] text-[12px] transition-colors duration-[180ms] group-hover:bg-[#E0F2FE]/60 group-hover:text-[#0284C7]">
                        {athlete.sport}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="seal-hover-sheen rounded-md px-2 py-1 flex items-center gap-3 shrink-0">
                  <Timer
                    className={`w-5 h-5 ${
                      athlete.hasVerifiedStats ? 'text-[#64748B]' : 'text-gray-300'
                    }`}
                    aria-label="Verified stats"
                  />
                  <Video
                    className={`w-5 h-5 ${athlete.hasVideo ? 'text-[#0369A1]' : 'text-gray-300'}`}
                    aria-label="Highlight video"
                  />
                </div>
              </m.div>
            ))}
          </m.div>
        </AnimatePresence>
      ) : (
        <m.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.28, ease: ease.entrance }}
          className="px-6 py-12 text-center text-gray-500"
        >
          <p className="text-[15px] font-medium text-[#111827]">No players match those filters.</p>
          <button
            type="button"
            onClick={resetAll}
            className="empty-cta-float mt-3 inline-flex items-center px-3 py-1.5 rounded-md text-[14px] font-semibold text-[#0284C7] hover:underline active:scale-[0.97]"
          >
            Reset all filters
          </button>
        </m.div>
      )}

      <AnimatedModal
        open={Boolean(selectedAthlete)}
        onClose={() => setSelectedAthlete(null)}
        ariaLabel={selectedAthlete ? selectedAthlete.name : 'Player details'}
        panelClassName="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl space-y-4"
      >
        {selectedAthlete && (
          <>
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-4">
                <img
                  src={selectedAthlete.avatar}
                  alt={selectedAthlete.name}
                  className="w-16 h-16 rounded-full object-cover border border-gray-200"
                />
                <div>
                  <h3 className="text-[19px] font-bold text-[#111827]">{selectedAthlete.name}</h3>
                  <p className="text-[13px] text-gray-500 flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5" />
                    {selectedAthlete.level} &bull; {selectedAthlete.city}, {selectedAthlete.state}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSelectedAthlete(null)}
                aria-label="Close modal"
                className="p-1 rounded-full hover:bg-gray-100 active:scale-[0.97]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <p className="text-[14px] text-[#374151] leading-relaxed">{selectedAthlete.bio}</p>
            <div className="flex items-center gap-4 text-[13px] text-[#0369A1] font-medium">
              <span>GPA: {selectedAthlete.gpa}</span>
              {selectedAthlete.hasVerifiedStats && (
                <span className="inline-flex items-center gap-1">
                  <CheckCircle2 className="w-4 h-4" /> Coach Evaluated
                </span>
              )}
            </div>
            <Link
              to="/join"
              className="block w-full py-2.5 rounded-lg bg-[#0369A1] text-white text-center text-[14px] font-semibold hover:bg-[#025a8a] active:scale-[0.97] transition-[transform,colors] duration-[90ms]"
            >
              Sign Up to Contact Coach
            </Link>
          </>
        )}
      </AnimatedModal>
    </DirectoryShell>
  );
};

export const TeamsPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [search, setSearch] = useState(searchParams.get('q') || '');
  const [sport, setSport] = useState(searchParams.get('sport') || '');
  const [level, setLevel] = useState(searchParams.get('level') || '');
  const [state, setState] = useState(searchParams.get('state') || '');
  const [country, setCountry] = useState(searchParams.get('country') || '');
  const [conference, setConference] = useState('');
  const [sort, setSort] = useState('Distance');
  const [page, setPage] = useState(1);

  const resetAll = () => {
    setSearch('');
    setSport('');
    setLevel('');
    setState('');
    setCountry('');
    setConference('');
    setSearchParams({});
  };

  const filtered = useMemo(() => {
    return TEAMS_CAROUSEL.filter((t) => {
      if (
        search &&
        !t.name.toLowerCase().includes(search.toLowerCase()) &&
        !t.city.toLowerCase().includes(search.toLowerCase()) &&
        !t.state.toLowerCase().includes(search.toLowerCase())
      ) {
        return false;
      }
      if (sport && t.sport !== sport) return false;
      if (level && t.level !== level) return false;
      if (state && t.state !== state) return false;
      if (country && t.country !== country) return false;
      if (conference && t.conference !== conference) return false;
      return true;
    });
  }, [search, sport, level, state, country, conference]);

  return (
    <DirectoryShell
      title="Academies"
      searchPlaceholder="Search by name or location"
      searchValue={search}
      onSearchChange={setSearch}
      filters={[
        { key: 'sport', label: 'All sports', value: sport, options: SPORTS_LIST, onChange: setSport, isPrimaryOutline: true },
        { key: 'level', label: 'Level', value: level, options: LEVELS_LIST, onChange: setLevel },
        { key: 'country', label: 'Any Country', value: country, options: COUNTRIES_LIST, onChange: setCountry },
        { key: 'state', label: 'State', value: state, options: LOCATIONS_LIST, onChange: setState },
        { key: 'conf', label: 'Conference', value: conference, options: CONFERENCES_LIST, onChange: setConference },
      ]}
      onResetFilters={resetAll}
      countText={`${filtered.length} matching academies (166.3K total network)`}
      sortValue={sort}
      onSortChange={setSort}
      totalPages={400}
      currentPage={page}
      onPageChange={setPage}
    >
      {filtered.length > 0 ? (
        <AnimatePresence mode="wait">
          <m.div
            key={`${search}|${sport}|${level}|${state}|${country}|${conference}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.14, ease: ease.hover }}
            className="divide-y divide-gray-200"
          >
            {filtered.map((team, idx) => (
              <m.div
                key={team.id}
                initial={idx < 12 ? { opacity: 0, y: 10 } : false}
                animate={{ opacity: 1, y: 0 }}
                transition={
                  idx < 12
                    ? { duration: 0.18, ease: ease.entrance, delay: idx * 0.04 }
                    : { duration: 0 }
                }
                className="group px-5 py-4 flex items-center justify-between gap-4 hover:-translate-y-[2px] hover:bg-gray-50/80 transition-[transform,background-color] duration-[180ms] ease-[cubic-bezier(0.4,0,0.2,1)] motion-reduce:hover:translate-y-0"
              >
                <div className="flex items-center gap-4 min-w-0">
                  <div className="seal-hover-sheen w-12 h-12 rounded-lg border border-gray-200 bg-white flex items-center justify-center p-0.5 shrink-0">
                    <TeamCrest crest={team.crest} size={42} />
                  </div>
                  <div className="min-w-0">
                    <Link
                      to="/join"
                      className="text-[16px] font-semibold text-[#0369A1] hover:underline truncate block"
                    >
                      {team.name}
                    </Link>
                    <div className="text-[13.5px] text-[#374151] mt-0.5">
                      {team.level} &bull; {team.city}, {team.country === 'United States' ? team.state : team.country}
                    </div>
                    <span className="inline-block mt-1.5 px-2 py-0.5 rounded bg-[#F3F4F6] text-[#4B5563] text-[12px] transition-colors duration-[180ms] group-hover:bg-[#E0F2FE]/60 group-hover:text-[#0284C7]">
                      {team.sport === 'Volleyball (W)' ? "Women's Volleyball" : team.sport}
                    </span>
                  </div>
                </div>
                <span className="hidden sm:inline-block text-[13px] text-gray-500">
                  {team.coachCount} coaches
                </span>
              </m.div>
            ))}
          </m.div>
        </AnimatePresence>
      ) : (
        <m.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.28, ease: ease.entrance }}
          className="px-6 py-12 text-center text-gray-500"
        >
          <p className="text-[15px] font-medium text-[#111827]">No academies match those filters.</p>
          <button
            type="button"
            onClick={resetAll}
            className="empty-cta-float mt-3 inline-flex items-center px-3 py-1.5 rounded-md text-[14px] font-semibold text-[#0284C7] hover:underline active:scale-[0.97]"
          >
            Reset all filters
          </button>
        </m.div>
      )}
    </DirectoryShell>
  );
};

export const CoachesPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [search, setSearch] = useState(searchParams.get('q') || '');
  const [sport, setSport] = useState(searchParams.get('sport') || '');
  const [level, setLevel] = useState(searchParams.get('level') || '');
  const [state, setState] = useState(searchParams.get('state') || '');
  const [country, setCountry] = useState(searchParams.get('country') || '');
  const [sort, setSort] = useState('Distance');
  const [page, setPage] = useState(1);

  const resetAll = () => {
    setSearch('');
    setSport('');
    setLevel('');
    setState('');
    setCountry('');
    setSearchParams({});
  };

  const filtered = useMemo(() => {
    return COACHES_CAROUSEL.filter((c) => {
      if (
        search &&
        !c.name.toLowerCase().includes(search.toLowerCase()) &&
        !c.team.toLowerCase().includes(search.toLowerCase())
      ) {
        return false;
      }
      if (sport && c.sport !== sport) return false;
      if (level && c.level !== level) return false;
      if (state && c.state !== state) return false;
      if (country && c.country !== country) return false;
      return true;
    });
  }, [search, sport, level, state, country]);

  return (
    <DirectoryShell
      title="Coaches"
      searchPlaceholder="Search by name"
      searchValue={search}
      onSearchChange={setSearch}
      filters={[
        { key: 'sport', label: 'All sports', value: sport, options: SPORTS_LIST, onChange: setSport, isPrimaryOutline: true },
        {
          key: 'level',
          label: 'Any Grade',
          value: level,
          options: COACH_GRADES.map((o) => o.label),
          onChange: setLevel,
        },
        { key: 'country', label: 'Any Country', value: country, options: COUNTRIES_LIST, onChange: setCountry },
        { key: 'state', label: 'State', value: state, options: LOCATIONS_LIST, onChange: setState },
      ]}
      onResetFilters={resetAll}
      countText={`${filtered.length} matching coaches (176.7K total network)`}
      sortValue={sort}
      onSortChange={setSort}
      totalPages={400}
      currentPage={page}
      onPageChange={setPage}
    >
      {filtered.length > 0 ? (
        <AnimatePresence mode="wait">
          <m.div
            key={`${search}|${sport}|${level}|${state}|${country}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.14, ease: ease.hover }}
            className="divide-y divide-gray-200"
          >
            {filtered.map((coach, idx) => (
              <m.div
                key={coach.id}
                initial={idx < 12 ? { opacity: 0, y: 10 } : false}
                animate={{ opacity: 1, y: 0 }}
                transition={
                  idx < 12
                    ? { duration: 0.18, ease: ease.entrance, delay: idx * 0.04 }
                    : { duration: 0 }
                }
                className="group px-5 py-4 flex items-center justify-between gap-4 hover:-translate-y-[2px] hover:bg-gray-50/80 transition-[transform,background-color] duration-[180ms] ease-[cubic-bezier(0.4,0,0.2,1)] motion-reduce:hover:translate-y-0"
              >
                <div className="flex items-center gap-4 min-w-0">
                  <img
                    src={coach.avatar}
                    alt={coach.name}
                    className="w-14 h-14 rounded-full object-cover border border-gray-200 shrink-0"
                  />
                  <div className="min-w-0">
                    <Link
                      to="/join"
                      className="text-[16px] font-semibold text-[#0369A1] hover:underline truncate block"
                    >
                      {coach.name}
                    </Link>
                    <div className="text-[13.5px] text-[#374151] mt-0.5 truncate">
                      {coach.role} at {coach.team} &bull; {coach.city}, {coach.state}
                    </div>
                    <div className="flex flex-wrap gap-1.5 mt-1.5">
                      <span className="seal-hover-sheen px-2 py-0.5 rounded bg-[#F3F4F6] text-[#4B5563] text-[12px]">
                        {coach.level}
                      </span>
                      <span className="px-2 py-0.5 rounded bg-[#F3F4F6] text-[#4B5563] text-[12px] transition-colors duration-[180ms] group-hover:bg-[#E0F2FE]/60 group-hover:text-[#0284C7]">
                        {coach.sport}
                      </span>
                    </div>
                  </div>
                </div>
              </m.div>
            ))}
          </m.div>
        </AnimatePresence>
      ) : (
        <m.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.28, ease: ease.entrance }}
          className="px-6 py-12 text-center text-gray-500"
        >
          <p className="text-[15px] font-medium text-[#111827]">No coaches match those filters.</p>
          <button
            type="button"
            onClick={resetAll}
            className="empty-cta-float mt-3 inline-flex items-center px-3 py-1.5 rounded-md text-[14px] font-semibold text-[#0284C7] hover:underline active:scale-[0.97]"
          >
            Reset all filters
          </button>
        </m.div>
      )}
    </DirectoryShell>
  );
};
