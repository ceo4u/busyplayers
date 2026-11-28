import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronDown } from 'lucide-react';

export const JoinNetworkSection: React.FC = () => {
  const [role, setRole] = useState('');
  const [fullName, setFullName] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (role) params.set('role', role);
    if (fullName.trim()) params.set('name', fullName.trim());
    const qs = params.toString();
    navigate(qs ? `/join?${qs}` : '/join');
  };

  return (
    <section className="bg-[#0B0F17] py-12 sm:py-16 px-4 sm:px-6">
      <div className="max-w-[1000px] mx-auto bg-white rounded-xl border border-[#E5E0D8] shadow-[0_12px_32px_rgba(0,0,0,0.2)] px-5 py-8 sm:px-10 sm:py-11 lg:px-12 lg:py-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-7 lg:gap-8">
        <div className="max-w-[380px]">
          <h3 className="text-[26px] sm:text-[32px] font-bold tracking-[-0.025em] leading-[1.2] text-[#111827]">
            Join the Network
          </h3>
          <p className="text-[15px] text-[#4B5563] mt-2 leading-relaxed">
            Join the Busy Players network to discover and share opportunities.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="w-full md:w-[360px] lg:w-[400px] flex flex-col gap-3.5 shrink-0">
          <div className="relative">
            <select
              aria-label="I am a..."
              value={role}
              onChange={(e) => setRole(e.target.value)}
              className="w-full appearance-none bg-white border border-[#E5E0D8] rounded-lg py-3.5 px-4 sm:px-5 pr-10 text-[16px] text-[#111827] focus:outline-none focus:border-[#0284C7] focus:ring-2 focus:ring-[#0284C7]/20"
            >
              <option value="">I am a...</option>
              <option value="athlete">I am a player</option>
              <option value="coach">I am a coach</option>
              <option value="academy">I am an academy</option>
            </select>
            <ChevronDown className="w-4 h-4 text-[#111827] absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>

          <input
            type="text"
            placeholder="First and Last Name"
            aria-label="First and Last Name"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            className="w-full bg-white border border-[#E5E0D8] rounded-lg py-3.5 px-4 sm:px-5 text-[16px] text-[#111827] placeholder:text-gray-400 focus:outline-none focus:border-[#0284C7] focus:ring-2 focus:ring-[#0284C7]/20"
          />

          <button
            type="submit"
            className="w-full bg-[#0284C7] hover:bg-[#0369A1] text-white font-bold text-[17px] py-3.5 rounded-lg hover:scale-[1.02] active:scale-[0.97] transition-all duration-150"
          >
            Sign Up
          </button>
        </form>
      </div>
    </section>
  );
};
