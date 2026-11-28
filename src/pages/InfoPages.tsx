import React from 'react';
import { Link } from 'react-router-dom';
import { Check } from 'lucide-react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';

export const PricingPage: React.FC = () => (
  <div className="min-h-screen flex flex-col bg-[#F4F5F7]">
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
          <div className="bg-white rounded-xl border border-gray-200 p-8 flex flex-col justify-between">
            <div>
              <h2 className="text-[22px] font-bold text-[#111827]">Free</h2>
              <p className="text-[14px] text-gray-500 mt-1">Core recruiting network access</p>
              <div className="text-[34px] font-bold text-[#111827] mt-5">$0</div>
              <ul className="mt-6 space-y-3 text-[14px] text-[#374151]">
                <li className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-[#0369A1]" /> Athletic profile &amp; highlight videos
                </li>
                <li className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-[#0369A1]" /> Verified coach evaluations &amp; promotion
                </li>
                <li className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-[#0369A1]" /> Direct coach-to-coach messaging
                </li>
              </ul>
            </div>
            <Link
              to="/join?role=athlete"
              className="mt-8 block w-full py-3 rounded border border-[#111827] text-center font-semibold text-[#111827] hover:bg-gray-50"
            >
              Get Started Free
            </Link>
          </div>

          <div className="bg-white rounded-xl border-2 border-[#0369A1] p-8 flex flex-col justify-between shadow-sm">
            <div>
              <span className="inline-block rounded-full bg-[#E0F2FE] text-[#0369A1] text-[12px] font-semibold px-3 py-1 mb-3">
                Most Popular
              </span>
              <h2 className="text-[22px] font-bold text-[#111827]">MVP</h2>
              <p className="text-[14px] text-gray-500 mt-1">Full recruiting visibility &amp; insights</p>
              <div className="text-[34px] font-bold text-[#111827] mt-5">
                $24.99 <span className="text-[15px] font-normal text-gray-500">/ mo</span>
              </div>
              <ul className="mt-6 space-y-3 text-[14px] text-[#374151]">
                <li className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-[#0369A1]" /> See which college coaches viewed your profile
                </li>
                <li className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-[#0369A1]" /> Unlimited recruiting needs &amp; target matching
                </li>
                <li className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-[#0369A1]" /> Priority placement in college coach searches
                </li>
              </ul>
            </div>
            <Link
              to="/join?role=athlete"
              className="mt-8 block w-full py-3 rounded bg-[#0369A1] text-center font-semibold text-white hover:bg-[#025a8a]"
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
  <div className="min-h-screen flex flex-col bg-[#F4F5F7]">
    <Navbar />
    <main className="flex-1 py-14 px-6">
      <div className="max-w-[820px] mx-auto bg-white rounded-xl border border-gray-200 p-8 sm:p-10 space-y-5">
        <h1 className="text-[30px] font-bold text-[#111827]">{title}</h1>
        <p className="text-[16px] text-[#4B5563]">{subtitle}</p>
        <hr className="border-gray-200" />
        <div className="space-y-4 text-[15px] text-[#374151] leading-relaxed">
          {body.map((paragraph, i) => (
            <p key={i}>{paragraph}</p>
          ))}
        </div>
        <div className="pt-4">
          <Link
            to="/join"
            className="inline-block px-6 py-2.5 rounded bg-[#0369A1] text-white font-semibold text-[14px] hover:bg-[#025a8a]"
          >
            Join Busy Players
          </Link>
        </div>
      </div>
    </main>
    <Footer />
  </div>
);
