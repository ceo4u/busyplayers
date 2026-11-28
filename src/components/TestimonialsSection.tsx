import React, { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { TESTIMONIALS_DATA } from '../data/mockData';

export const TestimonialsSection: React.FC = () => {
  const [startIndex, setStartIndex] = useState(0);
  const total = TESTIMONIALS_DATA.length;

  const handlePrev = () => {
    setStartIndex((prev) => (prev - 1 + total) % total);
  };

  const handleNext = () => {
    setStartIndex((prev) => (prev + 1) % total);
  };

  const visibleCards = [0, 1, 2].map(
    (offset) => TESTIMONIALS_DATA[(startIndex + offset) % total]
  );

  return (
    <section className="bg-[#FAF8F5] border-t border-[#E5E0D8] py-14 sm:py-20 px-3 sm:px-6">
      <div className="max-w-[1060px] mx-auto flex items-center justify-center gap-2 sm:gap-4">
        <button
          type="button"
          onClick={handlePrev}
          aria-label="Previous testimonials"
          className="w-8 h-8 sm:w-9 sm:h-9 rounded-full border border-[#E5E0D8] bg-white flex items-center justify-center text-[#111827] hover:border-[#0284C7] hover:text-[#0284C7] hover:scale-[1.02] active:scale-[0.97] transition-all duration-150 shrink-0 shadow-sm"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        {/* Responsive: 1 card on mobile, 2 on tablet (md), 3 on desktop (lg) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 w-full">
          {visibleCards.map((item, idx) => (
            <article
              key={`${item.id}-${idx}`}
              className={`bg-[#0B0F17] text-white rounded-2xl border border-[#1F2937] shadow-[0_4px_16px_rgba(0,0,0,0.08)] p-6 min-h-[300px] sm:min-h-[320px] flex flex-col justify-between ${
                idx === 1 ? 'hidden md:flex' : idx === 2 ? 'hidden lg:flex' : 'flex'
              }`}
            >
              <div>
                {/* Crisp stylized quote glyph */}
                <div className="flex gap-1.5 mb-4" aria-hidden="true">
                  <span className="block w-1.5 h-4 bg-white -skew-x-12" />
                  <span className="block w-1.5 h-4 bg-white -skew-x-12" />
                </div>
                <p className="text-[14.5px] leading-[1.48] text-white/95">{item.quote}</p>
              </div>

              <div className="flex items-center gap-3 mt-6">
                {item.avatar && (
                  <img
                    src={item.avatar}
                    alt={item.author}
                    className="w-10 h-10 rounded-full object-cover shrink-0 ring-2 ring-white/90"
                  />
                )}
                <div className="min-w-0">
                  <div className="text-[14px] font-semibold text-white truncate">
                    {item.author}
                  </div>
                  {item.organization && (
                    <div className="text-[12px] text-neutral-400 truncate">
                      {item.organization}
                    </div>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>

        <button
          type="button"
          onClick={handleNext}
          aria-label="Next testimonials"
          className="w-9 h-9 rounded-full border border-[#E5E0D8] bg-white flex items-center justify-center text-[#111827] hover:border-[#0284C7] hover:text-[#0284C7] hover:scale-[1.02] active:scale-[0.97] transition-all duration-150 shrink-0 shadow-sm"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>
    </section>
  );
};
