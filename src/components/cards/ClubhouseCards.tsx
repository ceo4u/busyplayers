import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Timer, Video } from 'lucide-react';
import * as m from 'framer-motion/m';
import type { AthleteProfile, CoachProfile, TeamProfile } from '../../data/mockData';
import { TeamCrest } from '../BrandAssets';

export interface LiveProfileCardItem {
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

export const CLUBHOUSE_CARD_BASE =
  'bg-white rounded-xl border border-[#E5E0D8] shadow-[0_2px_10px_rgba(0,0,0,0.03)] hover:border-[#0284C7] hover:shadow-[0_12px_24px_rgba(0,0,0,0.08)] transition-[border-color,box-shadow] duration-200';

export const CARD_LIFT_MOTION = {
  whileHover: { y: -4 },
  transition: { duration: 0.2, ease: 'easeOut' as const },
};

/* ─── Carousel Cards (Landing Page) ───────────────────────────── */

export const PlayerCarouselCard: React.FC<{
  athlete: AthleteProfile;
  onSelect: () => void;
}> = ({ athlete, onSelect }) => (
  <m.div
    {...CARD_LIFT_MOTION}
    className={`w-[248px] sm:w-[258px] min-h-[268px] shrink-0 overflow-hidden flex flex-col group ${CLUBHOUSE_CARD_BASE}`}
  >
    <button
      type="button"
      onClick={onSelect}
      className="w-full h-full flex-1 flex flex-col text-left"
    >
      <div className="relative h-[88px] w-full bg-white shrink-0">
        <div className="absolute inset-0 bg-[#F3EFEA] card-header-slant" />
        <img
          src={athlete.avatar}
          alt={athlete.name}
          draggable={false}
          className="absolute top-[12px] left-[20px] w-[88px] h-[88px] rounded-full object-cover ring-2 ring-white shadow-sm bg-[#F3EFEA]"
        />
      </div>

      <div className="p-4 pt-6 flex-1 flex flex-col justify-between min-w-0 w-full">
        <div className="min-w-0">
          <h4 className="text-lg font-bold text-[#111827] truncate leading-snug group-hover:text-[#0284C7] transition-colors">
            {athlete.name}
          </h4>
          <p className="text-sm text-[#4B5563] truncate mt-0.5">
            {athlete.level} &bull; {athlete.city}, {athlete.state}
          </p>
          <p className="text-xs text-[#4B5563] truncate mt-1">
            {athlete.positions} &bull; {athlete.heightWeight}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-1.5 mt-2">
          <span className="bg-[#0284C7]/10 text-[#0284C7] px-2.5 py-1 rounded-md text-xs font-medium">
            {athlete.level}
          </span>
          <span className="bg-[#F3EFEA] text-[#B45309] px-2.5 py-1 rounded-md text-xs font-medium inline-block">
            {athlete.sport}
          </span>
        </div>
      </div>
    </button>
  </m.div>
);

export const AcademyCarouselCard: React.FC<{
  team: TeamProfile;
  onSelect: () => void;
}> = ({ team, onSelect }) => {
  const sportLabel = team.sport === 'Volleyball (W)' ? "Women's Volleyball" : team.sport;
  const locationText = team.country === 'United States' ? team.state : team.country;

  return (
    <m.div
      {...CARD_LIFT_MOTION}
      className={`w-[248px] sm:w-[258px] min-h-[268px] shrink-0 overflow-hidden flex flex-col group ${CLUBHOUSE_CARD_BASE}`}
    >
      <button
        type="button"
        onClick={onSelect}
        className="w-full h-full flex-1 flex flex-col text-left"
      >
        <div className="relative h-[88px] w-full bg-white shrink-0">
          <div className="absolute inset-0 bg-[#F3EFEA] card-header-slant" />
          <div className="absolute top-[12px] left-[20px] w-[88px] h-[88px] rounded-xl bg-white ring-2 ring-white border border-[#E5E0D8] shadow-sm flex items-center justify-center p-1">
            <TeamCrest crest={team.crest} size={74} />
          </div>
        </div>

        <div className="p-4 pt-6 flex-1 flex flex-col justify-between min-w-0 w-full">
          <div className="min-w-0">
            <h4 className="text-lg font-bold text-[#111827] truncate leading-snug group-hover:text-[#0284C7] transition-colors">
              {team.name}
            </h4>
            <p className="text-sm text-[#4B5563] truncate mt-0.5">
              {team.city}, {locationText}
            </p>
            <div className="flex flex-wrap items-center gap-1.5 mt-2">
              <span className="bg-[#F3EFEA] text-[#B45309] border border-[#B45309]/20 px-2.5 py-1 rounded-md text-xs font-semibold inline-block">
                {team.level}
              </span>
              <span className="bg-[#0284C7]/10 text-[#0284C7] px-2.5 py-1 rounded-md text-xs font-medium">
                {sportLabel}
              </span>
            </div>
          </div>

          <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[#0284C7] group-hover:text-[#0369A1] transition-colors">
            <span>View Academy</span>
            <ArrowRight className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-x-1" />
          </span>
        </div>
      </button>
    </m.div>
  );
};

export const CoachCarouselCard: React.FC<{
  coach: CoachProfile;
  onSelect: () => void;
}> = ({ coach, onSelect }) => (
  <m.div
    {...CARD_LIFT_MOTION}
    className={`w-[248px] sm:w-[258px] min-h-[268px] shrink-0 overflow-hidden flex flex-col group ${CLUBHOUSE_CARD_BASE}`}
  >
    <button
      type="button"
      onClick={onSelect}
      className="w-full h-full flex-1 flex flex-col text-left"
    >
      <div className="relative h-[88px] w-full bg-white shrink-0">
        <div className="absolute inset-0 bg-[#F3EFEA] card-header-slant" />
        <img
          src={coach.avatar}
          alt={coach.name}
          draggable={false}
          className="absolute top-[12px] left-[20px] w-[88px] h-[88px] rounded-full object-cover ring-2 ring-white shadow-sm bg-[#F3EFEA]"
        />
      </div>

      <div className="p-4 pt-6 flex-1 flex flex-col justify-between min-w-0 w-full">
        <div className="min-w-0">
          <h4 className="text-lg font-bold text-[#111827] truncate leading-snug group-hover:text-[#0284C7] transition-colors">
            {coach.name}
          </h4>
          <p className="text-sm text-[#4B5563] truncate mt-0.5">
            {coach.role} at {coach.team}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-1.5 mt-2">
          <span className="bg-[#F3EFEA] text-[#B45309] px-2.5 py-1 rounded-md text-xs font-medium inline-block">
            {coach.sport}
          </span>
          <span className="bg-[#0284C7]/10 text-[#0284C7] px-2.5 py-1 rounded-md text-xs font-medium">
            {coach.level}
          </span>
        </div>
      </div>
    </button>
  </m.div>
);

/* ─── Directory Row Cards (People / Academies / Coaches) ──────── */

export const LiveProfileDirectoryCard: React.FC<{
  profile: LiveProfileCardItem;
}> = ({ profile }) => (
  <m.div
    {...CARD_LIFT_MOTION}
    className={`group p-4 sm:p-5 flex items-center justify-between gap-4 ${CLUBHOUSE_CARD_BASE}`}
  >
    <div className="flex items-start gap-4 min-w-0">
      <div className="w-14 h-14 rounded-full bg-[#0284C7]/10 text-[#0284C7] font-bold text-[18px] flex items-center justify-center ring-2 ring-white border border-[#0284C7]/20 shadow-sm shrink-0">
        {profile.fullName.charAt(0).toUpperCase()}
      </div>
      <div className="min-w-0">
        <Link
          to={`/u/${profile.username}`}
          className="text-lg font-bold text-[#111827] group-hover:text-[#0284C7] hover:underline transition-colors truncate block"
        >
          {profile.fullName}
        </Link>
        <p className="text-sm text-[#4B5563] mt-0.5">
          @{profile.username} &bull; {profile.level || 'Member'}
          {profile.city || profile.country
            ? ` • ${[profile.city, profile.country].filter(Boolean).join(', ')}`
            : ''}
        </p>
        <div className="flex flex-wrap items-center gap-2 mt-2">
          {profile.sport && (
            <span className="bg-[#F3EFEA] text-[#B45309] px-2.5 py-1 rounded-md text-xs font-medium inline-block">
              {profile.sport}
            </span>
          )}
          {profile.level && (
            <span className="bg-[#0284C7]/10 text-[#0284C7] px-2.5 py-1 rounded-md text-xs font-medium">
              {profile.level}
            </span>
          )}
          <span className="bg-[#15803D]/10 text-[#15803D] px-2.5 py-1 rounded-md text-xs font-medium">
            Registered Profile
          </span>
        </div>
      </div>
    </div>

    <Link
      to={`/u/${profile.username}`}
      className="hidden sm:inline-flex items-center gap-1.5 text-sm font-semibold text-[#0284C7] hover:text-[#0369A1] transition-colors shrink-0 group/link"
    >
      <span>View Profile</span>
      <ArrowRight className="w-4 h-4 transition-transform duration-150 group-hover/link:translate-x-1" />
    </Link>
  </m.div>
);

export const PlayerDirectoryCard: React.FC<{
  athlete: AthleteProfile;
  onSelect: () => void;
}> = ({ athlete, onSelect }) => (
  <m.div
    {...CARD_LIFT_MOTION}
    onClick={onSelect}
    role="button"
    tabIndex={0}
    onKeyDown={(e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        onSelect();
      }
    }}
    className={`group p-4 sm:p-5 flex items-center justify-between gap-4 cursor-pointer ${CLUBHOUSE_CARD_BASE}`}
  >
    <div className="flex items-start gap-4 min-w-0">
      <img
        src={athlete.avatar}
        alt={athlete.name}
        className="w-14 h-14 rounded-full object-cover ring-2 ring-white border border-[#E5E0D8] shadow-sm shrink-0"
      />
      <div className="min-w-0">
        <div className="text-lg font-bold text-[#111827] group-hover:text-[#0284C7] transition-colors truncate">
          {athlete.listName}
        </div>
        <p className="text-sm text-[#4B5563] mt-0.5">
          {athlete.level} &bull; {athlete.city}, {athlete.state}
        </p>
        <div className="flex flex-wrap items-center gap-1.5 mt-2">
          <span className="bg-[#0284C7]/10 text-[#0284C7] px-2.5 py-1 rounded-md text-xs font-medium">
            {athlete.level}
          </span>
          <span className="bg-[#F3EFEA] text-[#B45309] px-2.5 py-1 rounded-md text-xs font-medium inline-block">
            {athlete.sport}
          </span>
          <span className="px-2.5 py-1 rounded-md bg-[#FAF8F5] border border-[#E5E0D8] text-[#4B5563] text-xs font-medium">
            {athlete.positions}
          </span>
          <span className="px-2.5 py-1 rounded-md bg-[#FAF8F5] border border-[#E5E0D8] text-[#4B5563] text-xs font-medium">
            {athlete.heightWeight}
          </span>
        </div>
      </div>
    </div>

    <div className="seal-hover-sheen rounded-md px-2 py-1 flex items-center gap-3 shrink-0">
      <Timer
        className={`w-5 h-5 ${athlete.hasVerifiedStats ? 'text-[#4B5563]' : 'text-gray-300'}`}
        aria-label="Verified stats"
      />
      <Video
        className={`w-5 h-5 ${athlete.hasVideo ? 'text-[#0284C7]' : 'text-gray-300'}`}
        aria-label="Highlight video"
      />
    </div>
  </m.div>
);

export const AcademyDirectoryCard: React.FC<{
  team: TeamProfile;
}> = ({ team }) => {
  const sportLabel = team.sport === 'Volleyball (W)' ? "Women's Volleyball" : team.sport;
  const locationText = team.country === 'United States' ? team.state : team.country;

  return (
    <m.div
      {...CARD_LIFT_MOTION}
      className={`group p-4 sm:p-5 flex items-center justify-between gap-4 ${CLUBHOUSE_CARD_BASE}`}
    >
      <div className="flex items-center gap-4 min-w-0">
        <div className="seal-hover-sheen w-14 h-14 rounded-xl border border-[#E5E0D8] ring-2 ring-white bg-white shadow-sm flex items-center justify-center p-1 shrink-0">
          <TeamCrest crest={team.crest} size={44} />
        </div>
        <div className="min-w-0">
          <Link
            to="/join"
            className="text-lg font-bold text-[#111827] group-hover:text-[#0284C7] hover:underline transition-colors truncate block"
          >
            {team.name}
          </Link>
          <p className="text-sm text-[#4B5563] mt-0.5">
            {team.city}, {locationText} &bull; {team.coachCount} coaches
          </p>
          <div className="flex flex-wrap items-center gap-1.5 mt-2">
            <span className="bg-[#F3EFEA] text-[#B45309] border border-[#B45309]/25 px-2.5 py-1 rounded-md text-xs font-semibold inline-block">
              {team.level}
            </span>
            <span className="bg-[#0284C7]/10 text-[#0284C7] px-2.5 py-1 rounded-md text-xs font-medium">
              {sportLabel}
            </span>
          </div>
        </div>
      </div>

      <Link
        to="/join"
        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0284C7] hover:text-[#0369A1] transition-colors shrink-0 group/link"
      >
        <span>View Academy</span>
        <ArrowRight className="w-4 h-4 transition-transform duration-150 group-hover/link:translate-x-1" />
      </Link>
    </m.div>
  );
};

export const CoachDirectoryCard: React.FC<{
  coach: CoachProfile;
}> = ({ coach }) => (
  <m.div
    {...CARD_LIFT_MOTION}
    className={`group p-4 sm:p-5 flex items-center justify-between gap-4 ${CLUBHOUSE_CARD_BASE}`}
  >
    <div className="flex items-center gap-4 min-w-0">
      <img
        src={coach.avatar}
        alt={coach.name}
        className="w-14 h-14 rounded-full object-cover ring-2 ring-white border border-[#E5E0D8] shadow-sm shrink-0"
      />
      <div className="min-w-0">
        <Link
          to="/join"
          className="text-lg font-bold text-[#111827] group-hover:text-[#0284C7] hover:underline transition-colors truncate block"
        >
          {coach.name}
        </Link>
        <p className="text-sm text-[#4B5563] mt-0.5 truncate">
          {coach.role} at {coach.team} &bull; {coach.city}, {coach.state}
        </p>
        <div className="flex flex-wrap items-center gap-1.5 mt-2">
          <span className="bg-[#0284C7]/10 text-[#0284C7] px-2.5 py-1 rounded-md text-xs font-medium">
            {coach.level}
          </span>
          <span className="bg-[#F3EFEA] text-[#B45309] px-2.5 py-1 rounded-md text-xs font-medium inline-block">
            {coach.sport}
          </span>
        </div>
      </div>
    </div>

    <Link
      to="/join"
      className="hidden sm:inline-flex items-center gap-1.5 text-sm font-semibold text-[#0284C7] hover:text-[#0369A1] transition-colors shrink-0 group/link"
    >
      <span>Connect</span>
      <ArrowRight className="w-4 h-4 transition-transform duration-150 group-hover/link:translate-x-1" />
    </Link>
  </m.div>
);

/* ─── Empty State Card ────────────────────────────────────────── */

export const ClubhouseEmptyState: React.FC<{
  message: string;
  onReset: () => void;
}> = ({ message, onReset }) => (
  <div className="bg-white rounded-xl border-dashed border-2 border-[#E5E0D8] px-6 py-12 text-center shadow-[0_2px_10px_rgba(0,0,0,0.02)]">
    <p className="text-base font-bold text-[#111827]">{message}</p>
    <p className="text-sm text-[#4B5563] mt-1">
      Try broadening your sport, level, or location filters.
    </p>
    <button
      type="button"
      onClick={onReset}
      className="empty-cta-float mt-4 inline-flex items-center px-4 py-2 rounded-lg bg-[#0284C7] text-white text-sm font-semibold hover:bg-[#0369A1] hover:scale-[1.02] active:scale-[0.97] transition-all duration-150"
    >
      Reset all filters
    </button>
  </div>
);
