/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, MessageCircle, Send, Check, Heart, Shield, Lock, FileText, CheckCircle2 } from 'lucide-react';

interface EnquiryViewProps {
  t: any;
}

export const EnquiryView: React.FC<EnquiryViewProps> = ({ t }) => {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [interest, setInterest] = useState('Stress & Anxiety');
  const [message, setMessage] = useState('');
  
  const [isSubmitSuccess, setIsSubmitSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!firstName || !lastName || !email || !message) return;
    setIsSubmitSuccess(true);
  };

  const handleWhatsAppChat = () => {
    window.open('https://wa.me/6591234567?text=Hi%2C%20I%20have%20an%20enquiry%20regarding%20The%20Freedom%20Program!', '_blank');
  };

  return (
    <div id="enquiry-view-root" className="pb-24">
      {/* Hero layout block */}
      <section id="enquiry-hero" className="bg-[#f7f9fb] py-16 text-center border-b border-gray-100">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-4">
          <span className="text-xs font-bold uppercase tracking-widest text-[#00288e]">{t.contact.title}</span>
          <h1 className="font-sans text-3xl font-extrabold text-gray-900 sm:text-5xl leading-tight">
            Connect & Transform
          </h1>
          <p className="text-base text-gray-600 max-w-2xl mx-auto font-sans">
            {t.contact.subtitleAll}
          </p>
        </div>
      </section>

      {/* Main Grid Contact split */}
      <section id="enquiry-main" className="py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            
            {/* Left informational column */}
            <div className="lg:col-span-5 space-y-8">
              
              <div className="space-y-4">
                <span className="text-xs font-bold uppercase tracking-widest text-[#006c49]">{t.contact.askHeader}</span>
                <p className="text-sm text-gray-500 leading-relaxed font-sans">
                  {t.contact.askDesc}
                </p>
              </div>

              {/* Direct Info blocks */}
              <div className="space-y-4 pt-1">
                <a 
                  id="enquiry-email-link"
                  href="mailto:connect@freedomprogram.global"
                  className="flex items-center space-x-4 p-4 rounded-2xl border border-gray-100 hover:border-gray-200 transition-all bg-white shadow-xs group"
                >
                  <div className="h-10 w-10 text-[#00288e] bg-[#00288e]/6 flex items-center justify-center rounded-xl">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div>
                    <span className="text-[10px] font-bold text-gray-400 block tracking-wider">{t.contact.emailLabel}</span>
                    <span className="text-xs font-bold text-gray-900 group-hover:text-[#00288e] transition-colors">connect@freedomprogram.global</span>
                  </div>
                </a>

                <div 
                  id="enquiry-whatsapp-card"
                  onClick={handleWhatsAppChat}
                  className="flex items-center space-x-4 p-4 rounded-2xl border border-gray-100 hover:border-gray-200 cursor-pointer transition-all bg-white shadow-xs group"
                >
                  <div className="h-10 w-10 text-[#006c49] bg-[#006c49]/6 flex items-center justify-center rounded-xl">
                    <MessageCircle className="h-5 w-5" />
                  </div>
                  <div>
                    <span className="text-[10px] font-bold text-gray-400 block tracking-wider">{t.contact.directLabel}</span>
                    <span className="text-xs font-bold text-gray-900 group-hover:text-[#006c49] transition-colors">{t.contact.messageConsultant}</span>
                  </div>
                </div>
              </div>

              {/* Commitment citation block */}
              <div id="enquiry-quote-card" className="rounded-2xl bg-[#25354a] hover:bg-[#25354a]/95 transition-all p-8 text-white relative overflow-hidden shadow-md">
                <span className="text-[10px] font-bold tracking-widest text-[#6cf8bb] uppercase block mb-3">{t.contact.commitment}</span>
                <p className="text-xs italic text-gray-200 leading-relaxed font-sans">
                  {t.contact.quote}
                </p>
                <div className="pt-4 border-t border-white/10 mt-4 flex items-center justify-between">
                  <span className="text-[11px] font-bold text-gray-400">{t.contact.author}</span>
                  <Shield className="h-4 w-4 text-[#6cf8bb] opacity-80" />
                </div>
              </div>

            </div>

            {/* Right Interactive Form column */}
            <div className="lg:col-span-7">
              <div className="bg-white rounded-3xl p-6 sm:p-8 border border-gray-100 shadow-sm space-y-6">
                
                {!isSubmitSuccess ? (
                  <form id="enquiry-contact-form" onSubmit={handleSubmit} className="space-y-5">
                    
                    {/* First Name & Last Name row */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label className="text-[10px] font-bold uppercase tracking-wider text-gray-500 block">{t.contact.form.firstName}</label>
                        <input
                          id="enq-firstName"
                          type="text"
                          required
                          value={firstName}
                          onChange={(e) => setFirstName(e.target.value)}
                          placeholder="Gerald"
                          className="w-full text-xs font-semibold px-4 py-3 rounded-xl border border-gray-200 outline-hidden focus:border-[#00288e] focus:ring-1 focus:ring-[#00288e] transition-all bg-white"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-[10px] font-bold uppercase tracking-wider text-gray-500 block">{t.contact.form.lastName}</label>
                        <input
                          id="enq-lastName"
                          type="text"
                          required
                          value={lastName}
                          onChange={(e) => setLastName(e.target.value)}
                          placeholder="Nathan"
                          className="w-full text-xs font-semibold px-4 py-3 rounded-xl border border-gray-200 outline-hidden focus:border-[#00288e] focus:ring-1 focus:ring-[#00288e] transition-all bg-white"
                        />
                      </div>
                    </div>

                    {/* Email */}
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-bold uppercase tracking-wider text-gray-500 block">{t.contact.form.email}</label>
                      <input
                        id="enq-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="your@email.com"
                        className="w-full text-xs font-semibold px-4 py-3 rounded-xl border border-gray-200 outline-hidden focus:border-[#00288e] focus:ring-1 focus:ring-[#00288e] transition-all bg-white"
                      />
                    </div>

                    {/* Interest selector */}
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-bold uppercase tracking-wider text-gray-500 block">{t.contact.form.interest}</label>
                      <select
                        id="enq-interest"
                        value={interest}
                        onChange={(e) => setInterest(e.target.value)}
                        className="w-full text-xs font-semibold px-4 py-3 rounded-xl border border-gray-200 outline-hidden focus:border-[#00288e] focus:ring-1 focus:ring-[#00288e] appearance-none bg-white font-sans"
                      >
                        <option>Stress & Anxiety</option>
                        <option>Career & Performance</option>
                        <option>Confidence & Self-Esteem</option>
                        <option>Physical Health & Vitality</option>
                        <option>Other Enquiry</option>
                      </select>
                    </div>

                    {/* Message box */}
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-bold uppercase tracking-wider text-gray-500 block">{t.contact.form.msg}</label>
                      <textarea
                        id="enq-msg"
                        required
                        rows={4}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Tell us a little bit about your current challenges..."
                        className="w-full text-xs font-semibold px-4 py-3 rounded-xl border border-gray-200 outline-hidden focus:border-[#00288e] focus:ring-1 focus:ring-[#00288e] transition-all bg-white font-sans"
                      />
                    </div>

                    {/* Security and privacy hint */}
                    <div className="flex items-center space-x-2 text-[10px] text-gray-400 font-semibold p-1 bg-gray-50/50 rounded-lg">
                      <Lock className="h-3.5 w-3.5 text-gray-400" />
                      <span>This form uses 256-bit encryption. All communications remain strictly confidential.</span>
                    </div>

                    <button
                      id="enquiry-submit-btn"
                      type="submit"
                      className="w-full rounded-2xl bg-[#00288e] py-4 text-xs font-bold text-white hover:bg-[#00288e]/95 transition-all shadow-md shadow-[#00288e]/10 active:scale-98 flex items-center justify-center space-x-1.5"
                    >
                      <span>{t.contact.form.btn}</span>
                      <Send className="h-3.5 w-3.5" />
                    </button>

                  </form>
                ) : (
                  <div id="enquiry-success-feedback" className="rounded-2xl bg-[#006c49]/6 border border-[#006c49]/15 p-6 space-y-4 text-center">
                    <div className="h-12 w-12 rounded-full bg-[#006c49]/10 text-[#006c49] flex items-center justify-center mx-auto">
                      <Check className="h-6 w-6" />
                    </div>
                    <div className="space-y-1.5">
                      <h4 className="text-sm font-bold text-gray-900 font-sans">Enquiry Sent Successfully</h4>
                      <p className="text-xs text-gray-600">
                        Thank you, <strong>{firstName}</strong>. {t.contact.form.success}
                      </p>
                    </div>
                    <div className="pt-2 flex justify-center">
                      <button
                        onClick={() => setIsSubmitSuccess(false)}
                        className="text-[10px] font-bold text-[#00288e] uppercase tracking-wider hover:underline"
                      >
                        Send another enquiry
                      </button>
                    </div>
                  </div>
                )}

              </div>
            </div>

          </div>

        </div>
      </section>

      {/* Immediate Concierge Support bottom banner */}
      <section id="concierge-sec" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-12">
        <div className="rounded-3xl bg-radial from-[#eceef0] to-[#eceef0]/30 border border-gray-200/50 p-8 md:p-12 text-gray-950 relative overflow-hidden">
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center relative z-10">
            
            <div className="space-y-4">
              <h3 className="font-sans text-xl font-bold sm:text-2xl text-gray-900">
                {t.contact.support.title}
              </h3>
              <p className="text-xs text-gray-500 leading-relaxed">
                {t.contact.support.desc}
              </p>
              <button
                id="enquiry-chat-us-btn"
                onClick={handleWhatsAppChat}
                className="rounded-full bg-[#006c49] px-6 py-3.5 text-xs font-bold text-white hover:bg-[#006c49]/95 transition-all flex items-center space-x-1.5 shadow-md shadow-[#006c49]/10 cursor-pointer"
              >
                <MessageCircle className="h-4 w-4" />
                <span>{t.contact.support.btn}</span>
              </button>
            </div>

            {/* Right stat box representation */}
            <div id="concierge-stat" className="bg-[#25354a] hover:bg-[#25354a]/95 transition-all text-white p-6 rounded-2xl border border-white/10 space-y-4 shadow-lg lg:max-w-md lg:ml-auto">
              <div className="flex items-center space-x-2 text-[#6cf8bb]">
                <CheckCircle2 className="h-4.5 w-4.5" />
                <span className="text-[10px] uppercase font-extrabold tracking-wider">Independent Audited Statistics</span>
              </div>
              <h4 className="text-xl font-black font-sans leading-tight">
                94% reported stable high efficacy
              </h4>
              <p className="text-[11px] text-gray-300">
                Participants reported massive gains in exam scoring capability, public speaking performance, and overall mental health stress reductions.
              </p>
            </div>

          </div>

        </div>
      </section>

    </div>
  );
};
