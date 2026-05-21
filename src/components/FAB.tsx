/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { MessageCircle, PhoneCall } from 'lucide-react';
import { ActiveView } from '../types';

interface FABProps {
  setActiveView: (view: ActiveView) => void;
}

export const FAB: React.FC<FABProps> = ({ setActiveView }) => {
  const handleWhatsApp = () => {
    window.open('https://wa.me/6591234567?text=Hi%2C%20I%20have%20an%20enquiry%20regarding%20The%20Freedom%20Program!', '_blank');
  };

  const handleConsultation = () => {
    setActiveView(ActiveView.BOOKING);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div id="float-action-bar" className="fixed bottom-6 right-6 z-40 flex flex-col space-y-3 items-end">
      
      {/* Consultation Fast Toggle */}
      <button
        id="fab-consultation"
        onClick={handleConsultation}
        className="group flex items-center space-x-2 bg-[#00288e] text-white px-4 py-2.5 rounded-full shadow-lg hover:bg-[#00288e]/95 active:scale-95 transition-all text-xs font-bold"
      >
        <PhoneCall className="h-4 w-4" />
        <span className="max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-300 ease-out whitespace-nowrap">
          Book Consultation
        </span>
      </button>

      {/* WhatsApp Chat Bubble */}
      <button
        id="fab-whatsapp"
        onClick={handleWhatsApp}
        className="flex items-center justify-center bg-[#25d366] text-white h-12 w-12 rounded-full shadow-lg hover:bg-[#25d366]/90 active:scale-95 transition-all focus:outline-hidden"
      >
        <MessageCircle className="h-6 w-6" />
      </button>

    </div>
  );
};
