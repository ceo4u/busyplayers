import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, MapPin, User } from 'lucide-react';
import { DirectoryShell } from '../components/DirectoryShell';
import { TeamCrest } from '../components/BrandAssets';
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
      {filtered.map((item) => (
        <div
          key={item.id}
          className="px-5 py-5 grid grid-cols-1 md:grid-cols-2 gap-5 items-center hover:bg-gray-50/70 transition-colors"
        >
          {/* Left: Athlete */}
          <div className="flex items-center gap-4 min-w-0">
            {item.athleteAvatar ? (
              <img
                src={item.athleteAvatar}
                alt={item.athleteName}
                className="w-14 h-14 rounded-full object-cover border border-gray-200 shrink-0"
              />
            ) : (
              <div className="w-14 h-14 rounded-full bg-gray-200 flex items-center justify-center text-gray-500 shrink-0">
                <User className="w-7 h-7 fill-current" />
              </div>
            )}
            <div className="min-w-0">
              <div className="text-[15px]">
                <Link to="/join" className="font-semibold text-[#0369A1] hover:underline">
                  {item.athleteName}
                </Link>
                <span className="text-[#0369A1] text-[13px] ml-1.5">&bull; {item.postedAgo}</span>
              </div>
              <div className="text-[13.5px] text-[#374151] mt-0.5">
                HS {item.gradYear} &bull; {item.athleteLocation}
              </div>
              <div className="text-[13px] text-[#4B5563] mt-0.5">{item.sport}</div>
            </div>
          </div>

          {/* Right: College Program */}
          <div className="flex items-center justify-between gap-4 min-w-0">
            <div className="flex items-center gap-4 min-w-0">
              <div className="w-12 h-12 rounded-lg border border-gray-100 bg-white flex items-center justify-center shrink-0">
                <TeamCrest crest={item.crest} size={44} />
              </div>
              <div className="min-w-0">
                <div className="text-[11px] font-semibold uppercase tracking-wider text-gray-500">
                  {item.gradYear} COMMIT
                </div>
                <div className="text-[16px] font-bold text-[#111827] truncate">
                  {item.schoolName}
                </div>
                <div className="text-[13px] text-[#6B7280] mt-0.5">
                  {item.level} &bull; {item.schoolLocation}
                </div>
              </div>
            </div>
            <ChevronRight className="w-5 h-5 text-gray-400 shrink-0" />
          </div>
        </div>
      ))}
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
      {filtered.map((item) => (
        <div key={item.id} className="px-6 py-6 hover:bg-gray-50/70 transition-colors">
          <div className="mb-3">
            <TeamCrest crest={item.crest} size={50} />
          </div>
          <Link
            to="/join"
            className="text-[17px] font-bold text-[#0369A1] hover:underline inline-block"
          >
            {item.title}
          </Link>
          <div className="text-[14px] font-semibold text-[#111827] mt-0.5">{item.schoolSport}</div>
          <div className="text-[13px] text-[#6B7280]">
            {item.level} in {item.location}
          </div>

          <div className="flex items-center gap-3 mt-4">
            <img
              src={item.coachAvatar}
              alt={item.coachName}
              className="w-8 h-8 rounded-full object-cover border border-gray-200"
            />
            <p className="text-[14px] text-[#374151] italic">{item.quote}</p>
          </div>
          <div className="text-[12.5px] text-gray-500 mt-3">{item.postedAgo}</div>
        </div>
      ))}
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
      {filtered.map((item) => (
        <div key={item.id} className="px-4 sm:px-6 py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-gray-50/70">
          <div className="flex items-center gap-4 min-w-0">
            <img
              src={item.avatar}
              alt={item.athleteName}
              className="w-14 h-14 rounded-full object-cover border border-gray-200 shrink-0"
            />
            <div className="min-w-0">
              <Link to="/join" className="text-[16px] font-semibold text-[#0369A1] hover:underline">
                {item.athleteName}
              </Link>
              <span className="text-[13px] text-gray-500 ml-2">&bull; {item.postedAgo}</span>
              <div className="text-[13.5px] text-[#374151] mt-0.5">
                {item.previousSchool} ({item.previousLevel}) &bull; {item.eligibility}
              </div>
              <div className="flex flex-wrap gap-1.5 mt-1.5">
                <span className="px-2 py-0.5 rounded bg-[#F3F4F6] text-[#4B5563] text-[12px]">
                  {item.positions}
                </span>
                <span className="px-2 py-0.5 rounded bg-[#F3F4F6] text-[#4B5563] text-[12px]">
                  {item.heightWeight}
                </span>
                <span className="px-2 py-0.5 rounded bg-[#F3F4F6] text-[#4B5563] text-[12px]">
                  {item.sport}
                </span>
              </div>
            </div>
          </div>
          <Link
            to="/join"
            className="inline-block self-start sm:self-center shrink-0 px-4 py-2 rounded-md border border-[#0369A1] text-[#0369A1] text-[13px] font-semibold hover:bg-[#E0F2FE]/40"
          >
            View Portal Profile
          </Link>
        </div>
      ))}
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
      {filtered.map((job) => (
        <div key={job.id} className="px-4 sm:px-6 py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-gray-50/70">
          <div className="flex items-center gap-4 min-w-0">
            <TeamCrest crest={job.crest} size={48} className="shrink-0" />
            <div className="min-w-0">
              <Link to="/join" className="text-[16px] font-semibold text-[#0369A1] hover:underline">
                {job.title}
              </Link>
              <div className="text-[14px] font-medium text-[#111827] mt-0.5">
                {job.organization} &bull; {job.level}
              </div>
              <div className="text-[13px] text-gray-500 mt-0.5">
                {job.location} &bull; {job.sport} &bull; {job.employmentType} &bull; {job.postedAgo}
              </div>
            </div>
          </div>
          <Link
            to="/join"
            className="inline-block self-start sm:self-center shrink-0 px-4 py-2 rounded-md bg-[#0369A1] text-white text-[13px] font-semibold hover:bg-[#025a8a]"
          >
            Apply
          </Link>
        </div>
      ))}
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
      {filtered.map((evt) => (
        <div key={evt.id} className="px-4 sm:px-6 py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-gray-50/70">
          <div className="flex items-center gap-4 min-w-0">
            <TeamCrest crest={evt.crest} size={48} className="shrink-0" />
            <div className="min-w-0">
              <Link to="/join" className="text-[16px] font-semibold text-[#0369A1] hover:underline">
                {evt.title}
              </Link>
              <div className="text-[14px] font-medium text-[#111827] mt-0.5">
                {evt.host} ({evt.level}) &bull; {evt.dateRange}
              </div>
              <div className="text-[13px] text-gray-500 mt-0.5 flex flex-wrap items-center gap-x-2 gap-y-1">
                <span className="inline-flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5" /> {evt.location}
                </span>
                <span>&bull; {evt.sport}</span>
                <span>&bull; Registration: {evt.price}</span>
              </div>
            </div>
          </div>
          <Link
            to="/join"
            className="inline-block self-start sm:self-center shrink-0 px-4 py-2 rounded-md border border-[#0369A1] text-[#0369A1] text-[13px] font-semibold hover:bg-[#E0F2FE]/40"
          >
            Register
          </Link>
        </div>
      ))}
    </DirectoryShell>
  );
};
