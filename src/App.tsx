/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ActiveView, SupportedLanguage } from './types';
import { translations } from './translations';
import { TopNavBar } from './components/TopNavBar';
import { OfferingsView } from './components/OfferingsView';
import { RTTServicesView } from './components/RTTServicesView';
import { BookingView } from './components/BookingView';
import { EnquiryView } from './components/EnquiryView';
import { Footer } from './components/Footer';
import { FAB } from './components/FAB';

export default function App() {
  const [activeView, setActiveView] = useState<ActiveView>(ActiveView.OFFERINGS);
  const [lang, setLang] = useState<SupportedLanguage>(SupportedLanguage.EN);

  // Retrieve translation file
  const t = translations[lang] || translations[SupportedLanguage.EN];

  // Auto scroll to top on view changes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [activeView]);

  return (
    <div id="app-wrapper" className="min-h-screen flex flex-col bg-[#f7f9fb] text-[#191c1e] selection:bg-[#00288e]/10 selection:text-[#00288e]">
      
      {/* Universal Floating Navigation Header */}
      <TopNavBar
        activeView={activeView}
        setActiveView={setActiveView}
        lang={lang}
        setLang={setLang}
        t={t}
      />

      {/* Main Dynamically Managed View Content container */}
      <main id="app-main-content" className="flex-grow">
        <AnimatePresence mode="wait">
          {activeView === ActiveView.OFFERINGS && (
            <motion.div
              key="offerings-panel"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.35, ease: 'easeInOut' }}
            >
              <OfferingsView setActiveView={setActiveView} t={t} />
            </motion.div>
          )}

          {activeView === ActiveView.RTT_SERVICES && (
            <motion.div
              key="rtt-panel"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.35, ease: 'easeInOut' }}
            >
              <RTTServicesView setActiveView={setActiveView} t={t} />
            </motion.div>
          )}

          {activeView === ActiveView.BOOKING && (
            <motion.div
              key="booking-panel"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.35, ease: 'easeInOut' }}
            >
              <BookingView t={t} />
            </motion.div>
          )}

          {activeView === ActiveView.ENQUIRY && (
            <motion.div
              key="enquiry-panel"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.35, ease: 'easeInOut' }}
            >
              <EnquiryView t={t} />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Footer */}
      <Footer setActiveView={setActiveView} t={t} />

      {/* Float overlay utilities */}
      <FAB setActiveView={setActiveView} />

    </div>
  );
}
