/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Sparkles, Facebook, Instagram, Twitter, ShieldCheck } from 'lucide-react';
import { ActiveView } from '../types';

interface FooterProps {
  setActiveView: (view: ActiveView) => void;
  t: any;
}

export const Footer: React.FC<FooterProps> = ({ setActiveView, t }) => {
  const handleNavClick = (view: ActiveView) => {
    setActiveView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer id="global-footer" className="bg-[#25354a] text-white border-t border-white/5 pt-16 pb-12">
      <div id="footer-container" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Upper Column split */}
        <div id="footer-columns" className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          {/* Logo & Description */}
          <div id="footer-col-desc" className="space-y-4">
            <div className="flex items-center space-x-2 cursor-pointer" onClick={() => handleNavClick(ActiveView.OFFERINGS)}>
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-white text-gray-900">
                <Sparkles className="h-4.5 w-4.5" />
              </div>
              <span className="font-sans text-md font-bold tracking-tight text-white">THE FREEDOM PROGRAM</span>
            </div>
            <p className="text-xs text-gray-300 leading-relaxed font-sans">
              Accelerated high-performance mental training combining modern coaching with RTT® methodologies.
            </p>
          </div>

          {/* Quick links */}
          <div id="footer-col-links" className="space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#6cf8bb]">Solutions</h4>
            <ul className="space-y-2.5 text-xs text-gray-300">
              <li>
                <button onClick={() => handleNavClick(ActiveView.OFFERINGS)} className="hover:text-white transition-colors cursor-pointer">
                  Teen Confidence Pathway
                </button>
              </li>
              <li>
                <button onClick={() => handleNavClick(ActiveView.OFFERINGS)} className="hover:text-white transition-colors cursor-pointer">
                  Adult Anxiety Release
                </button>
              </li>
              <li>
                <button onClick={() => handleNavClick(ActiveView.OFFERINGS)} className="hover:text-white transition-colors cursor-pointer">
                  Elite Corporate Focus Mode
                </button>
              </li>
            </ul>
          </div>

          {/* Navigation Links */}
          <div id="footer-col-nav" className="space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#6cf8bb]">Resources</h4>
            <ul className="space-y-2.5 text-xs text-gray-300">
              <li>
                <button onClick={() => handleNavClick(ActiveView.OFFERINGS)} className="hover:text-white transition-colors cursor-pointer">
                  {t.nav.offerings}
                </button>
              </li>
              <li>
                <button onClick={() => handleNavClick(ActiveView.RTT_SERVICES)} className="hover:text-white transition-colors cursor-pointer">
                  {t.nav.rttServices}
                </button>
              </li>
              <li>
                <button onClick={() => handleNavClick(ActiveView.BOOKING)} className="hover:text-white transition-colors cursor-pointer">
                  {t.nav.booking}
                </button>
              </li>
              <li>
                <button onClick={() => handleNavClick(ActiveView.ENQUIRY)} className="hover:text-white transition-colors cursor-pointer">
                  {t.nav.enquiry}
                </button>
              </li>
            </ul>
          </div>

          {/* Therapy compliance & Credentials */}
          <div id="footer-col-credentials" className="space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#6cf8bb]">Therapeutic Integrity</h4>
            <div className="flex items-start space-x-2 text-xs text-gray-300">
              <ShieldCheck className="h-5 w-5 text-emerald-400 mt-0.5 flex-shrink-0" />
              <p className="leading-snug">
                Our practitioners hold licensure from the International Association of Counselors and Therapists (IACT) and strictly abide by the professional code of ethics.
              </p>
            </div>
          </div>

        </div>

        {/* Essential Therapeutic Disclaimer */}
        <div id="footer-disclaimer" className="border-t border-white/5 pt-8 text-[10px] text-gray-400 font-medium space-y-2">
          <p className="leading-relaxed">
            <strong>Disclaimer:</strong> Rapid Transformational Therapy® (RTT®) is a complement to conventional medical treatment and professional mental healthcare. RTT® does not diagnose clinical conditions or claim to replace a personal physician. Results may vary and are dependent on individual engagement and continuous application of the neural audio loops.
          </p>
          <p className="leading-relaxed">
            All prices listed as S$ represent Singapore Dollars. Applicable taxes or regional consultation transaction adjustments will be specified during secure booking checkout segments.
          </p>
        </div>

        {/* Global footer end bar */}
        <div id="footer-bottom" className="border-t border-white/5 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-[10px] text-gray-400 font-sans">
            © {new Date().getFullYear()} The Freedom Program. All rights reserved.
          </p>
          
          {/* Social icons map */}
          <div className="flex space-x-4 text-gray-300">
            <a href="https://facebook.com" target="_blank" rel="noreferrer" className="hover:text-white">
              <Facebook className="h-4 w-4" />
            </a>
            <a href="https://instagram.com" target="_blank" rel="noreferrer" className="hover:text-white">
              <Instagram className="h-4 w-4" />
            </a>
            <a href="https://twitter.com" target="_blank" rel="noreferrer" className="hover:text-white">
              <Twitter className="h-4 w-4" />
            </a>
          </div>
        </div>

      </div>
    </footer>
  );
};
