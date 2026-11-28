import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronLeft, ChevronRight, PlayCircle, CheckCircle2, X, MapPin, GraduationCap } from 'lucide-react';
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
        className="inline-flex items-center gap-2 text-[22px] lg:text-[24px] font-medium text-black hover:text-[#0369A1] transition-colors group"
      >
        <span>{title}</span>
        <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-0.5" />
      </Link>
      <p className="text-[15px] sm:text-[16px] leading-5 text-[#6B7280] mt-1">{subtitle}</p>
    </div>

    <div className="flex items-center gap-2 shrink-0">
      <button
        type="button"
        onClick={onPrev}
        disabled={!canPrev}
        aria-label={`Scroll ${title} to the left`}
        className="w-8 h-8 sm:w-9 sm:h-9 rounded-full border border-gray-200 bg-white flex items-center justify-center text-[#111827] hover:border-gray-400 disabled:opacity-35 disabled:cursor-default transition-colors"
      >
        <ChevronLeft className="w-4 h-4" />
      </button>
      <button
        type="button"
        onClick={onNext}
        disabled={!canNext}
        aria-label={`Scroll ${title} to the right`}
        className="w-8 h-8 sm:w-9 sm:h-9 rounded-full border border-gray-200 bg-white flex items-center justify-center text-[#111827] hover:border-gray-400 disabled:opacity-35 disabled:cursor-default transition-colors"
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
      className="flex gap-3.5 sm:gap-4 overflow-x-auto no-scrollbar pb-1 touch-pan-x cursor-grab active:cursor-grabbing select-none"
    >
      {children}
      <Link
        to={seeAllTo}
        className="w-[125px] sm:w-[130px] shrink-0 rounded-xl border border-gray-200 bg-white hover:shadow-md transition-shadow flex flex-col items-center justify-center gap-2.5 text-[#0369A1] group"
      >
        <span className="w-10 h-10 rounded-full bg-[#0369A1] text-white flex items-center justify-center group-hover:bg-[#025a8a] transition-colors">
          <ArrowRight className="w-5 h-5" />
        </span>
        <span className="text-[14px] font-semibold">See all</span>
      </Link>
    </div>
  );
};

export const DiscoveryCarousels: React.FC<{ activeTab?: 'athletes' | 'teams' | 'coaches' }> = ({ activeTab = 'athletes' }) => {
  const athletesRef = useRef<HTMLDivElement>(null);
  const teamsRef = useRef<HTMLDivElement>(null);
  const coachesRef = useRef<HTMLDivElement>(null);

  const [scrollState, setScrollState] = useState({
    athletes: { prev: false, next: true },
    teams: { prev: false, next: true },
    coaches: { prev: false, next: true },
  });

  const [selected, setSelected] = useState<SelectedEntity>(null);
  const [animKey, setAnimKey] = useState(0);
  const prevTabRef = useRef(activeTab);

  const updateScrollFlags = useCallback(
    (key: 'athletes' | 'teams' | 'coaches', ref: React.RefObject<HTMLDivElement>) => {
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

  useEffect(() => {
    const syncAll = () => {
      updateScrollFlags('athletes', athletesRef);
      updateScrollFlags('teams', teamsRef);
      updateScrollFlags('coaches', coachesRef);
    };
    syncAll();
    window.addEventListener('resize', syncAll);
    return () => window.removeEventListener('resize', syncAll);
  }, [updateScrollFlags]);

  useEffect(() => {
    if (prevTabRef.current !== activeTab) {
      prevTabRef.current = activeTab;
      setAnimKey((k) => k + 1);
    }
  }, [activeTab]);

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

  const academiesFirst = activeTab === 'teams';
  const baseballAthletes = ATHLETES_CAROUSEL.slice(0, 8);

  return (
    <section className="bg-white pt-10 pb-16 lg:pb-24 px-4 sm:px-6">
      <div className="max-w-[1290px] mx-auto flex flex-col gap-[60px]">
        {/* Players Carousel — slides down when Academies tab is active */}
        <div
          key={`players-${animKey}`}
          style={{ order: academiesFirst ? 2 : 1 }}
          className={academiesFirst ? 'carousel-slide-down' : 'carousel-slide-up'}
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
              <button
                key={athlete.id}
                type="button"
                onClick={() => setSelected({ type: 'athlete', data: athlete })}
                className="w-[228px] sm:w-[232px] h-[222px] shrink-0 rounded-xl border border-gray-200/90 bg-white overflow-hidden shadow-[0_1px_2px_rgba(0,0,0,0.03)] hover:shadow-md transition-shadow text-left flex flex-col"
              >
                <div className="relative h-[94px] w-full bg-white">
                  <div className="absolute inset-0 bg-[#F6F6F6] card-header-slant" />
                  <img
                    src={athlete.avatar}
                    alt={athlete.name}
                    draggable={false}
                    className="absolute top-[14px] left-[22px] w-[100px] h-[100px] rounded-full object-cover border-2 border-white bg-gray-100"
                  />
                </div>
                <div className="px-4 pt-7 pb-4 flex-1 flex flex-col justify-end">
                  <h4 className="text-[18px] font-semibold text-black truncate leading-[1.4]">
                    {athlete.name}
                  </h4>
                  <p className="text-[14px] text-[#6B7280] truncate mt-0.5">
                    {athlete.level} &bull; {athlete.city}, {athlete.state}
                  </p>
                  <p className="text-[12px] text-[#6B7280] truncate mt-1">
                    {athlete.positions} &bull; {athlete.heightWeight}
                  </p>
                </div>
              </button>
            ))}
          </CarouselTrack>
        </div>

        {/* 2. Academies Carousel */}
        <div
          key={`academies-${animKey}`}
          style={{ order: academiesFirst ? 1 : 2 }}
          className={academiesFirst ? 'carousel-slide-up' : 'carousel-slide-down'}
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
              <button
                key={team.id}
                type="button"
                onClick={() => setSelected({ type: 'team', data: team })}
                className="w-[228px] sm:w-[232px] h-[222px] shrink-0 rounded-xl border border-gray-200/90 bg-white overflow-hidden shadow-[0_1px_2px_rgba(0,0,0,0.03)] hover:shadow-md transition-shadow text-left flex flex-col"
              >
                <div className="relative h-[94px] w-full bg-white">
                  <div className="absolute inset-0 bg-[#F6F6F6] card-header-slant" />
                  <div className="absolute top-[14px] left-[22px] w-[100px] h-[100px] rounded-xl bg-white border border-gray-100 shadow-sm flex items-center justify-center p-1">
                    <TeamCrest crest={team.crest} size={84} />
                  </div>
                </div>
                <div className="px-4 pt-7 pb-4 flex-1 flex flex-col justify-end">
                  <h4 className="text-[18px] font-semibold text-black truncate leading-[1.4]">
                    {team.name}
                  </h4>
                  <p className="text-[14px] text-[#6B7280] truncate mt-0.5">
                    {team.level} &bull; {team.city}, {team.country === 'United States' ? team.state : team.country}
                  </p>
                  <p className="text-[12px] text-[#6B7280] truncate mt-1">
                    {team.sport === 'Volleyball (W)' ? "Women's Volleyball" : team.sport}
                  </p>
                </div>
              </button>
            ))}
          </CarouselTrack>
        </div>

        {/* 3. Coaches Carousel */}
        <div>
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
              <button
                key={coach.id}
                type="button"
                onClick={() => setSelected({ type: 'coach', data: coach })}
                className="w-[228px] sm:w-[232px] h-[222px] shrink-0 rounded-xl border border-gray-200/90 bg-white overflow-hidden shadow-[0_1px_2px_rgba(0,0,0,0.03)] hover:shadow-md transition-shadow text-left flex flex-col"
              >
                <div className="relative h-[94px] w-full bg-white">
                  <div className="absolute inset-0 bg-[#F6F6F6] card-header-slant" />
                  <img
                    src={coach.avatar}
                    alt={coach.name}
                    draggable={false}
                    className="absolute top-[14px] left-[22px] w-[100px] h-[100px] rounded-full object-cover border-2 border-white bg-gray-100"
                  />
                </div>
                <div className="px-4 pt-7 pb-4 flex-1 flex flex-col justify-end">
                  <h4 className="text-[18px] font-semibold text-black truncate leading-[1.4]">
                    {coach.name}
                  </h4>
                  <p className="text-[14px] text-[#6B7280] truncate mt-0.5">
                    {coach.role} at {coach.team}
                  </p>
                  <p className="text-[12px] text-[#6B7280] truncate mt-1">{coach.sport}</p>
                </div>
              </button>
            ))}
          </CarouselTrack>
        </div>
      </div>

      {/* Quick Profile Modal */}
      <AnimatedModal
        open={Boolean(selected)}
        onClose={() => setSelected(null)}
        ariaLabel={selected ? selected.data.name : 'Profile details'}
        panelClassName="bg-white rounded-2xl max-w-md w-full max-h-[90vh] overflow-y-auto shadow-2xl"
      >
        {selected && (
          <>
            <div className="bg-[#F6F6F6] px-6 py-5 flex items-center justify-between border-b border-gray-200">
              <div className="flex items-center gap-4">
                {selected.type === 'team' ? (
                  <div className="w-16 h-16 rounded-xl bg-white p-1 border border-gray-200 flex items-center justify-center">
                    <TeamCrest crest={selected.data.crest} size={52} />
                  </div>
                ) : (
                  <img
                    src={selected.data.avatar}
                    alt={selected.data.name}
                    className="w-16 h-16 rounded-full object-cover border-2 border-white shadow-sm"
                  />
                )}
                <div>
                  <h3 className="text-[20px] font-bold text-[#111827]">{selected.data.name}</h3>
                  <p className="text-[13px] text-[#6B7280] flex items-center gap-1 mt-0.5">
                    <MapPin className="w-3.5 h-3.5" />
                    {selected.data.city}, {selected.data.state}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close modal"
                className="p-1.5 rounded-full hover:bg-gray-200 text-gray-600"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-4">
              {selected.type === 'athlete' && (
                <>
                  <div className="flex flex-wrap gap-2">
                    <span className="px-2.5 py-1 rounded bg-gray-100 text-[12px] font-medium text-[#111827]">
                      {selected.data.sport}
                    </span>
                    <span className="px-2.5 py-1 rounded bg-gray-100 text-[12px] font-medium text-[#111827]">
                      {selected.data.level}
                    </span>
                    <span className="px-2.5 py-1 rounded bg-gray-100 text-[12px] font-medium text-[#111827]">
                      {selected.data.positions}
                    </span>
                    <span className="px-2.5 py-1 rounded bg-gray-100 text-[12px] font-medium text-[#111827]">
                      {selected.data.heightWeight}
                    </span>
                    <span className="px-2.5 py-1 rounded bg-[#E0F2FE] text-[12px] font-semibold text-[#0369A1]">
                      GPA {selected.data.gpa}
                    </span>
                  </div>
                  <p className="text-[14px] text-[#374151] leading-relaxed">{selected.data.bio}</p>
                  <div className="flex items-center gap-4 text-[13px] text-[#0369A1] font-medium pt-1">
                    {selected.data.hasVideo && (
                      <span className="inline-flex items-center gap-1.5">
                        <PlayCircle className="w-4 h-4" /> Highlight Video
                      </span>
                    )}
                    {selected.data.hasVerifiedStats && (
                      <span className="inline-flex items-center gap-1.5">
                        <CheckCircle2 className="w-4 h-4" /> Verified Coach Eval
                      </span>
                    )}
                  </div>
                </>
              )}

              {selected.type === 'team' && (
                <>
                  <div className="flex flex-wrap gap-2">
                    <span className="px-2.5 py-1 rounded bg-gray-100 text-[12px] font-medium text-[#111827]">
                      {selected.data.level}
                    </span>
                    <span className="px-2.5 py-1 rounded bg-gray-100 text-[12px] font-medium text-[#111827]">
                      {selected.data.sport}
                    </span>
                    <span className="px-2.5 py-1 rounded bg-gray-100 text-[12px] font-medium text-[#111827]">
                      {selected.data.conference}
                    </span>
                  </div>
                  <p className="text-[14px] text-[#374151] leading-relaxed">
                    Active program on Busy Players with {selected.data.coachCount} verified coaches and{' '}
                    {selected.data.rosterSize} roster athletes connected to college recruiters.
                  </p>
                </>
              )}

              {selected.type === 'coach' && (
                <>
                  <div className="flex flex-wrap gap-2">
                    <span className="px-2.5 py-1 rounded bg-gray-100 text-[12px] font-medium text-[#111827]">
                      {selected.data.role}
                    </span>
                    <span className="px-2.5 py-1 rounded bg-gray-100 text-[12px] font-medium text-[#111827]">
                      {selected.data.sport}
                    </span>
                    <span className="px-2.5 py-1 rounded bg-gray-100 text-[12px] font-medium text-[#111827]">
                      {selected.data.level}
                    </span>
                  </div>
                  <p className="text-[14px] text-[#374151] leading-relaxed flex items-start gap-2">
                    <GraduationCap className="w-4 h-4 text-[#0369A1] shrink-0 mt-0.5" />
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
                  className="flex-1 py-2.5 rounded-lg bg-[#0369A1] hover:bg-[#025a8a] text-white text-center text-[14px] font-semibold transition-colors"
                >
                  Connect on Busy Players
                </Link>
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  className="px-4 py-2.5 rounded-lg border border-gray-300 text-[14px] font-medium text-[#111827] hover:bg-gray-50 active:scale-[0.97] transition-[transform,colors] duration-[90ms]"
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
