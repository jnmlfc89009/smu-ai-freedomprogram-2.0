/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { 
  ArrowRight, 
  Sparkles, 
  ShieldCheck, 
  Award, 
  Lightbulb, 
  TrendingUp, 
  Layers, 
  CheckCircle,
  HelpCircle,
  Smile,
  Zap,
  Activity,
  Compass,
  Briefcase
} from 'lucide-react';
import { ActiveView } from '../types';

interface RTTServicesViewProps {
  setActiveView: (view: ActiveView) => void;
  t: any;
}

export const RTTServicesView: React.FC<RTTServicesViewProps> = ({ setActiveView, t }) => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
  };

  return (
    <motion.div
      id="rtt-services-view"
      initial="hidden"
      animate="visible"
      variants={containerVariants}
      className="pb-20"
    >
      {/* Hero Header */}
      <section id="rtt-hero" className="bg-[#f7f9fb] py-16 lg:py-24 border-b border-gray-100">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            
            {/* Left Texts */}
            <motion.div id="rtt-hero-text" variants={itemVariants} className="space-y-6">
              <span className="text-xs font-bold uppercase tracking-widest text-[#00288e]">{t.services.rttTitle}</span>
              <h1 className="font-sans text-4xl font-extrabold tracking-tight text-gray-900 sm:text-5xl lg:text-6xl leading-[1.08]">
                {t.services.title}
              </h1>
              <p className="text-base text-gray-600 max-w-lg leading-relaxed">
                {t.services.subtitle}
              </p>
              <div className="flex flex-wrap gap-4 pt-2">
                <button
                  id="rtt-hero-discovery-btn"
                  onClick={() => {
                    setActiveView(ActiveView.BOOKING);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="rounded-full bg-[#00288e] px-7 py-3.5 text-sm font-bold text-white shadow-md shadow-[#00288e]/20 hover:bg-[#00288e]/95 active:scale-98 transition-all"
                >
                  {t.hero.bookCall}
                </button>
                <button
                  id="rtt-hero-pricing-btn"
                  onClick={() => {
                    setActiveView(ActiveView.BOOKING);
                    window.scrollTo({ top: 400, behavior: 'smooth' }); // Scroll past discovery
                  }}
                  className="rounded-full border border-gray-200 bg-white px-7 py-3.5 text-sm font-bold text-gray-700 hover:bg-gray-50 active:scale-98 transition-all"
                >
                  {t.services.viewPricing}
                </button>
              </div>
            </motion.div>

            {/* Right Interactive Image */}
            <motion.div id="rtt-hero-visual" variants={itemVariants} className="relative flex justify-center">
              <div className="relative max-w-md md:max-w-xl w-full aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl bg-gray-100 border-4 border-white">
                <img
                  src="https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&q=80&w=1200"
                  alt="Consultation in a modern cozy counseling office with natural sunlight"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                />
                
                {/* Embedded Quote badge */}
                <div className="absolute inset-x-6 bottom-6 backdrop-blur-md bg-[#25354a]/90 text-white border border-white/10 p-5 rounded-2xl shadow-xl">
                  <p className="text-xs italic font-sans text-gray-100">
                    {t.services.reboot}
                  </p>
                </div>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* Intro Context Area with Geraldine Details */}
      <section id="rtt-intro" className="py-20 bg-white border-b border-gray-100">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left side detail illustration */}
            <div className="lg:col-span-5 relative flex justify-center order-last lg:order-first">
              <div className="relative w-full aspect-[4/5] rounded-3xl overflow-hidden shadow-lg bg-gray-100 max-w-sm">
                <img
                  src="https://images.unsplash.com/photo-1484860137207-a1602410a611?auto=format&fit=crop&q=80&w=600"
                  alt="A peaceful teenager looking out of a sunlit window with calm expression"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>

            {/* Right side content points */}
            <div className="lg:col-span-7 space-y-6">
              <span className="text-xs font-bold uppercase tracking-widest text-[#006c49]">EXCELLENCE IN REWIRING</span>
              <h2 className="font-sans text-3xl font-extrabold text-gray-900 leading-tight">
                {t.services.transformTitle}
              </h2>
              <p className="text-sm text-gray-600 leading-relaxed font-sans">
                {t.services.p1}
              </p>
              <p className="text-sm text-gray-600 leading-relaxed font-sans">
                {t.services.p2}
              </p>

              {/* Badges list */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
                <div className="flex space-x-3 items-start p-4 rounded-xl bg-gray-50">
                  <ShieldCheck className="h-6 w-6 text-[#00288e] flex-shrink-0" />
                  <div>
                    <h4 className="text-xs font-bold text-gray-900">{t.services.licensed}</h4>
                    <span className="text-[10px] text-gray-500 font-medium">Certified Hypnotists & RTT® Leaders</span>
                  </div>
                </div>
                <div className="flex space-x-3 items-start p-4 rounded-xl bg-gray-50">
                  <Award className="h-6 w-6 text-[#006c49] flex-shrink-0" />
                  <div>
                    <h4 className="text-xs font-bold text-gray-900">{t.services.rapid}</h4>
                    <span className="text-[10px] text-gray-500 font-medium">94% report sustained improvements</span>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Metaphysic Bento Grid */}
      <section id="rtt-bento" className="py-20 bg-gray-50 border-b border-gray-100">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          
          <div className="max-w-3xl mx-auto text-center mb-16">
            <span className="text-xs font-bold tracking-widest uppercase text-[#00288e]">{t.services.rttTitle}</span>
            <h2 className="mt-2 text-3xl font-extrabold text-gray-900 leading-tight">Our Core Advantages</h2>
            <p className="mt-2 text-xs text-gray-500">{t.services.rttSubtitle}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            {/* Advanced advantage 1 */}
            <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-xs space-y-4">
              <div className="h-10 w-10 text-[#00288e] bg-[#00288e]/6 flex items-center justify-center rounded-xl font-mono font-bold text-base">
                01
              </div>
              <h3 className="text-base font-bold text-gray-900">{t.services.fast}</h3>
              <p className="text-xs text-gray-500 leading-relaxed">{t.services.fastDesc}</p>
            </div>

            {/* Advanced advantage 2 */}
            <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-xs space-y-4">
              <div className="h-10 w-10 text-[#006c49] bg-[#006c49]/6 flex items-center justify-center rounded-xl font-mono font-bold text-base">
                02
              </div>
              <h3 className="text-base font-bold text-gray-900">{t.services.key}</h3>
              <p className="text-xs text-gray-500 leading-relaxed">{t.services.keyDesc}</p>
            </div>

            {/* Advanced advantage 3 */}
            <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-xs space-y-4">
              <div className="h-10 w-10 text-orange-600 bg-orange-50 flex items-center justify-center rounded-xl font-mono font-bold text-base">
                03
              </div>
              <h3 className="text-base font-bold text-gray-900">{t.services.oneThree}</h3>
              <p className="text-xs text-gray-500 leading-relaxed">{t.services.oneThreeDesc}</p>
            </div>

          </div>

          <div className="mt-8 flex justify-center">
            <button
              onClick={() => {
                const el = document.getElementById('rtt-how');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
              className="inline-flex items-center space-x-2 rounded-full bg-[#00288e] px-6 py-3 text-xs font-bold text-white shadow-md shadow-[#00288e]/10 hover:bg-[#00288e]/95 active:scale-98 transition-all"
            >
              <span>{t.services.exploreProcess}</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>

        </div>
      </section>

      {/* How we help section */}
      <section id="rtt-how" className="py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left helper category layout */}
            <div className="lg:col-span-7 space-y-8">
              <div className="space-y-3">
                <span className="text-xs font-bold uppercase tracking-widest text-[#006c49]">{t.services.howHelp}</span>
                <h2 className="font-sans text-3xl font-extrabold text-gray-900 leading-tight">
                  {t.services.special}
                </h2>
                <p className="text-sm text-gray-600">
                  {t.services.specialDesc}
                </p>
              </div>

              {/* Categorization list */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                
                {/* Cat 1 */}
                <div className="space-y-3 p-5 rounded-2xl border border-gray-100 hover:border-gray-200 transition-all bg-white shadow-xs">
                  <div className="h-9 w-9 rounded-xl bg-[#00288e]/8 text-[#00288e] flex items-center justify-center">
                    <Smile className="h-5 w-5" />
                  </div>
                  <h4 className="text-sm font-bold text-gray-900">{t.services.specialList[0].title}</h4>
                  <div className="space-y-1.5 pt-1">
                    <div className="text-xs text-gray-500 font-semibold flex items-center space-x-1.5">
                      <span className="h-1 w-1 rounded-full bg-[#00288e]" />
                      <span>{t.services.specialList[0].p1}</span>
                    </div>
                    <div className="text-xs text-gray-500 font-semibold flex items-center space-x-1.5">
                      <span className="h-1 w-1 rounded-full bg-[#00288e]" />
                      <span>{t.services.specialList[0].p2}</span>
                    </div>
                  </div>
                </div>

                {/* Cat 2 */}
                <div className="space-y-3 p-5 rounded-2xl border border-gray-100 hover:border-gray-200 transition-all bg-white shadow-xs">
                  <div className="h-9 w-9 rounded-xl bg-[#006c49]/8 text-[#006c49] flex items-center justify-center">
                    <Compass className="h-5 w-5" />
                  </div>
                  <h4 className="text-sm font-bold text-gray-900">{t.services.specialList[1].title}</h4>
                  <div className="space-y-1.5 pt-1">
                    <div className="text-xs text-gray-500 font-semibold flex items-center space-x-1.5">
                      <span className="h-1 w-1 rounded-full bg-[#006c49]" />
                      <span>{t.services.specialList[1].p1}</span>
                    </div>
                    <div className="text-xs text-gray-500 font-semibold flex items-center space-x-1.5">
                      <span className="h-1 w-1 rounded-full bg-[#006c49]" />
                      <span>{t.services.specialList[1].p2}</span>
                    </div>
                  </div>
                </div>

                {/* Cat 3 */}
                <div className="space-y-3 p-5 rounded-2xl border border-gray-100 hover:border-gray-200 transition-all bg-white shadow-xs">
                  <div className="h-9 w-9 rounded-xl bg-orange-50 text-orange-600 flex items-center justify-center">
                    <Briefcase className="h-5 w-5" />
                  </div>
                  <h4 className="text-sm font-bold text-gray-900">{t.services.specialList[2].title}</h4>
                  <div className="space-y-1.5 pt-1">
                    <div className="text-xs text-gray-500 font-semibold flex items-center space-x-1.5">
                      <span className="h-1 w-1 rounded-full bg-orange-400" />
                      <span>{t.services.specialList[2].p1}</span>
                    </div>
                    <div className="text-xs text-gray-500 font-semibold flex items-center space-x-1.5">
                      <span className="h-1 w-1 rounded-full bg-orange-400" />
                      <span>{t.services.specialList[2].p2}</span>
                    </div>
                  </div>
                </div>

                {/* Cat 4 */}
                <div className="space-y-3 p-5 rounded-2xl border border-gray-100 hover:border-gray-200 transition-all bg-white shadow-xs">
                  <div className="h-9 w-9 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
                    <Activity className="h-5 w-5" />
                  </div>
                  <h4 className="text-sm font-bold text-gray-900">{t.services.specialList[3].title}</h4>
                  <div className="space-y-1.5 pt-1">
                    <div className="text-xs text-gray-500 font-semibold flex items-center space-x-1.5">
                      <span className="h-1 w-1 rounded-full bg-emerald-400" />
                      <span>{t.services.specialList[3].p1}</span>
                    </div>
                    <div className="text-xs text-gray-500 font-semibold flex items-center space-x-1.5">
                      <span className="h-1 w-1 rounded-full bg-emerald-400" />
                      <span>{t.services.specialList[3].p2}</span>
                    </div>
                  </div>
                </div>

              </div>
            </div>

            {/* Right side background visual image */}
            <div className="lg:col-span-5 relative">
              <div className="relative w-full aspect-[4/5] rounded-3xl overflow-hidden shadow-lg bg-gray-100 max-w-sm mx-auto">
                <img
                  src="https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80&w=600"
                  alt="A young man meditating deeply on a yoga mat in peaceful zen environment"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover select-none"
                />
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* Ready banner CTA */}
      <section id="rtt-ready-banner" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-12">
        <div className="rounded-3xl bg-radial from-[#006c49] to-[#004f35] p-8 md:p-12 text-white relative overflow-hidden shadow-2xl">
          <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:16px_16px]" />
          
          <div className="relative z-10 max-w-2xl space-y-4">
            <h3 className="font-sans text-2xl font-extrabold sm:text-3xl leading-tight">
              {t.services.readyTitle}
            </h3>
            <p className="text-sm text-emerald-100">
              {t.services.readyDesc}
            </p>
            <div className="pt-4 flex flex-wrap gap-4">
              <button
                onClick={() => {
                  setActiveView(ActiveView.BOOKING);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="rounded-full bg-white px-6 py-3.5 text-xs font-bold text-gray-900 hover:bg-gray-50 transition-all flex items-center space-x-1.5 shadow-sm"
              >
                <span>{t.hero.bookCall}</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
              <button
                onClick={() => {
                  setActiveView(ActiveView.BOOKING);
                  window.scrollTo({ top: 400, behavior: 'smooth' });
                }}
                className="rounded-full border border-white/20 bg-white/10 px-6 py-3.5 text-xs font-bold text-white hover:bg-white/18 transition-all"
              >
                {t.services.viewPricing}
              </button>
            </div>
          </div>
        </div>
      </section>

    </motion.div>
  );
};
