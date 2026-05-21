/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { 
  ArrowRight, 
  Sparkles, 
  Smile, 
  Settings, 
  ShieldCheck, 
  CheckCircle2, 
  Compass, 
  Activity, 
  Award,
  Zap,
  MessageCircle,
  HelpCircle
} from 'lucide-react';
import { ActiveView } from '../types';

interface OfferingsViewProps {
  setActiveView: (view: ActiveView) => void;
  t: any;
}

export const OfferingsView: React.FC<OfferingsViewProps> = ({ setActiveView, t }) => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
  };

  const handleWhatsApp = () => {
    window.open('https://wa.me/6591234567?text=Hi%2C%20I%20am%20interested%20in%20The%20Freedom%20Program!', '_blank');
  };

  return (
    <motion.div
      id="offerings-view-root"
      initial="hidden"
      animate="visible"
      variants={containerVariants}
      className="pb-20"
    >
      {/* 1. HERO SECTION */}
      <section id="hero-sec" className="relative overflow-hidden bg-radial from-[#ffffff] via-[#f7f9fb] to-[#eceef0] py-16 lg:py-24 border-b border-gray-100">
        <div id="hero-deco-1" className="absolute top-1/4 left-10 -z-10 h-64 w-64 rounded-full bg-blue-100/40 blur-3xl" />
        <div id="hero-deco-2" className="absolute bottom-10 right-10 -z-10 h-72 w-72 rounded-full bg-teal-100/30 blur-3xl" />

        <div id="hero-container" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div id="hero-grid" className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            
            {/* Left Content */}
            <motion.div id="hero-content" variants={itemVariants} className="space-y-6">
              <div id="hero-tag" className="inline-flex items-center space-x-2 rounded-full bg-[#00288e]/8 px-4 py-1.5 text-xs font-semibold tracking-wider text-[#00288e] uppercase">
                <Sparkles className="h-3.5 w-3.5" />
                <span>{t.hero.tagline}</span>
              </div>
              <h1 id="hero-title" className="font-sans text-4xl font-extrabold tracking-tight text-gray-900 sm:text-5xl lg:text-6xl leading-[1.08]">
                {t.hero.title}
              </h1>
              <p id="hero-desc" className="text-lg text-gray-600 max-w-lg leading-relaxed font-sans">
                {t.hero.description}
              </p>
              
              <div id="hero-actions" className="flex flex-wrap gap-4 pt-2">
                <button
                  id="hero-book-call-btn"
                  onClick={() => {
                    setActiveView(ActiveView.BOOKING);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="rounded-full bg-[#00288e] px-7 py-3.5 text-sm font-bold text-white shadow-md shadow-[#00288e]/20 hover:bg-[#00288e]/95 hover:shadow-lg active:scale-98 transition-all"
                >
                  {t.hero.bookCall}
                </button>
                <button
                  id="hero-explore-btn"
                  onClick={() => {
                    const el = document.getElementById('solutions-sec');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="rounded-full border-2 border-gray-200 bg-white px-7 py-3.5 text-sm font-bold text-gray-700 hover:bg-gray-50 hover:border-gray-300 active:scale-98 transition-all"
                >
                  {t.hero.explore}
                </button>
              </div>

              {/* Stats / Trust Badges */}
              <div id="hero-trust" className="pt-6 border-t border-gray-200/70 flex flex-wrap gap-6 items-center">
                <div className="flex items-center space-x-2">
                  <span className="font-bold text-[#00288e] text-lg">94%</span>
                  <span className="text-xs text-gray-500 font-medium">Sustained Gains</span>
                </div>
                <div className="h-4 w-px bg-gray-200" />
                <div className="flex items-center space-x-2">
                  <span className="font-bold text-[#006c49] text-lg">1-2</span>
                  <span className="text-xs text-gray-500 font-medium">Sessions Average</span>
                </div>
                <div className="h-4 w-px bg-gray-200" />
                <div className="flex items-center space-x-2">
                  <span className="text-xs text-gray-500 font-medium">✨ RTT® Certified Practitioners</span>
                </div>
              </div>
            </motion.div>

            {/* Right Media Section */}
            <motion.div id="hero-media" variants={itemVariants} className="relative flex justify-center">
              <div id="media-frame" className="relative max-w-md md:max-w-xl w-full aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl bg-gray-100 border-4 border-white">
                <img
                  id="hero-image"
                  src="https://images.unsplash.com/photo-1543269865-cbf427effbad?auto=format&fit=crop&q=80&w=1200"
                  alt="Young professionals and teenagers smiling and sharing ideas happily"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover select-none transition-transform duration-700 hover:scale-105"
                />
                
                {/* Floating Testimonial card */}
                <div id="hero-float-card" className="absolute bottom-6 left-6 right-6 backdrop-blur-md bg-white/90 border border-white/40 p-4 rounded-2xl shadow-lg flex items-center space-x-3.5">
                  <div className="h-10 w-10 flex-shrink-0 bg-[#006c49] text-white rounded-full flex items-center justify-center font-bold text-sm">
                    GN
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-gray-900 leading-tight">
                      "We help adults and teenagers bypass years of therapy."
                    </p>
                    <span className="text-[10px] text-gray-500 font-medium font-sans">
                      — Geraldine Nathan, Lead Therapist
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* 2. FOCUSED SOLUTIONS SECTION */}
      <section id="solutions-sec" className="py-20 bg-[#f7f9fb]">
        <div id="solutions-container" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          
          <div id="solutions-header" className="max-w-3xl mx-auto text-center mb-16 space-y-3">
            <span className="text-xs font-bold uppercase tracking-widest text-[#00288e]">{t.solutions.title}</span>
            <h2 className="font-sans text-3xl font-extrabold text-gray-900 sm:text-4xl">
              Solutions Grounded in Lasting Breakthroughs
            </h2>
            <p className="text-base text-gray-600 max-w-2xl mx-auto">
              {t.solutions.subtitle}
            </p>
          </div>

          {/* Bento Grid */}
          <div id="bento-grid" className="grid grid-cols-1 md:grid-cols-6 gap-6">

            {/* Teen Confidence - light background */}
            <motion.div 
              id="card-teen"
              variants={itemVariants}
              whileHover={{ y: -4 }}
              className="md:col-span-3 rounded-3xl border border-gray-100 bg-white p-8 shadow-sm flex flex-col justify-between transition-shadow hover:shadow-md"
            >
              <div className="space-y-6">
                <div className="h-12 w-12 rounded-2xl bg-[#00288e]/6 text-[#00288e] flex items-center justify-center">
                  <Smile className="h-6 w-6" />
                </div>
                <div className="space-y-2">
                  <h3 className="font-sans text-xl font-bold text-gray-900">{t.solutions.teen.title}</h3>
                  <p className="text-xs text-gray-500">Helping teens master confidence, release pressure, and navigate modern social dynamics with high resilience.</p>
                </div>
                <ul className="space-y-3 pt-2">
                  {[t.solutions.teen.p1, t.solutions.teen.p2, t.solutions.teen.p3, t.solutions.teen.p4, t.solutions.teen.p5].map((pt, i) => (
                    <li key={i} className="flex items-center space-x-2 text-sm font-medium text-gray-700">
                      <CheckCircle2 className="h-4.5 w-4.5 text-[#00288e]" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <button 
                id="btn-learn-teen"
                onClick={() => setActiveView(ActiveView.BOOKING)}
                className="mt-8 inline-flex items-center space-x-1.5 text-xs font-bold text-[#00288e] hover:opacity-80 cursor-pointer self-start"
              >
                <span>{t.solutions.teen.action}</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </motion.div>

            {/* Adult Anxiety Relief - dark background */}
            <motion.div 
              id="card-adult"
              variants={itemVariants}
              whileHover={{ y: -4 }}
              className="md:col-span-3 rounded-3xl bg-[#25354a] p-8 shadow-sm text-white flex flex-col justify-between transition-shadow hover:shadow-md"
            >
              <div className="space-y-6">
                <div className="h-12 w-12 rounded-2xl bg-white/10 text-white flex items-center justify-center">
                  <ShieldCheck className="h-6 w-6" />
                </div>
                <div className="space-y-2">
                  <h3 className="font-sans text-xl font-bold text-white">{t.solutions.adult.title}</h3>
                  <p className="text-xs text-gray-300">Targeted tools to erase corporate stress, eliminate decision fatigue, and reset deep biological fatigue loops.</p>
                </div>
                <ul className="space-y-3 pt-2">
                  {[t.solutions.adult.p1, t.solutions.adult.p2, t.solutions.adult.p3, t.solutions.adult.p4, t.solutions.adult.p5].map((pt, i) => (
                    <li key={i} className="flex items-center space-x-2 text-sm font-medium text-gray-100">
                      <CheckCircle2 className="h-4.5 w-4.5 text-[#6cf8bb]" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <button 
                id="btn-learn-adult"
                onClick={() => setActiveView(ActiveView.BOOKING)}
                className="mt-8 inline-flex items-center space-x-1.5 text-xs font-bold text-[#6cf8bb] hover:opacity-80 cursor-pointer self-start"
              >
                <span>{t.solutions.adult.action}</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </motion.div>

            {/* Elite Performance */}
            <motion.div 
              id="card-elite"
              variants={itemVariants}
              whileHover={{ y: -4 }}
              className="md:col-span-2 rounded-3xl border border-gray-100 bg-white p-6 shadow-sm flex flex-col justify-between transition-shadow hover:shadow-md"
            >
              <div className="space-y-4">
                <div className="h-10 w-10 rounded-xl bg-orange-100 text-orange-600 flex items-center justify-center">
                  <Zap className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="font-sans text-lg font-bold text-gray-900">{t.solutions.elite.title}</h4>
                  <p className="mt-1 text-xs text-gray-500 leading-relaxed">
                    {t.solutions.elite.desc}
                  </p>
                </div>
                <div className="flex flex-wrap gap-1.5 pt-2">
                  {t.solutions.elite.tags.map((tag: string, i: number) => (
                    <span key={i} className="rounded-full bg-gray-100 px-2.5 py-1 text-[10px] font-bold text-gray-600">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Mental Harmony - green accent */}
            <motion.div 
              id="card-harmony"
              variants={itemVariants}
              whileHover={{ y: -4 }}
              className="md:col-span-2 rounded-3xl bg-[#006c49]/5 border border-[#006c49]/10 p-6 shadow-sm flex flex-col justify-between transition-shadow hover:shadow-md"
            >
              <div className="space-y-4">
                <div className="h-10 w-10 rounded-xl bg-[#006c49]/10 text-[#006c49] flex items-center justify-center">
                  <Compass className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="font-sans text-lg font-bold text-gray-900">{t.solutions.harmony.title}</h4>
                  <p className="mt-1 text-xs text-gray-500 leading-relaxed">
                    {t.solutions.harmony.desc}
                  </p>
                </div>
                <div className="space-y-2 pt-2">
                  <div className="flex items-center space-x-2 text-xs font-semibold text-gray-700">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#006c49]" />
                    <span>{t.solutions.harmony.p1}</span>
                  </div>
                  <div className="flex items-center space-x-2 text-xs font-semibold text-gray-700">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#006c49]" />
                    <span>{t.solutions.harmony.p2}</span>
                  </div>
                  <div className="flex items-center space-x-2 text-xs font-semibold text-gray-700">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#006c49]" />
                    <span>{t.solutions.harmony.p3}</span>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Physical Vitality - Image Cover styled */}
            <motion.div 
              id="card-vitality"
              variants={itemVariants}
              whileHover={{ y: -4 }}
              className="md:col-span-2 relative rounded-3xl overflow-hidden aspect-square md:aspect-auto shadow-sm flex flex-col justify-end p-6 group cursor-pointer"
              onClick={() => setActiveView(ActiveView.BOOKING)}
            >
              <div className="absolute inset-0 bg-gradient-to-t from-gray-950 via-gray-900/60 to-transparent z-10" />
              <img
                src="https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&q=80&w=600"
                alt="Woman meditating in peaceful natural park"
                referrerPolicy="no-referrer"
                className="absolute inset-0 h-full w-full object-cover select-none transition-transform duration-500 group-hover:scale-105"
              />
              <div className="relative z-20 space-y-3">
                <div className="h-10 w-10 rounded-xl bg-white/20 text-white flex items-center justify-center backdrop-blur-xs">
                  <Activity className="h-5 w-5" />
                </div>
                <h4 className="font-sans text-lg font-bold text-white">{t.solutions.vitality.title}</h4>
                <p className="text-[11px] text-gray-200 leading-normal">
                  {t.solutions.vitality.desc}
                </p>
                <div className="pt-1 flex items-center space-x-1.5 text-xs font-bold text-[#6cf8bb]">
                  <span>{t.solutions.vitality.action}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </div>
              </div>
            </motion.div>

          </div>

        </div>
      </section>

      {/* 3. THE FREEDOM JOURNEY PROCESS SECTION */}
      <section id="process-sec" className="py-20 bg-white">
        <div id="process-container" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          
          <div id="process-grid" className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            
            {/* Left pricing pack card */}
            <div className="lg:col-span-5 space-y-8 sticky top-24">
              <div className="space-y-3">
                <span className="text-xs font-bold uppercase tracking-widest text-[#00288e]">EVIDENCE-BASED METHODOLOGY</span>
                <h2 className="font-sans text-3xl font-extrabold text-gray-900 leading-tight">
                  The Freedom Journey: From Insight to Action
                </h2>
                <p className="text-base text-gray-600">
                  {t.process.subtitle}
                </p>
              </div>

              {/* RTT Freedom Pack card */}
              <div id="rtt-pack-card" className="rounded-3xl bg-[#25354a] hover:bg-[#25354a]/95 transition-all p-8 text-white relative overflow-hidden shadow-xl shadow-[#25354a]/10 border border-white/10">
                <div className="absolute top-0 right-0 h-24 w-24 translate-x-8 -translate-y-8 rounded-full bg-blue-500/10 blur-xl" />
                <div className="absolute bottom-0 left-0 h-32 w-32 -translate-x-12 translate-y-12 rounded-full bg-teal-500/10 blur-xl" />

                <div className="flex items-center justify-between mb-6">
                  <span className="text-xs font-bold bg-[#6cf8bb]/15 text-[#6cf8bb] px-3.5 py-1.5 rounded-full border border-[#6cf8bb]/20">
                    {t.process.packName}
                  </span>
                  <span className="text-2xl font-black font-sans text-white">{t.process.packPrice}</span>
                </div>
                <p className="text-sm text-gray-200 mb-6 leading-relaxed">
                  {t.process.packDesc}
                </p>

                <div className="space-y-3.5 pt-4 border-t border-white/10">
                  <div className="flex items-center space-x-2.5 text-xs font-medium text-gray-300">
                    <CheckCircle2 className="h-4 w-4 text-[#6cf8bb] flex-shrink-0" />
                    <span>Free Clarity Consultation (worth S$50)</span>
                  </div>
                  <div className="flex items-center space-x-2.5 text-xs font-medium text-gray-300">
                    <CheckCircle2 className="h-4 w-4 text-[#6cf8bb] flex-shrink-0" />
                    <span>Pre-requisite Hypnosis Assessment</span>
                  </div>
                  <div className="flex items-center space-x-2.5 text-xs font-medium text-gray-300">
                    <CheckCircle2 className="h-4 w-4 text-[#6cf8bb] flex-shrink-0" />
                    <span>Neural Audio Recording (lasts a lifetime)</span>
                  </div>
                </div>

                <button
                  id="process-book-pack-btn"
                  onClick={() => {
                    setActiveView(ActiveView.BOOKING);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="mt-8 w-full rounded-2xl bg-white text-gray-900 py-3.5 text-xs font-bold hover:bg-gray-50 active:scale-98 transition-all flex items-center justify-center space-x-1.5"
                >
                  <span>BOOK THE PACK</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            {/* Right steps timeline list */}
            <div className="lg:col-span-7 space-y-6">
              {t.process.steps.map((st: any, i: number) => (
                <motion.div
                  id={`process-step-${st.num}`}
                  key={st.num}
                  variants={itemVariants}
                  whileHover={{ x: 6 }}
                  className="flex gap-6 p-6 rounded-2xl border border-gray-100 hover:border-gray-200 bg-white shadow-xs hover:shadow-xs transition-all duration-200"
                >
                  <div className="h-12 w-12 rounded-xl bg-[#00288e]/6 text-[#00288e] flex items-center justify-center font-bold font-mono text-base flex-shrink-0">
                    {st.num}
                  </div>
                  <div className="space-y-1.5">
                    <h4 className="font-sans text-base font-bold text-gray-900">{st.title}</h4>
                    <p className="text-xs text-gray-500 leading-relaxed">
                      {st.desc}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>

          </div>

        </div>
      </section>

      {/* 4. CONVERSATION BANNER */}
      <section id="banner-sec" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-12">
        <div id="banner-bg-card" className="rounded-3xl bg-radial from-[#00288e] to-[#1e40af] p-8 md:p-12 text-white relative overflow-hidden shadow-2xl">
          <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:16px_16px]" />
          
          <div className="relative z-10 max-w-2xl space-y-4">
            <h3 className="font-sans text-2xl font-extrabold sm:text-3xl leading-tight">
              {t.cta.title}
            </h3>
            <p className="text-sm text-blue-100">
              {t.cta.subtitle}
            </p>
            <div className="pt-4 flex flex-wrap gap-4">
              <button
                id="banner-consultation-btn"
                onClick={() => {
                  setActiveView(ActiveView.BOOKING);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="rounded-full bg-[#6cf8bb] px-6 py-3.5 text-xs font-bold text-gray-950 hover:bg-[#6cf8bb]/90 transition-all flex items-center space-x-1.5"
              >
                <span>{t.cta.consultation}</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
              <button
                id="banner-whatsapp-btn"
                onClick={handleWhatsApp}
                className="rounded-full border border-white/20 bg-white/10 px-6 py-3.5 text-xs font-bold text-white hover:bg-white/18 transition-all flex items-center space-x-1.5"
              >
                <MessageCircle className="h-4 w-4" />
                <span>{t.cta.whatsapp}</span>
              </button>
            </div>
          </div>
        </div>
      </section>

    </motion.div>
  );
};
