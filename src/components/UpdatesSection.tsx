import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, User } from 'lucide-react';
import * as m from 'framer-motion/m';
import { CrestStyle, TeamCrest } from './BrandAssets';
import { CountUp } from './motion/CountUp';
import { staggerContainer, staggerItem } from '../lib/motion';

interface UpdateSlot {
  label: string;
  sublabel: string;
  crest?: CrestStyle;
  avatar?: string | null;
  isSilhouette?: boolean;
}

interface UpdateCounter {
  value: number;
  prefix?: string;
  suffix?: string;
}

interface UpdateCardProps {
  title: string;
  subtitle: string;
  badgeText: string;
  to: string;
  slots: [UpdateSlot, UpdateSlot];
  counter: UpdateCounter;
}

const UpdateCard: React.FC<UpdateCardProps> = ({
  title,
  subtitle,
  badgeText,
  to,
  slots,
  counter,
}) => (
  <m.div variants={staggerItem}>
    <m.div
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2, ease: 'easeOut' }}
      className="h-full"
    >
      <Link
        to={to}
        className="block h-full bg-white rounded-xl border border-[#E5E0D8] shadow-[0_2px_10px_rgba(0,0,0,0.03)] hover:border-[#0284C7] hover:shadow-[0_12px_24px_rgba(0,0,0,0.08)] transition-[border-color,box-shadow] duration-200 p-5 group"
      >
        <div className="inline-flex items-center gap-2 text-lg font-bold text-[#111827] group-hover:text-[#0284C7] transition-colors">
          <span>{title}</span>
          <ArrowRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-1" />
        </div>
        <p className="text-sm text-[#4B5563] mt-1">{subtitle}</p>

        <div>
          <span className="bg-[#F3EFEA] text-[#B45309] px-2.5 py-1 rounded-md text-xs font-medium inline-block mt-2">
            {badgeText}
          </span>
        </div>

        <div className="mt-6 grid grid-cols-3 gap-4 items-start text-center max-w-[360px]">
          {slots.map((slot, idx) => (
            <div key={idx} className="flex flex-col items-center">
              <div className="w-11 h-11 flex items-center justify-center mb-2">
                {slot.crest ? (
                  <div className="rounded-lg ring-2 ring-white">
                    <TeamCrest crest={slot.crest} size={44} />
                  </div>
                ) : slot.isSilhouette ? (
                  <div className="w-11 h-11 rounded-full bg-[#F3EFEA] ring-2 ring-white border border-[#E5E0D8] flex items-center justify-center text-[#4B5563]">
                    <User className="w-5 h-5 fill-current" />
                  </div>
                ) : (
                  <img
                    src={slot.avatar || '/images/athlete-1.jpg'}
                    alt={slot.label}
                    className="w-11 h-11 rounded-full object-cover ring-2 ring-white border border-[#E5E0D8] shadow-sm"
                  />
                )}
              </div>
              <span className="text-[13px] font-semibold text-[#111827] leading-tight truncate max-w-full">
                {slot.label}
              </span>
              <span className="text-xs text-[#4B5563] mt-0.5 truncate max-w-full">
                {slot.sublabel}
              </span>
            </div>
          ))}

          <div className="flex flex-col items-center">
            <div className="h-11 flex items-center justify-center mb-2">
              <span className="inline-flex items-center justify-center px-3.5 h-[40px] min-w-[54px] rounded-full bg-[#0284C7] text-white text-[13px] font-bold group-hover:scale-[1.02] transition-transform duration-150">
                <CountUp
                  value={counter.value}
                  prefix={counter.prefix}
                  suffix={counter.suffix}
                />
              </span>
            </div>
            <span className="text-xs font-semibold text-[#4B5563] group-hover:text-[#0284C7] transition-colors">
              See all
            </span>
          </div>
        </div>
      </Link>
    </m.div>
  </m.div>
);

export const UpdatesSection: React.FC = () => {
  return (
    <section className="bg-[#FAF8F5] border-t border-[#E5E0D8] py-14 sm:py-20 lg:py-24 px-4 sm:px-6">
      <div className="max-w-[1290px] mx-auto">
        {/* Explore updates from colleges */}
        <h2 className="text-[20px] lg:text-[24px] font-bold leading-[28px] lg:leading-[32px] text-[#111827] mb-5">
          Explore updates from colleges
        </h2>

        <m.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
        >
          <UpdateCard
            title="Recruiting Needs"
            subtitle="See what positions programs are recruiting"
            badgeText="+196 this week"
            to="/app/recruiting-needs"
            slots={[
              {
                label: 'NAIA',
                sublabel: 'Today',
                crest: { bg: '#111827', accent: '#FACC15', text: '#FFFFFF', monogram: 'DU', shape: 'shield' },
              },
              {
                label: 'NAIA',
                sublabel: 'Today',
                crest: { bg: '#1E3A8A', accent: '#FACC15', text: '#FACC15', monogram: 'OU', shape: 'circle' },
              },
            ]}
            counter={{ prefix: '+', value: 14, suffix: 'K' }}
          />

          <UpdateCard
            title="Coaching jobs"
            subtitle="Open coaching positions across the nation"
            badgeText="+14 this week"
            to="/app/job-openings"
            slots={[
              {
                label: 'NCAA D1',
                sublabel: 'Today',
                crest: { bg: '#4C1D95', accent: '#C4B5FD', text: '#FFFFFF', monogram: 'SE', shape: 'shield' },
              },
              {
                label: 'CLUB',
                sublabel: 'Yesterday',
                crest: { bg: '#1E293B', accent: '#94A3B8', text: '#FFFFFF', monogram: 'CLB', shape: 'rounded' },
              },
            ]}
            counter={{ prefix: '+', value: 4, suffix: 'K' }}
          />

          <UpdateCard
            title="Camps and events"
            subtitle="Experience college campuses and coaches"
            badgeText="+791 this month"
            to="/app/events/map"
            slots={[
              {
                label: 'NCAA D3',
                sublabel: 'Nov 1 - Dec 6',
                crest: { bg: '#EA580C', accent: '#111827', text: '#FFFFFF', monogram: 'W', shape: 'circle' },
              },
              {
                label: 'NAIA',
                sublabel: 'Nov 3 - Dec 1',
                crest: { bg: '#1E3A8A', accent: '#FBBF24', text: '#FFFFFF', monogram: 'DU', shape: 'shield' },
              },
            ]}
            counter={{ prefix: '+', value: 613 }}
          />
        </m.div>

        {/* Explore player updates */}
        <h2 className="text-[20px] lg:text-[24px] font-bold leading-[28px] lg:leading-[32px] text-[#111827] mt-12 sm:mt-14 mb-5">
          Explore player updates
        </h2>

        <m.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="grid grid-cols-1 md:grid-cols-2 gap-4"
        >
          <UpdateCard
            title="Commitments"
            subtitle="See which programs are landing top talent"
            badgeText="+444 this week"
            to="/app/commitments"
            slots={[
              {
                label: 'Landen C.',
                sublabel: 'Today',
                avatar: '/images/athlete-1.jpg',
              },
              {
                label: 'Alyssa B.',
                sublabel: 'Today',
                isSilhouette: true,
              },
            ]}
            counter={{ prefix: '+', value: 188, suffix: 'K' }}
          />

          <UpdateCard
            title="Transfer portal"
            subtitle="Find experienced athletes ready to transfer"
            badgeText="+68 this week"
            to="/app/portal-announcements"
            slots={[
              {
                label: 'Chloe D.',
                sublabel: 'Today',
                avatar: '/images/athlete-3.jpg',
              },
              {
                label: 'Aryanna P.',
                sublabel: 'Yesterday',
                avatar: '/images/athlete-7.jpg',
              },
            ]}
            counter={{ prefix: '+', value: 2, suffix: 'K' }}
          />
        </m.div>
      </div>
    </section>
  );
};
