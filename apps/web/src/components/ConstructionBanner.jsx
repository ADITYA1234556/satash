/**
 * Construction Banner Component
 * Displays a notice that the website is under construction, with a call-to-action to talk to the team
 */

import React from 'react';
import { AlertCircle, Phone } from 'lucide-react';
import { CONTACT_INFO } from '@/config/site.config.js';

const ConstructionBanner = () => {
  return (
    <div className="bg-yellow-100 border-b-2 border-yellow-400 px-4 py-3">
      <div className="container mx-auto flex flex-col items-center justify-center gap-y-2 text-center">
        <div className="flex items-center justify-center gap-3">
          <AlertCircle className="h-5 w-5 flex-shrink-0 text-yellow-800" aria-hidden="true" />
          <p className="text-sm font-semibold text-yellow-800">
            Website is under construction. Some features may be unavailable.
          </p>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-sm">
          <p className="font-medium text-yellow-900">
            Looking for care or support for someone close to you? Talk to our team:
          </p>
          <a
            href={`tel:${CONTACT_INFO.phone.replace(/\D/g, '')}`}
            className="inline-flex items-center gap-1.5 rounded-full bg-satash-blue-900 px-3 py-1 font-bold text-white transition hover:bg-satash-blue-700"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
            {CONTACT_INFO.phone}
          </a>
        </div>
      </div>
    </div>
  );
};

export default ConstructionBanner;
