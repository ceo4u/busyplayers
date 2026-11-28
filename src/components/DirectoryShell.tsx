import React, { useEffect, useState } from 'react';
import { ChevronDown, Search, SlidersHorizontal, X } from 'lucide-react';
import { Navbar } from './Navbar';
import { Footer } from './Footer';

export interface FilterSelectOption {
  key: string;
  label: string;
  value: string;
  options: string[];
  onChange: (value: string) => void;
  disabled?: boolean;
  isPrimaryOutline?: boolean;
}

interface DirectoryShellProps {
  title: string;
  searchPlaceholder?: string;
  searchValue?: string;
  onSearchChange?: (value: string) => void;
  filters: FilterSelectOption[];
  onResetFilters: () => void;
  countText?: string;
  sortValue?: string;
  onSortChange?: (value: string) => void;
  sortOptions?: string[];
  totalPages?: number;
  currentPage?: number;
  onPageChange?: (page: number) => void;
  children: React.ReactNode;
}

const PillDropdown: React.FC<{ filter: FilterSelectOption }> = ({ filter }) => {
  const [open, setOpen] = useState(false);

  return (
    <div className="relative">
      <button
        type="button"
        disabled={filter.disabled}
        onClick={() => !filter.disabled && setOpen((o) => !o)}
        className={`inline-flex items-center gap-1.5 sm:gap-2 rounded-md px-3 sm:px-3.5 py-1.5 text-[13px] sm:text-[14px] font-medium hover:scale-[1.02] active:scale-[0.97] disabled:hover:scale-100 transition-all duration-150 whitespace-nowrap ${
          filter.disabled
            ? 'border border-[#E5E0D8] bg-[#F3EFEA] text-[#4B5563]/60 cursor-not-allowed'
            : filter.isPrimaryOutline || filter.value
              ? 'border border-[#0284C7] text-[#0284C7] bg-white hover:bg-[#0284C7]/10'
              : 'border border-[#E5E0D8] text-[#111827] bg-white hover:border-[#0284C7]'
        }`}
      >
        <span>{filter.value || filter.label}</span>
        <ChevronDown className="w-4 h-4 shrink-0" />
      </button>

      {open && (
        <>
          <div className="fixed inset-0 z-20" onClick={() => setOpen(false)} />
          <div className="absolute left-0 top-full mt-1.5 w-[220px] max-w-[calc(100vw-2rem)] max-h-[260px] overflow-y-auto bg-white rounded-xl shadow-xl border border-[#E5E0D8] py-1.5 z-30">
            <button
              type="button"
              onClick={() => {
                filter.onChange('');
                setOpen(false);
              }}
              className={`w-full text-left px-3.5 py-2 text-[13.5px] hover:bg-gray-50 ${
                !filter.value ? 'font-semibold text-[#0369A1]' : 'text-gray-600'
              }`}
            >
              {filter.label}
            </button>
            {filter.options.map((opt) => (
              <button
                key={opt}
                type="button"
                onClick={() => {
                  filter.onChange(opt);
                  setOpen(false);
                }}
                className={`w-full text-left px-3.5 py-2 text-[13.5px] hover:bg-gray-50 ${
                  filter.value === opt
                    ? 'font-semibold text-[#0369A1] bg-[#E0F2FE]/40'
                    : 'text-[#111827]'
                }`}
              >
                {opt}
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export const DirectoryShell: React.FC<DirectoryShellProps> = ({
  title,
  searchPlaceholder,
  searchValue = '',
  onSearchChange,
  filters,
  onResetFilters,
  countText,
  sortValue = 'Distance',
  onSortChange,
  sortOptions = ['Distance', 'Newest'],
  totalPages = 400,
  currentPage = 1,
  onPageChange,
  children,
}) => {
  const hasActiveFilters = Boolean(searchValue || filters.some((f) => Boolean(f.value)));
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 8);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F5]">
      <Navbar />

      <main className="flex-1 pb-16">
        <div className="max-w-[1290px] mx-auto px-4 lg:px-6">
          {/* Page Header */}
          <div className="py-5">
            <h1 className="text-[22px] font-bold text-[#111827]">{title}</h1>
          </div>

          {/* Sticky Filter Toolbar — gains backdrop blur + hairline border after 8px scroll, zero height change */}
          <div
            className={`sticky top-20 z-20 rounded-t-xl border border-[#E5E0D8] px-4 py-3 flex flex-wrap items-center gap-2.5 transition-[background-color,backdrop-filter,box-shadow,border-color] duration-200 ${
              scrolled
                ? 'bg-white/90 backdrop-blur-md shadow-[0_2px_10px_rgba(0,0,0,0.05)] border-b-[#E5E0D8]'
                : 'bg-white'
            }`}
          >
            {onSearchChange && (
              <>
                <div className="relative flex-1 min-w-[200px] max-w-[300px]">
                  <Search className="w-4 h-4 text-[#4B5563] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="text"
                    value={searchValue}
                    onChange={(e) => onSearchChange(e.target.value)}
                    placeholder={searchPlaceholder || 'Search...'}
                    className="w-full pl-9 pr-3 py-1.5 text-[14px] border border-[#E5E0D8] rounded-md transition-[border-color] duration-[120ms] ease-out focus:outline-none focus:border-[#0284C7] focus:ring-0"
                  />
                </div>
                <div className="h-7 w-px bg-[#E5E0D8] hidden sm:block mx-0.5" />
              </>
            )}

            {/* Primary Sport Pill first if present */}
            {filters.slice(0, 1).map((f) => (
              <PillDropdown key={f.key} filter={f} />
            ))}

            {/* All filters button */}
            <button
              type="button"
              onClick={onResetFilters}
              className="inline-flex items-center gap-2 rounded-md border border-[#0284C7] text-[#0284C7] bg-white hover:bg-[#0284C7]/10 px-3.5 py-1.5 text-[14px] font-medium hover:scale-[1.02] active:scale-[0.97] transition-all duration-150"
            >
              <SlidersHorizontal className="w-4 h-4" />
              <span>All filters</span>
            </button>

            {/* Remaining Filter Pills */}
            {filters.slice(1).map((f) => (
              <PillDropdown key={f.key} filter={f} />
            ))}

            {hasActiveFilters && (
              <button
                type="button"
                onClick={onResetFilters}
                className="inline-flex items-center gap-1 text-[13px] font-medium text-[#0284C7] hover:text-[#0369A1] hover:underline transition-colors ml-auto"
              >
                <X className="w-3.5 h-3.5" />
                Clear all
              </button>
            )}
          </div>

          {/* Count & Sort Sub-bar */}
          <div className="bg-[#F3EFEA] border-x border-b border-[#E5E0D8] rounded-b-xl px-4 py-2.5 flex items-center justify-between">
            <span className="text-[13px] text-[#4B5563] font-medium">{countText || ''}</span>

            {onSortChange && (
              <div className="relative">
                <select
                  aria-label="Sort results"
                  value={sortValue}
                  onChange={(e) => onSortChange(e.target.value)}
                  className="bg-white border border-[#E5E0D8] rounded-md px-3 py-1.5 text-[13px] font-medium text-[#111827] focus:outline-none focus:border-[#0284C7]"
                >
                  {sortOptions.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>
            )}
          </div>

          {/* Elevated Clubhouse Cards Container */}
          <div className="pt-4 space-y-3">
            {children}
          </div>

          {/* Pagination Bar */}
          {onPageChange && (
            <div className="mt-6 flex flex-wrap items-center justify-center gap-1 sm:gap-1.5 text-[13px] sm:text-[14px]">
              <button
                type="button"
                disabled={currentPage <= 1}
                onClick={() => onPageChange(Math.max(1, currentPage - 1))}
                className="px-2.5 sm:px-3 py-1.5 rounded-md border border-[#E5E0D8] bg-white text-[#4B5563] hover:border-[#0284C7] hover:text-[#0284C7] hover:scale-[1.02] active:scale-[0.97] disabled:opacity-40 disabled:hover:scale-100 transition-all duration-150"
              >
                Back
              </button>
              {[1, 2, 3].map((page) => (
                <button
                  key={page}
                  type="button"
                  onClick={() => onPageChange(page)}
                  className={`w-8 h-8 rounded-md border text-[13px] font-medium hover:scale-[1.02] active:scale-[0.97] transition-all duration-150 ${
                    currentPage === page
                      ? 'bg-[#0284C7] text-white border-[#0284C7]'
                      : 'bg-white text-[#111827] border-[#E5E0D8] hover:border-[#0284C7] hover:text-[#0284C7]'
                  }`}
                >
                  {page}
                </button>
              ))}
              <span className="px-2 text-[#4B5563]">&hellip;</span>
              <button
                type="button"
                onClick={() => onPageChange(totalPages)}
                className="px-2.5 h-8 rounded-md border border-[#E5E0D8] bg-white text-[#111827] text-[13px] font-medium hover:border-[#0284C7] hover:text-[#0284C7] hover:scale-[1.02] active:scale-[0.97] transition-all duration-150"
              >
                {totalPages}
              </button>
              <button
                type="button"
                onClick={() => onPageChange(Math.min(totalPages, currentPage + 1))}
                className="px-3 py-1.5 rounded-md border border-[#E5E0D8] bg-white text-[#0284C7] font-semibold hover:border-[#0284C7] hover:scale-[1.02] active:scale-[0.97] transition-all duration-150"
              >
                Next
              </button>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
};
