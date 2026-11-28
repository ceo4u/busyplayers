import React from 'react';
import { Link } from 'react-router-dom';
import { Check } from 'lucide-react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';

export const PricingPage: React.FC = () => (
  <div className="min-h-screen flex flex-col bg-[#FAF8F5]">
    <Navbar />
    <main className="flex-1 py-16 px-6">
      <div className="max-w-[960px] mx-auto">
        <div className="text-center max-w-xl mx-auto mb-12">
          <h1 className="text-[36px] font-bold text-[#111827]">Busy Players Athlete Plans</h1>
          <p className="text-[15px] text-[#4B5563] mt-2">
            Start on the network for free through your coach or upgrade for expanded recruiting
            visibility and college search tools.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white rounded-xl border border-[#E5E0D8] shadow-[0_2px_10px_rgba(0,0,0,0.03)] p-8 flex flex-col justify-between">
            <div>
              <h2 className="text-[22px] font-bold text-[#111827]">Free</h2>
              <p className="text-sm text-[#4B5563] mt-1">Core recruiting network access</p>
              <div className="text-[34px] font-bold text-[#111827] mt-5">$0</div>
              <ul className="mt-6 space-y-3 text-sm text-[#4B5563]">
                <li className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-[#0284C7]" /> Athletic profile &amp; highlight videos
                </li>
                <li className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-[#0284C7]" /> Verified coach evaluations &amp; promotion
                </li>
                <li className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-[#0284C7]" /> Direct coach-to-coach messaging
                </li>
              </ul>
            </div>
            <Link
              to="/join?role=athlete"
              className="mt-8 block w-full py-3 rounded-lg border border-[#111827] text-center font-semibold text-[#111827] hover:border-[#0284C7] hover:text-[#0284C7] hover:scale-[1.02] active:scale-[0.97] transition-all duration-150"
            >
              Get Started Free
            </Link>
          </div>

          <div className="bg-white rounded-xl border-2 border-[#0284C7] shadow-[0_12px_24px_rgba(0,0,0,0.06)] p-8 flex flex-col justify-between">
            <div>
              <span className="inline-block rounded-md bg-[#F3EFEA] text-[#B45309] text-xs font-semibold px-2.5 py-1 mb-3">
                Most Popular
              </span>
              <h2 className="text-[22px] font-bold text-[#111827]">MVP</h2>
              <p className="text-sm text-[#4B5563] mt-1">Full recruiting visibility &amp; insights</p>
              <div className="text-[34px] font-bold text-[#111827] mt-5">
                $24.99 <span className="text-[15px] font-normal text-[#4B5563]">/ mo</span>
              </div>
              <ul className="mt-6 space-y-3 text-sm text-[#4B5563]">
                <li className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-[#0284C7]" /> See which college coaches viewed your profile
                </li>
                <li className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-[#0284C7]" /> Unlimited recruiting needs &amp; target matching
                </li>
                <li className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-[#0284C7]" /> Priority placement in college coach searches
                </li>
              </ul>
            </div>
            <Link
              to="/join?role=athlete"
              className="mt-8 block w-full py-3 rounded-lg bg-[#0284C7] text-center font-semibold text-white hover:bg-[#0369A1] hover:scale-[1.02] active:scale-[0.97] transition-all duration-150"
            >
              Start MVP Membership
            </Link>
          </div>
        </div>
      </div>
    </main>
    <Footer />
  </div>
);

export const GenericInfoPage: React.FC<{
  title: string;
  subtitle: string;
  body: string[];
}> = ({ title, subtitle, body }) => (
  <div className="min-h-screen flex flex-col bg-[#FAF8F5]">
    <Navbar />
    <main className="flex-1 py-14 px-6">
      <div className="max-w-[820px] mx-auto bg-white rounded-xl border border-[#E5E0D8] shadow-[0_2px_10px_rgba(0,0,0,0.03)] p-8 sm:p-10 space-y-5">
        <h1 className="text-[30px] font-bold text-[#111827]">{title}</h1>
        <p className="text-[16px] text-[#4B5563]">{subtitle}</p>
        <hr className="border-[#E5E0D8]" />
        <div className="space-y-4 text-[15px] text-[#4B5563] leading-relaxed">
          {body.map((paragraph, i) => (
            <p key={i}>{paragraph}</p>
          ))}
        </div>
        <div className="pt-4">
          <Link
            to="/join"
            className="inline-block px-6 py-2.5 rounded-lg bg-[#0284C7] text-white font-semibold text-[14px] hover:bg-[#0369A1] hover:scale-[1.02] active:scale-[0.97] transition-all duration-150"
          >
            Join Busy Players
          </Link>
        </div>
      </div>
    </main>
    <Footer />
  </div>
);
