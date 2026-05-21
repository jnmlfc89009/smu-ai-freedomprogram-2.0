/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Sparkles, Globe, Menu, X, ArrowUpRight } from 'lucide-react';
import { ActiveView, SupportedLanguage } from '../types';

interface TopNavBarProps {
  activeView: ActiveView;
  setActiveView: (view: ActiveView) => void;
  lang: SupportedLanguage;
  setLang: (lang: SupportedLanguage) => void;
  t: any;
}

export const TopNavBar: React.FC<TopNavBarProps> = ({
  activeView,
  setActiveView,
  lang,
  setLang,
  t,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [langDropdownOpen, setLangDropdownOpen] = useState(false);

  const navItems = [
    { id: ActiveView.OFFERINGS, name: t.nav.offerings },
    { id: ActiveView.RTT_SERVICES, name: t.nav.rttServices },
    { id: ActiveView.BOOKING, name: t.nav.booking },
    { id: ActiveView.ENQUIRY, name: t.nav.enquiry },
  ];

  const handleNavClick = (view: ActiveView) => {
    setActiveView(view);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const languages = [
    { code: SupportedLanguage.EN, label: 'EN (English)' },
    { code: SupportedLanguage.ZH, label: 'ZH (中文/简体)' },
    { code: SupportedLanguage.MS, label: 'MS (Melayu)' },
    { code: SupportedLanguage.TA, label: 'TA (தமிழ்)' },
  ];

  return (
    <header id="main-header" className="sticky top-0 z-50 w-full border-b border-gray-200/60 bg-white/80 backdrop-blur-md transition-all duration-300">
      <div id="header-container" className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        
        {/* Logo */}
        <div 
          id="logo-wrap" 
          className="flex cursor-pointer items-center space-x-2.5 transition-opacity hover:opacity-90"
          onClick={() => handleNavClick(ActiveView.OFFERINGS)}
        >
          <div id="logo-icon-box" className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#00288e] text-white shadow-sm shadow-[#00288e]/30">
            <Sparkles className="h-5 w-5" />
          </div>
          <span id="logo-text" className="font-sans text-lg font-bold tracking-tight text-[#00288e]">
            THE FREEDOM PROGRAM
          </span>
        </div>

        {/* Desktop Navigation */}
        <nav id="desktop-nav" className="hidden md:flex items-center space-x-1 lg:space-x-2">
          {navItems.map((item) => {
            const isActive = activeView === item.id;
            return (
              <button
                id={`nav-${item.id.toLowerCase()}`}
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`relative px-4 py-2 text-sm font-medium transition-all duration-200 rounded-full ${
                  isActive 
                    ? 'text-[#00288e] bg-[#00288e]/5 font-semibold' 
                    : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100/50'
                }`}
              >
                {item.name}
                {isActive && (
                  <span className="absolute bottom-1 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-[#00288e]" />
                )}
              </button>
            );
          })}
        </nav>

        {/* Right Actions */}
        <div id="header-actions" className="flex items-center space-x-4">
          
          {/* Language Selector */}
          <div id="lang-selector-wrap" className="relative">
            <button
              id="lang-btn"
              onClick={() => setLangDropdownOpen(!langDropdownOpen)}
              onBlur={() => setTimeout(() => setLangDropdownOpen(false), 200)}
              className="flex items-center space-x-1.5 rounded-lg border border-gray-200 bg-white px-3 py-1.5 text-xs font-semibold text-gray-700 shadow-xs hover:bg-gray-50 hover:border-gray-300 focus:outline-hidden"
            >
              <Globe className="h-4 w-4 text-gray-500" />
              <span>{lang}</span>
            </button>

            {langDropdownOpen && (
              <div id="lang-dropdown" className="absolute right-0 mt-2 w-36 origin-top-right rounded-xl border border-gray-100 bg-white p-1 shadow-lg ring-1 ring-black/5 animate-in fade-in slide-in-from-top-1">
                {languages.map((l) => (
                  <button
                    id={`lang-select-${l.code.toLowerCase()}`}
                    key={l.code}
                    onMouseDown={() => {
                      setLang(l.code);
                      setLangDropdownOpen(false);
                    }}
                    className={`flex w-full items-center px-3 py-2 text-left text-xs font-medium rounded-lg transition-colors ${
                      lang === l.code 
                        ? 'bg-[#00288e]/5 text-[#00288e]' 
                        : 'text-gray-700 hover:bg-gray-50'
                    }`}
                  >
                    {l.label}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* CTA Buttons */}
          <button
            id="header-cta-get-started"
            onClick={() => handleNavClick(ActiveView.BOOKING)}
            className="hidden sm:inline-flex items-center space-x-1 rounded-full bg-[#00288e] px-4 py-1.8 text-xs font-semibold text-white shadow-xs hover:bg-[#00288e]/95 active:scale-95 transition-all text-center"
          >
            <span>{t.nav.getStarted}</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </button>

          {/* Mobile Menu Toggle */}
          <button
            id="mobile-menu-toggle-btn"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="inline-flex md:hidden rounded-lg p-2 text-gray-600 hover:bg-gray-100 hover:text-gray-900 focus:outline-hidden"
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div id="mobile-drawer" className="md:hidden border-t border-gray-100 bg-white/95 backdrop-blur-md px-4 py-3 shadow-inner max-h-[85vh] overflow-y-auto animate-in slide-in-from-top-3">
          <div id="mobile-nav-stack" className="space-y-1 py-2">
            {navItems.map((item) => {
              const isActive = activeView === item.id;
              return (
                <button
                  id={`mobile-nav-${item.id.toLowerCase()}`}
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`flex w-full items-center px-4 py-3 text-base font-medium rounded-xl transition-all ${
                    isActive 
                      ? 'bg-[#00288e]/5 text-[#00288e] font-bold' 
                      : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                  }`}
                >
                  {item.name}
                </button>
              );
            })}
            <div id="mobile-cta-box" className="pt-4 border-t border-gray-100 mt-2">
              <button
                id="mobile-drawer-cta"
                onClick={() => handleNavClick(ActiveView.BOOKING)}
                className="flex w-full items-center justify-center space-x-1.5 rounded-xl bg-[#00288e] py-3 text-sm font-semibold text-white shadow-md shadow-[#00288e]/10 hover:bg-[#00288e]/95"
              >
                <span>{t.nav.getStarted}</span>
                <ArrowUpRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
