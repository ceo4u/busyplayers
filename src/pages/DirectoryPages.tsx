import React, { useEffect, useMemo, useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { CheckCircle2, MapPin, X } from 'lucide-react';
import { AnimatePresence } from 'framer-motion';
import * as m from 'framer-motion/m';
import { DirectoryShell } from '../components/DirectoryShell';
import { AnimatedModal } from '../components/motion/AnimatedModal';
import {
  AcademyDirectoryCard,
  ClubhouseEmptyState,
  CoachDirectoryCard,
  LiveProfileCardItem,
  LiveProfileDirectoryCard,
  PlayerDirectoryCard,
} from '../components/cards/ClubhouseCards';
import { ease } from '../lib/motion';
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

function useLiveProfiles(role: 'athlete' | 'coach' | 'academy', sport: string, search: string) {
  const [profiles, setProfiles] = useState<LiveProfileCardItem[]>([]);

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
            className="space-y-3"
          >
            {livePlayers.map((lp, idx) => (
              <m.div
                key={`live-${lp.id}`}
                initial={idx < 12 ? { opacity: 0, y: 10 } : false}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.18, ease: ease.entrance, delay: idx * 0.04 }}
              >
                <LiveProfileDirectoryCard profile={lp} />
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
              >
                <PlayerDirectoryCard
                  athlete={athlete}
                  onSelect={() => setSelectedAthlete(athlete)}
                />
              </m.div>
            ))}
          </m.div>
        </AnimatePresence>
      ) : (
        <m.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.28, ease: ease.entrance }}
        >
          <ClubhouseEmptyState
            message="No players match those filters."
            onReset={resetAll}
          />
        </m.div>
      )}

      <AnimatedModal
        open={Boolean(selectedAthlete)}
        onClose={() => setSelectedAthlete(null)}
        ariaLabel={selectedAthlete ? selectedAthlete.name : 'Player details'}
        panelClassName="bg-white rounded-2xl border border-[#E5E0D8] max-w-md w-full p-6 shadow-2xl space-y-4"
      >
        {selectedAthlete && (
          <>
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-4">
                <img
                  src={selectedAthlete.avatar}
                  alt={selectedAthlete.name}
                  className="w-16 h-16 rounded-full object-cover ring-2 ring-white border border-[#E5E0D8] shadow-sm"
                />
                <div>
                  <h3 className="text-lg font-bold text-[#111827]">{selectedAthlete.name}</h3>
                  <p className="text-sm text-[#4B5563] flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-[#0284C7]" />
                    {selectedAthlete.level} &bull; {selectedAthlete.city}, {selectedAthlete.state}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSelectedAthlete(null)}
                aria-label="Close modal"
                className="p-1.5 rounded-full hover:bg-[#FAF8F5] text-[#4B5563] active:scale-[0.97] transition-all"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="flex flex-wrap gap-2">
              <span className="bg-[#F3EFEA] text-[#B45309] px-2.5 py-1 rounded-md text-xs font-medium">
                {selectedAthlete.sport}
              </span>
              <span className="bg-[#0284C7]/10 text-[#0284C7] px-2.5 py-1 rounded-md text-xs font-medium">
                {selectedAthlete.level}
              </span>
            </div>
            <p className="text-sm text-[#4B5563] leading-relaxed">{selectedAthlete.bio}</p>
            <div className="flex items-center gap-4 text-[13px] text-[#0284C7] font-medium">
              <span>GPA: {selectedAthlete.gpa}</span>
              {selectedAthlete.hasVerifiedStats && (
                <span className="inline-flex items-center gap-1 text-[#15803D]">
                  <CheckCircle2 className="w-4 h-4" /> Coach Evaluated
                </span>
              )}
            </div>
            <Link
              to="/join"
              className="block w-full py-2.5 rounded-lg bg-[#0284C7] text-white text-center text-[14px] font-semibold hover:bg-[#0369A1] hover:scale-[1.02] active:scale-[0.97] transition-all duration-150"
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
            className="space-y-3"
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
              >
                <AcademyDirectoryCard team={team} />
              </m.div>
            ))}
          </m.div>
        </AnimatePresence>
      ) : (
        <m.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.28, ease: ease.entrance }}
        >
          <ClubhouseEmptyState
            message="No academies match those filters."
            onReset={resetAll}
          />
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
            className="space-y-3"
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
              >
                <CoachDirectoryCard coach={coach} />
              </m.div>
            ))}
          </m.div>
        </AnimatePresence>
      ) : (
        <m.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.28, ease: ease.entrance }}
        >
          <ClubhouseEmptyState
            message="No coaches match those filters."
            onReset={resetAll}
          />
        </m.div>
      )}
    </DirectoryShell>
  );
};
