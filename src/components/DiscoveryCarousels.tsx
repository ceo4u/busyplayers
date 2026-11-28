import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronLeft, ChevronRight, PlayCircle, CheckCircle2, X, MapPin, GraduationCap } from 'lucide-react';
import * as m from 'framer-motion/m';
import {
  ATHLETES_CAROUSEL,
  AthleteProfile,
  COACHES_CAROUSEL,
  CoachProfile,
  TEAMS_CAROUSEL,
  TeamProfile,
} from '../data/mockData';
import { TeamCrest } from './BrandAssets';
import { AnimatedModal } from './motion/AnimatedModal';
import {
  AcademyCarouselCard,
  CoachCarouselCard,
  PlayerCarouselCard,
} from './cards/ClubhouseCards';

type SelectedEntity =
  | { type: 'athlete'; data: AthleteProfile }
  | { type: 'team'; data: TeamProfile }
  | { type: 'coach'; data: CoachProfile }
  | null;

interface CarouselHeaderProps {
  title: string;
  subtitle: string;
  to: string;
  onPrev: () => void;
  onNext: () => void;
  canPrev: boolean;
  canNext: boolean;
}

const CarouselHeader: React.FC<CarouselHeaderProps> = ({
  title,
  subtitle,
  to,
  onPrev,
  onNext,
  canPrev,
  canNext,
}) => (
  <div className="flex items-start justify-between gap-4 mb-4">
    <div>
      <Link
        to={to}
        className="inline-flex items-center gap-2 text-[22px] lg:text-[24px] font-bold text-[#111827] hover:text-[#0284C7] transition-colors group"
      >
        <span>{title}</span>
        <ArrowRight className="w-5 h-5 transition-transform duration-150 group-hover:translate-x-1" />
      </Link>
      <p className="text-[15px] sm:text-[16px] leading-5 text-[#4B5563] mt-1">{subtitle}</p>
    </div>

    <div className="flex items-center gap-2 shrink-0">
      <button
        type="button"
        onClick={onPrev}
        disabled={!canPrev}
        aria-label={`Scroll ${title} to the left`}
        className="w-8 h-8 sm:w-9 sm:h-9 rounded-full border border-[#E5E0D8] bg-white flex items-center justify-center text-[#111827] hover:border-[#0284C7] hover:text-[#0284C7] hover:scale-[1.02] active:scale-[0.97] disabled:opacity-35 disabled:cursor-default disabled:hover:scale-100 transition-all duration-150 shadow-sm"
      >
        <ChevronLeft className="w-4 h-4" />
      </button>
      <button
        type="button"
        onClick={onNext}
        disabled={!canNext}
        aria-label={`Scroll ${title} to the right`}
        className="w-8 h-8 sm:w-9 sm:h-9 rounded-full border border-[#E5E0D8] bg-white flex items-center justify-center text-[#111827] hover:border-[#0284C7] hover:text-[#0284C7] hover:scale-[1.02] active:scale-[0.97] disabled:opacity-35 disabled:cursor-default disabled:hover:scale-100 transition-all duration-150 shadow-sm"
      >
        <ChevronRight className="w-4 h-4" />
      </button>
    </div>
  </div>
);

interface CarouselTrackProps {
  seeAllTo: string;
  children: React.ReactNode;
  trackRef: React.RefObject<HTMLDivElement>;
  onScroll: () => void;
}

const CarouselTrack: React.FC<CarouselTrackProps> = ({
  seeAllTo,
  children,
  trackRef,
  onScroll,
}) => {
  const dragState = useRef({ active: false, startX: 0, scrollLeft: 0, moved: false });

  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = trackRef.current;
    if (!el) return;
    dragState.current = {
      active: true,
      startX: e.pageX,
      scrollLeft: el.scrollLeft,
      moved: false,
    };
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = trackRef.current;
    if (!el || !dragState.current.active) return;
    const dx = e.pageX - dragState.current.startX;
    if (Math.abs(dx) > 6) {
      dragState.current.moved = true;
    }
    if (dragState.current.moved) {
      el.scrollLeft = dragState.current.scrollLeft - dx;
    }
  };

  const endDrag = () => {
    dragState.current.active = false;
  };

  const handleClickCapture = (e: React.MouseEvent<HTMLDivElement>) => {
    if (dragState.current.moved) {
      e.preventDefault();
      e.stopPropagation();
      dragState.current.moved = false;
    }
  };

  return (
    <div
      ref={trackRef}
      onScroll={onScroll}
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={endDrag}
      onMouseLeave={endDrag}
      onClickCapture={handleClickCapture}
      className="flex gap-3.5 sm:gap-4 overflow-x-auto no-scrollbar pt-1.5 pb-4 touch-pan-x cursor-grab active:cursor-grabbing select-none"
    >
      {children}
      <m.div
        whileHover={{ y: -4 }}
        transition={{ duration: 0.2, ease: 'easeOut' }}
        className="w-[128px] sm:w-[136px] min-h-[268px] shrink-0 self-stretch flex"
      >
        <Link
          to={seeAllTo}
          className="w-full h-full rounded-xl border border-[#E5E0D8] bg-white shadow-[0_2px_10px_rgba(0,0,0,0.03)] hover:border-[#0284C7] hover:shadow-[0_12px_24px_rgba(0,0,0,0.08)] transition-[border-color,box-shadow] duration-200 flex flex-col items-center justify-center gap-2.5 text-[#0284C7] group"
        >
          <span className="w-10 h-10 rounded-full bg-[#0284C7] text-white flex items-center justify-center group-hover:bg-[#0369A1] group-hover:scale-[1.02] group-active:scale-[0.97] transition-all duration-150">
            <ArrowRight className="w-5 h-5 transition-transform duration-150 group-hover:translate-x-0.5" />
          </span>
          <span className="text-sm font-semibold text-[#111827] group-hover:text-[#0284C7] transition-colors">
            See all
          </span>
        </Link>
      </m.div>
    </div>
  );
};

type CarouselKey = 'athletes' | 'teams' | 'coaches';

const TAB_ORDER_MAP: Record<CarouselKey, Record<CarouselKey, number>> = {
  athletes: { athletes: 1, teams: 2, coaches: 3 },
  teams: { athletes: 2, teams: 1, coaches: 3 },
  coaches: { athletes: 2, teams: 3, coaches: 1 },
};

export const DiscoveryCarousels: React.FC<{ activeTab?: CarouselKey }> = ({
  activeTab = 'athletes',
}) => {
  const athletesRef = useRef<HTMLDivElement>(null);
  const teamsRef = useRef<HTMLDivElement>(null);
  const coachesRef = useRef<HTMLDivElement>(null);

  const [scrollState, setScrollState] = useState({
    athletes: { prev: false, next: true },
    teams: { prev: false, next: true },
    coaches: { prev: false, next: true },
  });

  const [selected, setSelected] = useState<SelectedEntity>(null);
  const [tabState, setTabState] = useState<{
    current: CarouselKey;
    prev: CarouselKey;
    keys: Record<CarouselKey, number>;
  }>({
    current: activeTab,
    prev: activeTab,
    keys: { athletes: 0, teams: 0, coaches: 0 },
  });

  const updateScrollFlags = useCallback(
    (key: CarouselKey, ref: React.RefObject<HTMLDivElement>) => {
      const el = ref.current;
      if (!el) return;
      const prev = el.scrollLeft > 2;
      const next = el.scrollLeft + el.clientWidth < el.scrollWidth - 2;
      setScrollState((s) => {
        if (s[key].prev === prev && s[key].next === next) return s;
        return { ...s, [key]: { prev, next } };
      });
    },
    []
  );

  const syncAll = useCallback(() => {
    updateScrollFlags('athletes', athletesRef);
    updateScrollFlags('teams', teamsRef);
    updateScrollFlags('coaches', coachesRef);
  }, [updateScrollFlags]);

  useEffect(() => {
    syncAll();
    window.addEventListener('resize', syncAll);
    return () => window.removeEventListener('resize', syncAll);
  }, [syncAll]);

  useEffect(() => {
    setTabState((state) => {
      if (state.current === activeTab) return state;
      const oldOrders = TAB_ORDER_MAP[state.current];
      const newOrders = TAB_ORDER_MAP[activeTab];
      return {
        current: activeTab,
        prev: state.current,
        keys: {
          athletes: newOrders.athletes !== oldOrders.athletes ? state.keys.athletes + 1 : state.keys.athletes,
          teams: newOrders.teams !== oldOrders.teams ? state.keys.teams + 1 : state.keys.teams,
          coaches: newOrders.coaches !== oldOrders.coaches ? state.keys.coaches + 1 : state.keys.coaches,
        },
      };
    });
  }, [activeTab]);

  useEffect(() => {
    syncAll();
  }, [tabState, syncAll]);

  const scrollTrack = (ref: React.RefObject<HTMLDivElement>, direction: -1 | 1) => {
    const el = ref.current;
    if (!el) return;
    const step = Math.max(246, Math.min(492, el.clientWidth * 0.75));
    const target =
      direction === -1 && el.scrollLeft <= step + 24
        ? 0
        : Math.max(0, Math.min(el.scrollWidth - el.clientWidth, el.scrollLeft + direction * step));
    el.scrollTo({ left: target, behavior: 'smooth' });
  };

  const currentOrders = TAB_ORDER_MAP[tabState.current];
  const prevOrders = TAB_ORDER_MAP[tabState.prev];
  const getSlideClass = (section: CarouselKey) => {
    if (tabState.keys[section] === 0 || currentOrders[section] === prevOrders[section]) {
      return '';
    }
    return currentOrders[section] < prevOrders[section]
      ? 'carousel-slide-up'
      : 'carousel-slide-down';
  };
  const baseballAthletes = ATHLETES_CAROUSEL.slice(0, 8);

  return (
    <section className="bg-[#FAF8F5] pt-10 pb-14 lg:pb-20 px-4 sm:px-6">
      <div className="max-w-[1290px] mx-auto flex flex-col gap-[56px]">
        {/* Players Carousel */}
        <div
          key={`players-${tabState.keys.athletes}`}
          style={{ order: currentOrders.athletes }}
          className={getSlideClass('athletes')}
        >
          <CarouselHeader
            title="Players"
            subtitle="Recruit uncommitted baseball players"
            to="/app/athletes?sport=Baseball"
            onPrev={() => scrollTrack(athletesRef, -1)}
            onNext={() => scrollTrack(athletesRef, 1)}
            canPrev={scrollState.athletes.prev}
            canNext={scrollState.athletes.next}
          />
          <CarouselTrack
            trackRef={athletesRef}
            onScroll={() => updateScrollFlags('athletes', athletesRef)}
            seeAllTo="/app/athletes?sport=Baseball"
          >
            {baseballAthletes.map((athlete) => (
              <PlayerCarouselCard
                key={athlete.id}
                athlete={athlete}
                onSelect={() => setSelected({ type: 'athlete', data: athlete })}
              />
            ))}
          </CarouselTrack>
        </div>

        {/* 2. Academies Carousel */}
        <div
          key={`academies-${tabState.keys.teams}`}
          style={{ order: currentOrders.teams }}
          className={getSlideClass('teams')}
        >
          <CarouselHeader
            title="Academies"
            subtitle="Reach high school women's volleyball academies"
            to="/app/teams?level=High%20School&sport=Volleyball%20(W)"
            onPrev={() => scrollTrack(teamsRef, -1)}
            onNext={() => scrollTrack(teamsRef, 1)}
            canPrev={scrollState.teams.prev}
            canNext={scrollState.teams.next}
          />
          <CarouselTrack
            trackRef={teamsRef}
            onScroll={() => updateScrollFlags('teams', teamsRef)}
            seeAllTo="/app/teams?level=High%20School&sport=Volleyball%20(W)"
          >
            {TEAMS_CAROUSEL.map((team) => (
              <AcademyCarouselCard
                key={team.id}
                team={team}
                onSelect={() => setSelected({ type: 'team', data: team })}
              />
            ))}
          </CarouselTrack>
        </div>

        {/* 3. Coaches Carousel */}
        <div
          key={`coaches-${tabState.keys.coaches}`}
          style={{ order: currentOrders.coaches }}
          className={getSlideClass('coaches')}
        >
          <CarouselHeader
            title="Coaches"
            subtitle="Connect with softball coaches in your area"
            to="/app/coaches?sport=Softball"
            onPrev={() => scrollTrack(coachesRef, -1)}
            onNext={() => scrollTrack(coachesRef, 1)}
            canPrev={scrollState.coaches.prev}
            canNext={scrollState.coaches.next}
          />
          <CarouselTrack
            trackRef={coachesRef}
            onScroll={() => updateScrollFlags('coaches', coachesRef)}
            seeAllTo="/app/coaches?sport=Softball"
          >
            {COACHES_CAROUSEL.map((coach) => (
              <CoachCarouselCard
                key={coach.id}
                coach={coach}
                onSelect={() => setSelected({ type: 'coach', data: coach })}
              />
            ))}
          </CarouselTrack>
        </div>
      </div>

      {/* Quick Profile Modal */}
      <AnimatedModal
        open={Boolean(selected)}
        onClose={() => setSelected(null)}
        ariaLabel={selected ? selected.data.name : 'Profile details'}
        panelClassName="bg-white rounded-2xl border border-[#E5E0D8] max-w-md w-full max-h-[90vh] overflow-y-auto shadow-2xl"
      >
        {selected && (
          <>
            <div className="bg-[#FAF8F5] px-6 py-5 flex items-center justify-between border-b border-[#E5E0D8]">
              <div className="flex items-center gap-4">
                {selected.type === 'team' ? (
                  <div className="w-16 h-16 rounded-xl bg-white p-1 border border-[#E5E0D8] ring-2 ring-white flex items-center justify-center shadow-sm">
                    <TeamCrest crest={selected.data.crest} size={52} />
                  </div>
                ) : (
                  <img
                    src={selected.data.avatar}
                    alt={selected.data.name}
                    className="w-16 h-16 rounded-full object-cover ring-2 ring-white border border-[#E5E0D8] shadow-sm"
                  />
                )}
                <div>
                  <h3 className="text-lg font-bold text-[#111827]">{selected.data.name}</h3>
                  <p className="text-sm text-[#4B5563] flex items-center gap-1 mt-0.5">
                    <MapPin className="w-3.5 h-3.5 text-[#0284C7]" />
                    {selected.data.city}, {selected.data.state}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close modal"
                className="p-1.5 rounded-full hover:bg-[#F3EFEA] text-[#4B5563] hover:text-[#111827] transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-4">
              {selected.type === 'athlete' && (
                <>
                  <div className="flex flex-wrap gap-2">
                    <span className="bg-[#F3EFEA] text-[#B45309] px-2.5 py-1 rounded-md text-xs font-medium">
                      {selected.data.sport}
                    </span>
                    <span className="bg-[#0284C7]/10 text-[#0284C7] px-2.5 py-1 rounded-md text-xs font-medium">
                      {selected.data.level}
                    </span>
                    <span className="px-2.5 py-1 rounded-md bg-[#FAF8F5] border border-[#E5E0D8] text-xs font-medium text-[#4B5563]">
                      {selected.data.positions}
                    </span>
                    <span className="px-2.5 py-1 rounded-md bg-[#FAF8F5] border border-[#E5E0D8] text-xs font-medium text-[#4B5563]">
                      {selected.data.heightWeight}
                    </span>
                    <span className="px-2.5 py-1 rounded-md bg-[#0284C7]/10 text-xs font-semibold text-[#0284C7]">
                      GPA {selected.data.gpa}
                    </span>
                  </div>
                  <p className="text-sm text-[#4B5563] leading-relaxed">{selected.data.bio}</p>
                  <div className="flex items-center gap-4 text-[13px] text-[#0284C7] font-medium pt-1">
                    {selected.data.hasVideo && (
                      <span className="inline-flex items-center gap-1.5">
                        <PlayCircle className="w-4 h-4" /> Highlight Video
                      </span>
                    )}
                    {selected.data.hasVerifiedStats && (
                      <span className="inline-flex items-center gap-1.5 text-[#15803D]">
                        <CheckCircle2 className="w-4 h-4" /> Verified Coach Eval
                      </span>
                    )}
                  </div>
                </>
              )}

              {selected.type === 'team' && (
                <>
                  <div className="flex flex-wrap gap-2">
                    <span className="bg-[#F3EFEA] text-[#B45309] border border-[#B45309]/25 px-2.5 py-1 rounded-md text-xs font-semibold">
                      {selected.data.level}
                    </span>
                    <span className="bg-[#0284C7]/10 text-[#0284C7] px-2.5 py-1 rounded-md text-xs font-medium">
                      {selected.data.sport}
                    </span>
                    <span className="px-2.5 py-1 rounded-md bg-[#FAF8F5] border border-[#E5E0D8] text-xs font-medium text-[#4B5563]">
                      {selected.data.conference}
                    </span>
                  </div>
                  <p className="text-sm text-[#4B5563] leading-relaxed">
                    Active program on Busy Players with {selected.data.coachCount} verified coaches and{' '}
                    {selected.data.rosterSize} roster athletes connected to college recruiters.
                  </p>
                </>
              )}

              {selected.type === 'coach' && (
                <>
                  <div className="flex flex-wrap gap-2">
                    <span className="px-2.5 py-1 rounded-md bg-[#FAF8F5] border border-[#E5E0D8] text-xs font-medium text-[#111827]">
                      {selected.data.role}
                    </span>
                    <span className="bg-[#F3EFEA] text-[#B45309] px-2.5 py-1 rounded-md text-xs font-medium">
                      {selected.data.sport}
                    </span>
                    <span className="bg-[#0284C7]/10 text-[#0284C7] px-2.5 py-1 rounded-md text-xs font-medium">
                      {selected.data.level}
                    </span>
                  </div>
                  <p className="text-sm text-[#4B5563] leading-relaxed flex items-start gap-2">
                    <GraduationCap className="w-4 h-4 text-[#0284C7] shrink-0 mt-0.5" />
                    <span>
                      {selected.data.role} at {selected.data.team} ({selected.data.yearsAtProgram}{' '}
                      years on staff). Actively evaluating prospects and sharing athlete evaluations
                      on Busy Players.
                    </span>
                  </p>
                </>
              )}

              <div className="pt-2 flex gap-3">
                <Link
                  to="/join"
                  className="flex-1 py-2.5 rounded-lg bg-[#0284C7] hover:bg-[#0369A1] text-white text-center text-[14px] font-semibold hover:scale-[1.02] active:scale-[0.97] transition-all duration-150"
                >
                  Connect on Busy Players
                </Link>
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  className="px-4 py-2.5 rounded-lg border border-[#E5E0D8] text-[14px] font-medium text-[#111827] hover:bg-[#FAF8F5] hover:border-[#0284C7] active:scale-[0.97] transition-all duration-150"
                >
                  Close
                </button>
              </div>
            </div>
          </>
        )}
      </AnimatedModal>
    </section>
  );
};
