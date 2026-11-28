import React, { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronDown, Search, X } from 'lucide-react';
import * as m from 'framer-motion/m';
import { COACH_GRADES, COUNTRIES_LIST, LEVELS_LIST, PLAYER_CAREER_LEVELS, SPORTS_LIST } from '../data/options';
import { CountUp } from './motion/CountUp';
import { durations, ease } from '../lib/motion';

type SearchTab = 'athletes' | 'teams' | 'coaches';

const TAB_CONFIG: Record<
  SearchTab,
  {
    label: string;
    countValue: number;
    countDecimals: number;
    countSuffix: string;
    headlineLines: [string, string];
    mobileLabel: string;
    targetPath: string;
  }
> = {
  athletes: {
    label: 'Players',
    countValue: 1.5,
    countDecimals: 1,
    countSuffix: 'M',
    headlineLines: ['Connect with', 'Players'],
    mobileLabel: 'Find players',
    targetPath: '/app/athletes',
  },
  teams: {
    label: 'Academies',
    countValue: 166.3,
    countDecimals: 1,
    countSuffix: 'K',
    headlineLines: ['Explore great', 'academies'],
    mobileLabel: 'Find academies',
    targetPath: '/app/teams',
  },
  coaches: {
    label: 'Coaches',
    countValue: 176.7,
    countDecimals: 1,
    countSuffix: 'K',
    headlineLines: ['Find trusted', 'coaches'],
    mobileLabel: 'Find coaches',
    targetPath: '/app/coaches',
  },
};

interface ComboboxSegmentProps {
  label: string;
  placeholder: string;
  value: string;
  options: string[];
  onChange: (value: string) => void;
}

const ComboboxSegment: React.FC<ComboboxSegmentProps> = ({
  label,
  placeholder,
  value,
  options,
  onChange,
}) => {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState(value);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setQuery(value);
  }, [value]);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
        setQuery(value);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, [value]);

  const filtered = options.filter((opt) =>
    opt.toLowerCase().includes(query.trim().toLowerCase())
  );

  return (
    <div ref={containerRef} className="relative flex-1 min-w-0">
      <div
        onClick={() => setOpen(true)}
        className="flex items-center justify-between gap-2 pl-7 pr-5 py-3.5 cursor-pointer"
      >
        <div className="min-w-0 flex-1">
          <div className="text-[15px] lg:text-[16px] font-semibold lg:font-medium text-black leading-5">
            {label}
          </div>
          <input
            type="text"
            role="combobox"
            aria-expanded={open}
            aria-label={label}
            value={open ? query : value}
            placeholder={placeholder}
            onFocus={() => {
              setOpen(true);
              setQuery('');
            }}
            onChange={(e) => {
              setQuery(e.target.value);
              setOpen(true);
              if (!e.target.value) onChange('');
            }}
            className="w-full bg-transparent text-[15px] lg:text-[16px] text-[#374151] placeholder:text-[#6B7280] focus:outline-none truncate mt-0.5 leading-snug"
          />
        </div>
        <ChevronDown className="w-4 h-4 text-[#6B7280] shrink-0" />
      </div>

      {open && (
        <div
          role="listbox"
          className="absolute left-0 top-full mt-3 w-[250px] max-h-[260px] overflow-y-auto rounded-2xl bg-white shadow-[0_14px_36px_rgba(0,0,0,0.14)] border border-gray-100 py-2 z-50"
        >
          <button
            type="button"
            onClick={() => {
              onChange('');
              setQuery('');
              setOpen(false);
            }}
            className={`w-full text-left px-4 py-2.5 text-[14px] hover:bg-gray-50 transition-colors ${
              value === '' ? 'font-semibold text-[#0369A1]' : 'text-[#374151]'
            }`}
          >
            {placeholder}
          </button>
          {filtered.length > 0 ? (
            filtered.map((opt) => (
              <button
                key={opt}
                type="button"
                onClick={() => {
                  onChange(opt);
                  setQuery(opt);
                  setOpen(false);
                }}
                className={`w-full text-left px-4 py-2.5 text-[14px] hover:bg-gray-50 transition-colors ${
                  value === opt ? 'font-semibold text-[#0369A1] bg-[#E0F2FE]/40' : 'text-[#111827]'
                }`}
              >
                {opt}
              </button>
            ))
          ) : (
            <div className="px-4 py-2.5 text-[13px] text-gray-400">No matches</div>
          )}
        </div>
      )}
    </div>
  );
};

export const HeroSearch: React.FC<{ onTabChange?: (tab: 'athletes' | 'teams' | 'coaches') => void }> = ({ onTabChange }) => {
  const [activeTab, setActiveTab] = useState<SearchTab>('athletes');

  const handleTabChange = (tab: SearchTab) => {
    setActiveTab(tab);
    onTabChange?.(tab);
  };
  const [sport, setSport] = useState('');
  const [careerLevel, setCareerLevel] = useState('');
  const [coachGrade, setCoachGrade] = useState('');
  const [level, setLevel] = useState('');
  const [location, setLocation] = useState('');
  const [mobileModalOpen, setMobileModalOpen] = useState(false);

  const navigate = useNavigate();
  const current = TAB_CONFIG[activeTab];

  const handleSearch = (e?: React.FormEvent) => {
    e?.preventDefault();
    const params = new URLSearchParams();
    if (sport) params.set('sport', sport);
    if (activeTab === 'athletes' && careerLevel) params.set('level', careerLevel);
    if (activeTab === 'teams' && level) params.set('level', level);
    if (activeTab === 'coaches' && coachGrade) params.set('level', coachGrade);
    if (location) params.set('country', location);
    const qs = params.toString();
    setMobileModalOpen(false);
    navigate(qs ? `${current.targetPath}?${qs}` : current.targetPath);
  };

  return (
    <section className="w-full pt-7 sm:pt-10 border-b border-gray-200 bg-gradient-to-b from-white to-[rgba(232,235,239,0.175)]">
      <div className="w-full px-4 sm:px-6 pb-5 max-w-[800px] mx-auto flex flex-col items-center gap-5 sm:gap-6">
        {/* Dynamic Headline */}
        <h1 className="m-0 min-h-[36px] sm:min-h-[46px] lg:min-h-[56px] text-[34px] sm:text-[44px] lg:text-[56px] font-medium tracking-[-0.025em] leading-[1.04] lg:leading-[1] text-[#1f2937] text-center flex flex-wrap items-center justify-center gap-x-[0.26em]">
          {current.headlineLines.map((line, idx) => (
            <m.span
              key={idx}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: durations.entrance,
                ease: ease.entrance,
                delay: idx * 0.06,
              }}
              className="inline-block"
            >
              {line}
            </m.span>
          ))}
        </h1>

        <div className="w-full py-2 sm:py-4 flex flex-col gap-5 sm:gap-6 items-center">
          {/* Segmented Role Tabs */}
          <div
            role="tablist"
            aria-label="Search category"
            className="w-[94%] sm:w-3/4 rounded-2xl border border-gray-200/90 bg-[rgba(232,235,239,0.25)] p-1 grid grid-cols-3 gap-1 sm:gap-3"
          >
            {(Object.keys(TAB_CONFIG) as SearchTab[]).map((tabKey) => {
              const tab = TAB_CONFIG[tabKey];
              const isActive = activeTab === tabKey;
              return (
                <button
                  key={tabKey}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => handleTabChange(tabKey)}
                  className={`relative p-2 rounded-xl text-[13.5px] sm:text-[15px] lg:text-[16px] font-medium flex items-center justify-center gap-1.5 transition-colors duration-[180ms] ${
                    isActive
                      ? 'bg-white text-[#1f2937] shadow-sm'
                      : 'text-[#374151] hover:text-[#1f2937]'
                  }`}
                >
                  <span className="truncate">{tab.label}</span>
                  <span className="hidden md:inline text-[13px] lg:text-[14px] font-normal text-gray-400">
                    <CountUp
                      value={tab.countValue}
                      decimals={tab.countDecimals}
                      suffix={tab.countSuffix}
                    />
                  </span>
                  {isActive && (
                    <m.span
                      layoutId="hero-role-tab-underline"
                      transition={{ duration: durations.standard, ease: ease.entrance }}
                      className="pointer-events-none absolute left-3 right-3 bottom-0.5 h-[2px] rounded-full bg-[#0284C7]"
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Tablet & Desktop Search Pill */}
          <form
            onSubmit={handleSearch}
            className="w-full hidden md:flex items-center bg-white rounded-full border border-gray-200 shadow-[0_10px_30px_rgba(0,0,0,0.06)] hover:shadow-[0_14px_36px_rgba(0,0,0,0.10)] hover:-translate-y-[2px] transition-[transform,box-shadow] duration-[180ms] ease-[cubic-bezier(0.4,0,0.2,1)] motion-reduce:transition-none motion-reduce:hover:translate-y-0 pr-3"
          >
            <ComboboxSegment
              label="Sport"
              placeholder="Any sport"
              value={sport}
              options={SPORTS_LIST}
              onChange={setSport}
            />

            <div className="self-stretch w-px bg-gray-200 shrink-0" />

            {activeTab === 'athletes' ? (
              <ComboboxSegment
                label="Career Level"
                placeholder="Any Level"
                value={careerLevel}
                options={PLAYER_CAREER_LEVELS.map((opt) => opt.label)}
                onChange={setCareerLevel}
              />
            ) : activeTab === 'coaches' ? (
              <ComboboxSegment
                label="Grade"
                placeholder="Any Grade"
                value={coachGrade}
                options={COACH_GRADES.map((opt) => opt.label)}
                onChange={setCoachGrade}
              />
            ) : (
              <ComboboxSegment
                label="Level"
                placeholder="Any level"
                value={level}
                options={LEVELS_LIST}
                onChange={setLevel}
              />
            )}

            <div className="self-stretch w-px bg-gray-200 shrink-0" />

            <ComboboxSegment
              label="Location"
              placeholder="Any country"
              value={location}
              options={COUNTRIES_LIST}
              onChange={setLocation}
            />

            <button
              type="submit"
              aria-label={`Search ${current.label.toLowerCase()}`}
              className="w-[52px] h-[52px] shrink-0 rounded-full bg-black hover:bg-neutral-800 text-white flex items-center justify-center transition-[transform,background-color] duration-[90ms] ease-[cubic-bezier(0.4,0,0.2,1)] active:scale-[0.97] motion-reduce:active:scale-100 ml-2"
            >
              <Search className="w-5 h-5" />
            </button>
          </form>

          {/* Mobile Compact Pill Trigger */}
          <button
            type="button"
            onClick={() => setMobileModalOpen(true)}
            className="w-full max-w-[460px] md:hidden flex items-center justify-between bg-white rounded-full border border-gray-200 shadow-lg py-2.5 pl-5 pr-2.5 text-left"
          >
          <div className="min-w-0 pr-2">
            <div className="text-[15px] font-semibold text-[#111827]">{current.mobileLabel}</div>
            <div className="text-[13px] text-gray-500 truncate">
              {sport || 'Any sport'} &bull;{' '}
              {activeTab === 'athletes'
                ? careerLevel || 'Any Level'
                : activeTab === 'coaches'
                  ? coachGrade || 'Any Grade'
                  : level || 'Any level'}{' '}
              &bull; {location || 'Any country'}
            </div>
          </div>
          <span className="w-[44px] h-[44px] rounded-full bg-black text-white flex items-center justify-center shrink-0">
            <Search className="w-5 h-5" />
          </span>
          </button>
        </div>
      </div>

      {/* Mobile Search Modal */}
      {mobileModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/40 md:hidden flex items-end sm:items-center justify-center p-0 sm:p-4">
          <form
            onSubmit={handleSearch}
            className="w-full max-w-md bg-white rounded-t-2xl sm:rounded-2xl p-6 space-y-4 shadow-2xl"
          >
            <div className="flex items-center justify-between">
              <h2 className="text-[18px] font-bold text-[#111827]">{current.mobileLabel}</h2>
              <button
                type="button"
                onClick={() => setMobileModalOpen(false)}
                className="p-1.5 rounded hover:bg-gray-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div>
              <label className="block text-[13px] font-semibold text-[#111827] mb-1">Sport</label>
              <select
                value={sport}
                onChange={(e) => setSport(e.target.value)}
                className="w-full border border-gray-300 rounded-lg px-3.5 py-2.5 text-[14px]"
              >
                <option value="">Any sport</option>
                {SPORTS_LIST.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>

            {activeTab === 'athletes' ? (
              <div>
                <label className="block text-[13px] font-semibold text-[#111827] mb-1">
                  Career Level
                </label>
                <select
                  value={careerLevel}
                  onChange={(e) => setCareerLevel(e.target.value)}
                  className="w-full border border-gray-300 rounded-lg px-3.5 py-2.5 text-[14px]"
                >
                  <option value="">Any Level</option>
                  {PLAYER_CAREER_LEVELS.map((opt) => (
                    <option key={opt.value} value={opt.label}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>
            ) : activeTab === 'coaches' ? (
              <div>
                <label className="block text-[13px] font-semibold text-[#111827] mb-1">
                  Grade
                </label>
                <select
                  value={coachGrade}
                  onChange={(e) => setCoachGrade(e.target.value)}
                  className="w-full border border-gray-300 rounded-lg px-3.5 py-2.5 text-[14px]"
                >
                  <option value="">Any Grade</option>
                  {COACH_GRADES.map((opt) => (
                    <option key={opt.value} value={opt.label}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>
            ) : (
              <div>
                <label className="block text-[13px] font-semibold text-[#111827] mb-1">Level</label>
                <select
                  value={level}
                  onChange={(e) => setLevel(e.target.value)}
                  className="w-full border border-gray-300 rounded-lg px-3.5 py-2.5 text-[14px]"
                >
                  <option value="">Any level</option>
                  {LEVELS_LIST.map((l) => (
                    <option key={l} value={l}>
                      {l}
                    </option>
                  ))}
                </select>
              </div>
            )}

            <div>
              <label className="block text-[13px] font-semibold text-[#111827] mb-1">Location</label>
              <select
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="w-full border border-gray-300 rounded-lg px-3.5 py-2.5 text-[14px]"
              >
                <option value="">Any country</option>
                {COUNTRIES_LIST.map((loc) => (
                  <option key={loc} value={loc}>
                    {loc}
                  </option>
                ))}
              </select>
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-full bg-black text-white font-semibold text-[15px] hover:bg-neutral-800 transition-colors"
            >
              Search
            </button>
          </form>
        </div>
      )}
    </section>
  );
};
