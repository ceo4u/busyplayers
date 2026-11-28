import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronRight, MapPin, User } from 'lucide-react';
import * as m from 'framer-motion/m';
import { DirectoryShell } from '../components/DirectoryShell';
import { TeamCrest } from '../components/BrandAssets';
import {
  CARD_LIFT_MOTION,
  CLUBHOUSE_CARD_BASE,
  ClubhouseEmptyState,
} from '../components/cards/ClubhouseCards';
import {
  CAMPS_EVENTS_DATA,
  COACHING_JOBS_DATA,
  COMMITMENTS_DATA,
  RECRUITING_NEEDS_DATA,
  TRANSFER_PORTAL_DATA,
} from '../data/mockData';
import {
  CONFERENCES_LIST,
  GRAD_YEARS,
  LEVELS_LIST,
  LOCATIONS_LIST,
  POSITIONS_LIST,
  SPORTS_LIST,
} from '../data/options';

export const CommitmentsPage: React.FC = () => {
  const [search, setSearch] = useState('');
  const [sport, setSport] = useState('');
  const [gradClass, setGradClass] = useState('');
  const [athleteState, setAthleteState] = useState('');
  const [level, setLevel] = useState('');
  const [teamState, setTeamState] = useState('');
  const [conference, setConference] = useState('');
  const [page, setPage] = useState(1);

  const resetAll = () => {
    setSearch('');
    setSport('');
    setGradClass('');
    setAthleteState('');
    setLevel('');
    setTeamState('');
    setConference('');
  };

  const filtered = useMemo(() => {
    return COMMITMENTS_DATA.filter((item) => {
      if (search && !item.athleteName.toLowerCase().includes(search.toLowerCase())) return false;
      if (sport && item.sport !== sport) return false;
      if (gradClass && item.gradYear !== gradClass) return false;
      if (athleteState && item.athleteState !== athleteState) return false;
      if (level && item.level !== level) return false;
      if (teamState && item.schoolState !== teamState) return false;
      if (conference && item.conference !== conference) return false;
      return true;
    });
  }, [search, sport, gradClass, athleteState, level, teamState, conference]);

  return (
    <DirectoryShell
      title="Commitments"
      searchPlaceholder="Search by athlete name"
      searchValue={search}
      onSearchChange={setSearch}
      filters={[
        { key: 'sport', label: 'All sports', value: sport, options: SPORTS_LIST, onChange: setSport, isPrimaryOutline: true },
        { key: 'class', label: 'Recruiting Class', value: gradClass, options: GRAD_YEARS, onChange: setGradClass },
        { key: 'athState', label: 'Athlete State', value: athleteState, options: LOCATIONS_LIST, onChange: setAthleteState },
        { key: 'level', label: 'Level', value: level, options: LEVELS_LIST, onChange: setLevel },
        { key: 'teamState', label: 'Team State', value: teamState, options: LOCATIONS_LIST, onChange: setTeamState },
        { key: 'conf', label: 'Conference', value: conference, options: CONFERENCES_LIST, onChange: setConference },
      ]}
      onResetFilters={resetAll}
      countText="188,118 commitments"
      totalPages={9406}
      currentPage={page}
      onPageChange={setPage}
    >
      {filtered.length > 0 ? (
        filtered.map((item) => (
          <m.div
            key={item.id}
            {...CARD_LIFT_MOTION}
            className={`group p-4 sm:p-5 grid grid-cols-1 md:grid-cols-2 gap-5 items-center ${CLUBHOUSE_CARD_BASE}`}
          >
            {/* Left: Athlete */}
            <div className="flex items-center gap-4 min-w-0">
              {item.athleteAvatar ? (
                <img
                  src={item.athleteAvatar}
                  alt={item.athleteName}
                  className="w-14 h-14 rounded-full object-cover ring-2 ring-white border border-[#E5E0D8] shadow-sm shrink-0"
                />
              ) : (
                <div className="w-14 h-14 rounded-full bg-[#F3EFEA] ring-2 ring-white border border-[#E5E0D8] flex items-center justify-center text-[#4B5563] shrink-0">
                  <User className="w-7 h-7 fill-current" />
                </div>
              )}
              <div className="min-w-0">
                <div className="flex items-center gap-1.5 flex-wrap">
                  <Link
                    to="/join"
                    className="text-lg font-bold text-[#111827] group-hover:text-[#0284C7] hover:underline transition-colors"
                  >
                    {item.athleteName}
                  </Link>
                  <span className="text-[#0284C7] text-xs font-medium">&bull; {item.postedAgo}</span>
                </div>
                <p className="text-sm text-[#4B5563] mt-0.5">
                  HS {item.gradYear} &bull; {item.athleteLocation}
                </p>
                <span className="bg-[#F3EFEA] text-[#B45309] px-2.5 py-1 rounded-md text-xs font-medium inline-block mt-2">
                  {item.sport}
                </span>
              </div>
            </div>

            {/* Right: College Program */}
            <div className="flex items-center justify-between gap-4 min-w-0">
              <div className="flex items-center gap-4 min-w-0">
                <div className="w-12 h-12 rounded-xl border border-[#E5E0D8] ring-2 ring-white bg-white shadow-sm flex items-center justify-center shrink-0">
                  <TeamCrest crest={item.crest} size={42} />
                </div>
                <div className="min-w-0">
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-[#B45309]">
                    {item.gradYear} COMMIT
                  </div>
                  <div className="text-lg font-bold text-[#111827] truncate">
                    {item.schoolName}
                  </div>
                  <div className="flex items-center gap-2 mt-1 flex-wrap">
                    <span className="bg-[#0284C7]/10 text-[#0284C7] px-2.5 py-0.5 rounded-md text-xs font-medium">
                      {item.level}
                    </span>
                    <span className="text-sm text-[#4B5563]">{item.schoolLocation}</span>
                  </div>
                </div>
              </div>
              <ChevronRight className="w-5 h-5 text-[#4B5563] group-hover:text-[#0284C7] group-hover:translate-x-1 transition-all duration-150 shrink-0" />
            </div>
          </m.div>
        ))
      ) : (
        <ClubhouseEmptyState message="No commitments match those filters." onReset={resetAll} />
      )}
    </DirectoryShell>
  );
};

export const RecruitingNeedsPage: React.FC = () => {
  const [sport, setSport] = useState('');
  const [gradClass, setGradClass] = useState('');
  const [state, setState] = useState('');
  const [level, setLevel] = useState('');
  const [position, setPosition] = useState('');

  const resetAll = () => {
    setSport('');
    setGradClass('');
    setState('');
    setLevel('');
    setPosition('');
  };

  const filtered = useMemo(() => {
    return RECRUITING_NEEDS_DATA.filter((item) => {
      if (sport && item.sport !== sport) return false;
      if (gradClass && item.gradClass !== gradClass) return false;
      if (state && item.state !== state) return false;
      if (level && item.level !== level) return false;
      if (position && item.position !== position) return false;
      return true;
    });
  }, [sport, gradClass, state, level, position]);

  return (
    <DirectoryShell
      title="Recruiting needs"
      filters={[
        { key: 'sport', label: 'All sports', value: sport, options: SPORTS_LIST, onChange: setSport, isPrimaryOutline: true },
        { key: 'class', label: 'Recruiting class', value: gradClass, options: GRAD_YEARS, onChange: setGradClass },
        { key: 'state', label: 'State/Province', value: state, options: LOCATIONS_LIST, onChange: setState },
        { key: 'level', label: 'Level', value: level, options: LEVELS_LIST, onChange: setLevel },
        {
          key: 'pos',
          label: 'Position',
          value: position,
          options: POSITIONS_LIST,
          onChange: setPosition,
          disabled: !sport,
        },
      ]}
      onResetFilters={resetAll}
      countText="14,901 recruiting needs"
    >
      {filtered.length > 0 ? (
        filtered.map((item) => (
          <m.div
            key={item.id}
            {...CARD_LIFT_MOTION}
            className={`group p-5 ${CLUBHOUSE_CARD_BASE}`}
          >
            <div className="mb-3 inline-flex rounded-xl ring-2 ring-white border border-[#E5E0D8] p-1 bg-white shadow-sm">
              <TeamCrest crest={item.crest} size={46} />
            </div>
            <div>
              <Link
                to="/join"
                className="text-lg font-bold text-[#111827] group-hover:text-[#0284C7] hover:underline transition-colors inline-block"
              >
                {item.title}
              </Link>
            </div>
            <div className="text-sm font-semibold text-[#111827] mt-0.5">{item.schoolSport}</div>
            <div className="flex flex-wrap items-center gap-2 mt-2">
              <span className="bg-[#0284C7]/10 text-[#0284C7] px-2.5 py-1 rounded-md text-xs font-medium">
                {item.level}
              </span>
              <span className="bg-[#F3EFEA] text-[#B45309] px-2.5 py-1 rounded-md text-xs font-medium">
                {item.sport}
              </span>
              <span className="text-sm text-[#4B5563]">in {item.location}</span>
            </div>

            <div className="flex items-center gap-3 mt-4 pt-3 border-t border-[#E5E0D8]/60">
              <img
                src={item.coachAvatar}
                alt={item.coachName}
                className="w-9 h-9 rounded-full object-cover ring-2 ring-white border border-[#E5E0D8] shadow-sm shrink-0"
              />
              <p className="text-sm text-[#4B5563] italic">{item.quote}</p>
            </div>
            <div className="text-xs text-[#4B5563] mt-3">{item.postedAgo}</div>
          </m.div>
        ))
      ) : (
        <ClubhouseEmptyState message="No recruiting needs match those filters." onReset={resetAll} />
      )}
    </DirectoryShell>
  );
};

export const TransferPortalPage: React.FC = () => {
  const [sport, setSport] = useState('');
  const [level, setLevel] = useState('');
  const [state, setState] = useState('');

  const resetAll = () => {
    setSport('');
    setLevel('');
    setState('');
  };

  const filtered = useMemo(() => {
    return TRANSFER_PORTAL_DATA.filter((item) => {
      if (sport && item.sport !== sport) return false;
      if (level && item.previousLevel !== level) return false;
      if (state && item.state !== state) return false;
      return true;
    });
  }, [sport, level, state]);

  return (
    <DirectoryShell
      title="Transfer portal"
      filters={[
        { key: 'sport', label: 'All sports', value: sport, options: SPORTS_LIST, onChange: setSport, isPrimaryOutline: true },
        { key: 'level', label: 'Previous level', value: level, options: LEVELS_LIST, onChange: setLevel },
        { key: 'state', label: 'State', value: state, options: LOCATIONS_LIST, onChange: setState },
      ]}
      onResetFilters={resetAll}
      countText="2,140 transfer portal athletes"
    >
      {filtered.length > 0 ? (
        filtered.map((item) => (
          <m.div
            key={item.id}
            {...CARD_LIFT_MOTION}
            className={`group p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${CLUBHOUSE_CARD_BASE}`}
          >
            <div className="flex items-center gap-4 min-w-0">
              <img
                src={item.avatar}
                alt={item.athleteName}
                className="w-14 h-14 rounded-full object-cover ring-2 ring-white border border-[#E5E0D8] shadow-sm shrink-0"
              />
              <div className="min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <Link
                    to="/join"
                    className="text-lg font-bold text-[#111827] group-hover:text-[#0284C7] hover:underline transition-colors"
                  >
                    {item.athleteName}
                  </Link>
                  <span className="text-xs text-[#4B5563]">&bull; {item.postedAgo}</span>
                </div>
                <p className="text-sm text-[#4B5563] mt-0.5">
                  {item.previousSchool} &bull; {item.eligibility}
                </p>
                <div className="flex flex-wrap items-center gap-1.5 mt-2">
                  <span className="bg-[#0284C7]/10 text-[#0284C7] px-2.5 py-1 rounded-md text-xs font-medium">
                    {item.previousLevel}
                  </span>
                  <span className="bg-[#F3EFEA] text-[#B45309] px-2.5 py-1 rounded-md text-xs font-medium">
                    {item.sport}
                  </span>
                  <span className="px-2.5 py-1 rounded-md bg-[#FAF8F5] border border-[#E5E0D8] text-[#4B5563] text-xs font-medium">
                    {item.positions}
                  </span>
                  <span className="px-2.5 py-1 rounded-md bg-[#FAF8F5] border border-[#E5E0D8] text-[#4B5563] text-xs font-medium">
                    {item.heightWeight}
                  </span>
                </div>
              </div>
            </div>
            <Link
              to="/join"
              className="inline-flex items-center gap-1.5 self-start sm:self-center shrink-0 px-4 py-2 rounded-lg border border-[#0284C7] text-[#0284C7] text-sm font-semibold hover:bg-[#0284C7] hover:text-white hover:scale-[1.02] active:scale-[0.97] transition-all duration-150 group/link"
            >
              <span>View Portal Profile</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-150 group-hover/link:translate-x-1" />
            </Link>
          </m.div>
        ))
      ) : (
        <ClubhouseEmptyState message="No transfer portal profiles match those filters." onReset={resetAll} />
      )}
    </DirectoryShell>
  );
};

export const CoachingJobsPage: React.FC = () => {
  const [sport, setSport] = useState('');
  const [level, setLevel] = useState('');
  const [state, setState] = useState('');

  const resetAll = () => {
    setSport('');
    setLevel('');
    setState('');
  };

  const filtered = useMemo(() => {
    return COACHING_JOBS_DATA.filter((item) => {
      if (sport && item.sport !== sport) return false;
      if (level && item.level !== level) return false;
      if (state && item.state !== state) return false;
      return true;
    });
  }, [sport, level, state]);

  return (
    <DirectoryShell
      title="Coaching jobs"
      filters={[
        { key: 'sport', label: 'All sports', value: sport, options: SPORTS_LIST, onChange: setSport, isPrimaryOutline: true },
        { key: 'level', label: 'Level', value: level, options: LEVELS_LIST, onChange: setLevel },
        { key: 'state', label: 'State', value: state, options: LOCATIONS_LIST, onChange: setState },
      ]}
      onResetFilters={resetAll}
      countText="4,120 open coaching jobs"
    >
      {filtered.length > 0 ? (
        filtered.map((job) => (
          <m.div
            key={job.id}
            {...CARD_LIFT_MOTION}
            className={`group p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${CLUBHOUSE_CARD_BASE}`}
          >
            <div className="flex items-center gap-4 min-w-0">
              <div className="w-12 h-12 rounded-xl border border-[#E5E0D8] ring-2 ring-white bg-white shadow-sm flex items-center justify-center shrink-0">
                <TeamCrest crest={job.crest} size={42} />
              </div>
              <div className="min-w-0">
                <Link
                  to="/join"
                  className="text-lg font-bold text-[#111827] group-hover:text-[#0284C7] hover:underline transition-colors block"
                >
                  {job.title}
                </Link>
                <p className="text-sm text-[#4B5563] mt-0.5">
                  {job.organization} &bull; {job.location} &bull; {job.employmentType} &bull; {job.postedAgo}
                </p>
                <div className="flex flex-wrap items-center gap-1.5 mt-2">
                  <span className="bg-[#0284C7]/10 text-[#0284C7] px-2.5 py-1 rounded-md text-xs font-medium">
                    {job.level}
                  </span>
                  <span className="bg-[#F3EFEA] text-[#B45309] px-2.5 py-1 rounded-md text-xs font-medium">
                    {job.sport}
                  </span>
                </div>
              </div>
            </div>
            <Link
              to="/join"
              className="inline-block self-start sm:self-center shrink-0 px-4 py-2 rounded-lg bg-[#0284C7] text-white text-sm font-semibold hover:bg-[#0369A1] hover:scale-[1.02] active:scale-[0.97] transition-all duration-150"
            >
              Apply
            </Link>
          </m.div>
        ))
      ) : (
        <ClubhouseEmptyState message="No coaching jobs match those filters." onReset={resetAll} />
      )}
    </DirectoryShell>
  );
};

export const CampsEventsPage: React.FC = () => {
  const [sport, setSport] = useState('');
  const [level, setLevel] = useState('');
  const [state, setState] = useState('');

  const resetAll = () => {
    setSport('');
    setLevel('');
    setState('');
  };

  const filtered = useMemo(() => {
    return CAMPS_EVENTS_DATA.filter((item) => {
      if (sport && item.sport !== sport) return false;
      if (level && item.level !== level) return false;
      if (state && item.state !== state) return false;
      return true;
    });
  }, [sport, level, state]);

  return (
    <DirectoryShell
      title="Camps and events"
      filters={[
        { key: 'sport', label: 'All sports', value: sport, options: SPORTS_LIST, onChange: setSport, isPrimaryOutline: true },
        { key: 'level', label: 'Level', value: level, options: LEVELS_LIST, onChange: setLevel },
        { key: 'state', label: 'State', value: state, options: LOCATIONS_LIST, onChange: setState },
      ]}
      onResetFilters={resetAll}
      countText="613 upcoming camps & showcase events"
    >
      {filtered.length > 0 ? (
        filtered.map((evt) => (
          <m.div
            key={evt.id}
            {...CARD_LIFT_MOTION}
            className={`group p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${CLUBHOUSE_CARD_BASE}`}
          >
            <div className="flex items-center gap-4 min-w-0">
              <div className="w-12 h-12 rounded-xl border border-[#E5E0D8] ring-2 ring-white bg-white shadow-sm flex items-center justify-center shrink-0">
                <TeamCrest crest={evt.crest} size={42} />
              </div>
              <div className="min-w-0">
                <Link
                  to="/join"
                  className="text-lg font-bold text-[#111827] group-hover:text-[#0284C7] hover:underline transition-colors block"
                >
                  {evt.title}
                </Link>
                <p className="text-sm text-[#4B5563] mt-0.5">
                  {evt.host} &bull; {evt.dateRange}
                </p>
                <div className="flex flex-wrap items-center gap-2 mt-2">
                  <span className="bg-[#0284C7]/10 text-[#0284C7] px-2.5 py-1 rounded-md text-xs font-medium">
                    {evt.level}
                  </span>
                  <span className="bg-[#F3EFEA] text-[#B45309] px-2.5 py-1 rounded-md text-xs font-medium">
                    {evt.sport}
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs text-[#4B5563]">
                    <MapPin className="w-3.5 h-3.5 text-[#0284C7]" /> {evt.location} &bull; {evt.price}
                  </span>
                </div>
              </div>
            </div>
            <Link
              to="/join"
              className="inline-block self-start sm:self-center shrink-0 px-4 py-2 rounded-lg border border-[#0284C7] text-[#0284C7] text-sm font-semibold hover:bg-[#0284C7] hover:text-white hover:scale-[1.02] active:scale-[0.97] transition-all duration-150"
            >
              Register
            </Link>
          </m.div>
        ))
      ) : (
        <ClubhouseEmptyState message="No camps or events match those filters." onReset={resetAll} />
      )}
    </DirectoryShell>
  );
};
