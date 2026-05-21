/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ChevronLeft, 
  ChevronRight, 
  Clock, 
  Sparkles, 
  CheckCircle2, 
  Calendar as CalendarIcon, 
  User, 
  Mail, 
  Compass, 
  Check, 
  AlertCircle,
  MessageSquare
} from 'lucide-react';

interface BookingViewProps {
  t: any;
}

export const BookingView: React.FC<BookingViewProps> = ({ t }) => {
  // Booking view modes: 'session' | 'discovery'
  const [bookingMode, setBookingMode] = useState<'session' | 'discovery'>('session');
  
  // Package selection state
  const [selectedPackage, setSelectedPackage] = useState<string>('starter'); // 'standard' | 'starter' | 'transformation'
  
  // Calendar scheduling states
  const [currentDate, setCurrentDate] = useState<Date>(new Date(2024, 10, 1)); // Nov 2024 (Image reference: November 2024)
  const [selectedDay, setSelectedDay] = useState<number>(4); // Default to Nov 4
  const [selectedTime, setSelectedTime] = useState<string>('09:00 AM');
  const [isScheduled, setIsScheduled] = useState<boolean>(false);
  const [scheduleDetails, setScheduleDetails] = useState<any>(null);

  // Discovery Call Form state
  const [discName, setDiscName] = useState('');
  const [discEmail, setDiscEmail] = useState('');
  const [discFocus, setDiscFocus] = useState('Stress & Anxiety');
  const [isFormSubmitted, setIsFormSubmitted] = useState(false);
  const [focusedInput, setFocusedInput] = useState<string | null>(null);

  const packages = [
    {
      id: 'standard',
      tag: '21-DAY FOCUSED',
      title: 'Standard Session',
      price: 'S$400',
      period: 'programme',
      desc: 'Perfect for addressing a singular issue like exam panic or specific public performance blocks.',
      features: [
        'One RTT session (75-90 mins)',
        'Personalised transformation recording',
        'Check-in call after 10-15 days',
        'Email support for 21 days',
      ],
      btn: 'Select Session',
    },
    {
      id: 'starter',
      tag: '30-DAY FOUNDATIONAL',
      title: 'Starter Package',
      price: 'S$600',
      period: 'programme',
      popular: true,
      desc: 'Our most popular pathway. Recommended for building core resilience, confidence and emotional control.',
      features: [
        'One RTT session (75-90 mins)',
        'Personalised transformation recording',
        'Check-in call after 10-15 days',
        'One follow-up session (45 mins)',
        'Extended progress review (21 days)',
        'Full WhatsApp Support (30 days)',
      ],
      btn: 'Start Today',
    },
    {
      id: 'transformation',
      tag: '90-DAY COMPREHENSIVE',
      title: 'Transformation',
      price: 'S$1,080',
      period: 'journey',
      desc: 'Designed for deep healing of complex issues, trauma recovery, or achieving lasting executive peak state.',
      features: [
        'Three full RTT sessions',
        'Three personalised recordings',
        'Bi-weekly coaching integrations',
        'Full support over 90 days',
        'Progress metrics reporting',
        'Priority booking access',
      ],
      btn: 'Commit to Change',
    },
  ];

  const timeSlots = [
    { time: '09:00 AM', available: true },
    { time: '11:30 AM', available: true },
    { time: '02:00 PM', available: true },
    { time: '04:30 PM', available: true },
  ];

  // Helper calendar calculations
  const daysInNov = 30;
  const startOffset = 5; // Nov 1st 2024 was a Friday (offset 5 days if Sunday is start)
  
  const handleDaySelect = (d: number) => {
    setSelectedDay(d);
    setIsScheduled(false);
  };

  const handleSelectPackage = (id: string) => {
    setSelectedPackage(id);
    const el = document.getElementById('scheduler-section');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleConfirmBooking = () => {
    const pkg = packages.find(p => p.id === selectedPackage);
    setScheduleDetails({
      packageName: pkg?.title || 'Standard Session',
      price: pkg?.price || 'S$400',
      date: `Monday, Nov ${selectedDay}, 2024`,
      time: selectedTime,
    });
    setIsScheduled(true);
  };

  const handleDiscoverySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!discName || !discEmail) return;
    setIsFormSubmitted(true);
  };

  const nextMonth = () => {
    // Keep locked in Nov 2024 for pristine mockup, or toggle
    const current = new Date(currentDate);
    current.setMonth(current.getMonth() + 1);
    setCurrentDate(current);
  };

  const prevMonth = () => {
    const current = new Date(currentDate);
    current.setMonth(current.getMonth() - 1);
    setCurrentDate(current);
  };

  return (
    <div id="booking-view-root" className="pb-24">
      {/* Hero Header Banner */}
      <section id="booking-hero" className="bg-[#f7f9fb] py-16 text-center border-b border-gray-100">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-4">
          <span className="text-xs font-bold uppercase tracking-widest text-[#00288e]">{t.booking.empower}</span>
          <h1 className="font-sans text-3xl font-extrabold text-gray-900 sm:text-5xl leading-tight">
            Schedule Your Path to Freedom
          </h1>
          <p className="text-base text-gray-600 max-w-2xl mx-auto">
            {t.booking.choose}
          </p>

          {/* Toggle Button */}
          <div className="pt-6 flex justify-center">
            <div className="inline-flex rounded-full bg-gray-200/60 p-1 border border-gray-200">
              <button
                id="toggle-btn-session"
                onClick={() => setBookingMode('session')}
                className={`rounded-full px-5 py-2 text-xs font-bold transition-all ${
                  bookingMode === 'session' 
                    ? 'bg-[#00288e] text-white shadow-xs' 
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                Book a Session
              </button>
              <button
                id="toggle-btn-discovery"
                onClick={() => {
                  setBookingMode('discovery');
                  setTimeout(() => {
                    document.getElementById('discovery-section')?.scrollIntoView({ behavior: 'smooth' });
                  }, 100);
                }}
                className={`rounded-full px-5 py-2 text-xs font-bold transition-all ${
                  bookingMode === 'discovery' ? 'bg-[#00288e] text-white shadow-xs' : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                Free Consultation
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing packages grid */}
      <section id="packages-sec" className="py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
            {packages.map((pkg) => {
              const isActive = selectedPackage === pkg.id;
              return (
                <div
                  id={`pkg-card-${pkg.id}`}
                  key={pkg.id}
                  className={`relative rounded-3xl p-8 flex flex-col justify-between transition-all duration-350 border-2 ${
                    isActive 
                      ? 'border-[#00288e] bg-white shadow-xl shadow-blue-900/5' 
                      : 'border-gray-100 bg-white shadow-xs hover:border-gray-200'
                  }`}
                >
                  {pkg.popular && (
                    <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 rounded-full bg-orange-500 text-white px-4 py-1 text-[10px] font-bold uppercase tracking-wider">
                      Most Popular
                    </span>
                  )}

                  <div className="space-y-6">
                    <div className="space-y-1">
                      <span className="text-[10px] font-extrabold tracking-widest text-[#006c49] block">{pkg.tag}</span>
                      <h3 className="font-sans text-xl font-bold text-gray-900">{pkg.title}</h3>
                    </div>

                    <div className="flex items-baseline space-x-1.5 border-b border-gray-100 pb-5">
                      <span className="text-3xl font-black font-sans text-gray-950">{pkg.price}</span>
                      <span className="text-xs text-gray-500">/ {pkg.period}</span>
                    </div>

                    <p className="text-xs text-gray-500 leading-relaxed font-sans">{pkg.desc}</p>

                    <ul className="space-y-3 pt-2">
                      {pkg.features.map((feature, i) => (
                        <li key={i} className="flex items-start space-x-2.5 text-xs font-semibold text-gray-600 leading-normal">
                          <CheckCircle2 className="h-4.5 w-4.5 text-[#006c49] flex-shrink-0 mt-0.5" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    id={`pkg-select-btn-${pkg.id}`}
                    onClick={() => handleSelectPackage(pkg.id)}
                    className={`mt-8 w-full rounded-2xl py-3.5 text-xs font-bold transition-all ${
                      isActive 
                        ? 'bg-[#00288e] text-white shadow-md shadow-[#00288e]/10 hover:bg-[#00288e]/95' 
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    {pkg.btn}
                  </button>
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* Interactive Scheduler Section */}
      <section id="scheduler-section" className="py-20 bg-gray-50 border-y border-gray-100">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          
          <div className="max-w-3xl mb-12 space-y-2">
            <span className="text-xs font-bold uppercase tracking-widest text-[#00288e]">{t.booking.sessionsTitle}</span>
            <p className="text-xs text-gray-500">
              {t.booking.sessionsSubtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start bg-white rounded-3xl p-6 sm:p-8 border border-gray-100 shadow-sm">
            
            {/* Left Calendar Grid */}
            <div className="lg:col-span-7 space-y-6">
              
              {/* Calendar control header */}
              <div className="flex items-center justify-between">
                <span className="text-sm font-bold text-gray-900 font-sans">
                  November 2024
                </span>
                <div className="flex space-x-1">
                  <button onClick={prevMonth} className="h-8 w-8 rounded-lg border border-gray-200 flex items-center justify-center hover:bg-gray-50 text-gray-600">
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button onClick={nextMonth} className="h-8 w-8 rounded-lg border border-gray-200 flex items-center justify-center hover:bg-gray-50 text-gray-600">
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* Day column headers */}
              <div className="grid grid-cols-7 gap-1 text-center font-mono text-[10px] uppercase font-bold text-gray-400">
                <span>Sun</span>
                <span>Mon</span>
                <span>Tue</span>
                <span>Wed</span>
                <span>Thu</span>
                <span>Fri</span>
                <span>Sat</span>
              </div>

              {/* Days grid cells */}
              <div className="grid grid-cols-7 gap-1.5">
                {/* Empty Offset cells */}
                {Array.from({ length: startOffset }).map((_, i) => (
                  <div key={`offset-${i}`} className="aspect-square" />
                ))}
                
                {/* Real Days */}
                {Array.from({ length: daysInNov }).map((_, i) => {
                  const dayNum = i + 1;
                  const isToday = dayNum === 4; // Use 4 as active highlight matching Nov 4 image
                  const isSelected = selectedDay === dayNum;
                  return (
                    <button
                      id={`day-cell-${dayNum}`}
                      key={`day-${dayNum}`}
                      onClick={() => handleDaySelect(dayNum)}
                      className={`aspect-square rounded-xl flex items-center justify-center text-xs font-semibold transition-all relative ${
                        isSelected 
                          ? 'bg-[#00288e] text-white font-bold scale-105 shadow-md shadow-[#00288e]/20' 
                          : isToday 
                            ? 'bg-blue-50 text-[#00288e] border border-[#00288e]/20'
                            : 'text-gray-700 hover:bg-gray-100'
                      }`}
                    >
                      <span>{dayNum}</span>
                      {dayNum % 3 === 0 && !isSelected && (
                        <span className="absolute bottom-1 h-1 w-1 rounded-full bg-[#006c49]" />
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Legend indicators */}
              <div className="flex items-center space-x-6 text-[10px] text-gray-400 font-semibold pt-4 border-t border-gray-100">
                <div className="flex items-center space-x-1.5">
                  <span className="h-2 w-2 rounded-full bg-[#00288e]" />
                  <span>Selected</span>
                </div>
                <div className="flex items-center space-x-1.5">
                  <span className="h-2 w-2 rounded-full bg-[#006c49]" />
                  <span>Available slots</span>
                </div>
              </div>

            </div>

            {/* Right Times list */}
            <div className="lg:col-span-5 space-y-6 lg:border-l lg:border-gray-100 lg:pl-8">
              
              <div className="space-y-1">
                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">{t.booking.selectedDate}</span>
                <h4 className="text-sm font-bold text-gray-900 font-sans">
                  Monday, Nov {selectedDay}, 2024
                </h4>
              </div>

              <div className="space-y-2.5">
                {timeSlots.map((slot) => {
                  const isSelTime = selectedTime === slot.time;
                  return (
                    <button
                      id={`time-slot-${slot.time.replace(':', '').replace(' ', '')}`}
                      key={slot.time}
                      onClick={() => {
                        setSelectedTime(slot.time);
                        setIsScheduled(false);
                      }}
                      className={`w-full flex items-center justify-between p-3.5 rounded-xl border transition-all text-xs font-bold leading-none ${
                        isSelTime 
                          ? 'border-[#00288e] bg-[#00288e]/4 text-[#00288e]' 
                          : 'border-gray-200 text-gray-700 hover:border-gray-300'
                      }`}
                    >
                      <span className="flex items-center space-x-2">
                        <Clock className="h-4 w-4 opacity-75" />
                        <span>{slot.time}</span>
                      </span>
                      {isSelTime && (
                        <span className="rounded-full bg-[#00288e] p-0.5 text-white">
                          <Check className="h-3 w-3" />
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>

              <button
                id="booking-confirm-btn"
                onClick={handleConfirmBooking}
                disabled={!selectedTime}
                className="w-full rounded-2xl bg-[#00288e] py-4 text-xs font-bold text-white hover:bg-[#00288e]/95 transition-all shadow-md shadow-[#00288e]/10 active:scale-98 disabled:opacity-50"
              >
                {t.booking.confirmSelect}
              </button>

              {/* Status Banner */}
              <AnimatePresence>
                {isScheduled && (
                  <motion.div
                    id="schedule-success-banner"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="rounded-2xl bg-[#006c49]/6 border border-[#006c49]/15 p-4 space-y-2 text-left"
                  >
                    <div className="flex items-center space-x-2 text-[#006c49]">
                      <CheckCircle2 className="h-4.5 w-4.5" />
                      <span className="text-xs font-bold">Session Provisionally Booked!</span>
                    </div>
                    <div className="text-[11px] text-gray-600 space-y-1 font-sans">
                      <p>Program: <strong className="text-gray-900">{scheduleDetails?.packageName}</strong> ({scheduleDetails?.price})</p>
                      <p>TimeSlot: <strong className="text-gray-900">{scheduleDetails?.date} at {scheduleDetails?.time}</strong></p>
                      <p className="pt-1 text-[10px] text-gray-400 italic font-medium">✨ Please make sure to fill out the Discovery Form below to complete onboarding details.</p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

            </div>

          </div>

        </div>
      </section>

      {/* Discovery Free Call Form Section */}
      <section id="discovery-section" className="py-20 bg-white">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Column - Geraldine Image */}
            <div className="lg:col-span-5 space-y-6">
              <div className="relative w-full aspect-[4/5] rounded-3xl overflow-hidden shadow-lg bg-gray-100 max-w-sm mx-auto">
                <img
                  src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=600"
                  alt="Geraldine Nathan Lead Practitioner sitting with friendly expression"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="text-center max-w-xs mx-auto space-y-1">
                <p className="text-xs font-bold italic text-gray-600 leading-normal font-serif">
                  "The power to break free is within you. RTT turns that 'what if' into reality."
                </p>
                <span className="text-[10px] text-gray-400 font-bold block">— GERALDINE NATHAN, LEAD PRACTITIONER</span>
              </div>
            </div>

            {/* Right Column - Form */}
            <div className="lg:col-span-7 space-y-6">
              
              <div className="space-y-2">
                <h3 className="font-sans text-2xl font-extrabold text-gray-900 leading-tight">
                  {t.booking.discoveryTitle}
                </h3>
                <p className="text-xs text-gray-500 leading-relaxed font-sans">
                  {t.booking.discoverySubtitle}
                </p>
              </div>

              {!isFormSubmitted ? (
                <form id="discovery-form" onSubmit={handleDiscoverySubmit} className="space-y-5">
                  
                  {/* Name field */}
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold uppercase tracking-wider text-gray-500 block">
                      {t.booking.fields.name} *
                    </label>
                    <div className="relative">
                      <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 text-gray-400 pointer-events-none">
                        <User className="h-4 w-4" />
                      </span>
                      <input
                        id="disc-input-name"
                        type="text"
                        required
                        value={discName}
                        onChange={(e) => setDiscName(e.target.value)}
                        placeholder={t.booking.fields.namePlace}
                        className="w-full text-xs font-semibold pl-10 pr-4 py-3 rounded-xl border border-gray-200 outline-hidden focus:border-[#00288e] focus:ring-1 focus:ring-[#00288e] transition-all bg-white"
                      />
                    </div>
                  </div>

                  {/* Email field */}
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold uppercase tracking-wider text-gray-500 block">
                      {t.booking.fields.email} *
                    </label>
                    <div className="relative">
                      <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 text-gray-400 pointer-events-none">
                        <Mail className="h-4 w-4" />
                      </span>
                      <input
                        id="disc-input-email"
                        type="email"
                        required
                        value={discEmail}
                        onChange={(e) => setDiscEmail(e.target.value)}
                        placeholder={t.booking.fields.emailPlace}
                        className="w-full text-xs font-semibold pl-10 pr-4 py-3 rounded-xl border border-gray-200 outline-hidden focus:border-[#00288e] focus:ring-1 focus:ring-[#00288e] transition-all bg-white"
                      />
                    </div>
                  </div>

                  {/* Focus Selection */}
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold uppercase tracking-wider text-gray-500 block">
                      {t.booking.fields.focus}
                    </label>
                    <div className="relative">
                      <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 text-gray-400 pointer-events-none">
                        <Compass className="h-4 w-4" />
                      </span>
                      <select
                        id="disc-select-focus"
                        value={discFocus}
                        onChange={(e) => setDiscFocus(e.target.value)}
                        className="w-full text-xs font-semibold pl-10 pr-4 py-3 rounded-xl border border-gray-200 outline-hidden focus:border-[#00288e] focus:ring-1 focus:ring-[#00288e] appearance-none bg-white font-sans"
                      >
                        <option>Stress & Anxiety</option>
                        <option>Career & Performance</option>
                        <option>Confidence & Self-Esteem</option>
                        <option>Physical Health & Vitality</option>
                      </select>
                    </div>
                  </div>

                  <button
                    id="discovery-submit-btn"
                    type="submit"
                    className="w-full rounded-2xl bg-[#00288e] py-4 text-xs font-bold text-white hover:bg-[#00288e]/95 transition-all shadow-md shadow-[#00288e]/10 active:scale-98"
                  >
                    {t.booking.fields.btn}
                  </button>

                </form>
              ) : (
                <div id="discovery-success-card" className="rounded-2xl bg-[#006c49]/6 border border-[#006c49]/15 p-6 space-y-4 text-center">
                  <div className="h-12 w-12 rounded-full bg-[#006c49]/10 text-[#006c49] flex items-center justify-center mx-auto">
                    <Check className="h-6 w-6" />
                  </div>
                  <div className="space-y-1">
                    <h4 className="text-sm font-bold text-gray-900 font-sans">Request Successfully Received</h4>
                    <p className="text-xs text-gray-500">
                      Hi <strong>{discName}</strong>, Geraldine will call you at <strong>{discEmail}</strong> to discuss your goals for {discFocus}.
                    </p>
                  </div>
                  <p className="text-[10px] text-gray-400 italic">Expected response: within 12 hours</p>
                </div>
              )}

            </div>

          </div>

        </div>
      </section>

      {/* Testimonials block */}
      <section id="results-testimonials" className="py-20 bg-gray-50 border-t border-gray-100">
        <div id="results-testimonials-container" className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          
          <div className="max-w-3xl text-center mx-auto mb-16 space-y-2">
            <span className="text-xs font-bold uppercase tracking-widest text-[#006c49]">{t.results.title}</span>
            <h2 className="font-sans text-2xl font-bold text-gray-900">{t.results.subtitle}</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            
            {/* Testimonial 1: RJ */}
            <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-xs flex flex-col justify-between">
              <p className="text-xs italic text-gray-600 leading-relaxed font-sans">
                "The panic attacks stopped, I felt calmer, and was able to reduce my medication. Gerri understood exactly what I needed."
              </p>
              <div className="mt-4 pt-4 border-t border-gray-50 flex items-center justify-between">
                <div>
                  <span className="text-xs font-bold text-gray-900 block">— RJ</span>
                  <span className="text-[9px] font-bold text-gray-400 uppercase tracking-widest">3 SESSIONS</span>
                </div>
                <div className="flex text-amber-400">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <span key={i} className="text-sm font-sans">★</span>
                  ))}
                </div>
              </div>
            </div>

            {/* Testimonial 2: Michelle */}
            <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-xs flex flex-col justify-between">
              <p className="text-xs italic text-gray-600 leading-relaxed font-sans">
                "Professional, pragmatic and caring. Geraldine's method is intuitive and easy to apply. It helped me reframe my thoughts."
              </p>
              <div className="mt-4 pt-4 border-t border-gray-50 flex items-center justify-between">
                <div>
                  <span className="text-xs font-bold text-gray-900 block">— MICHELLE</span>
                  <span className="text-[9px] font-bold text-gray-400 uppercase tracking-widest">1 SESSION</span>
                </div>
                <div className="flex text-amber-400">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <span key={i} className="text-sm font-sans">★</span>
                  ))}
                </div>
              </div>
            </div>

          </div>

        </div>
      </section>

    </div>
  );
};
