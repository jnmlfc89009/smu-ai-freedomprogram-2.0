/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export enum ActiveView {
  OFFERINGS = 'OFFERINGS',
  RTT_SERVICES = 'RTT_SERVICES',
  BOOKING = 'BOOKING',
  ENQUIRY = 'ENQUIRY',
}

export enum SupportedLanguage {
  EN = 'EN',
  ZH = 'ZH',
  MS = 'MS',
  TA = 'TA',
}

export interface ServiceSpecialization {
  id: string;
  title: string;
  points: string[];
}

export interface Review {
  id: string;
  text: string;
  author: string;
  stars: number;
}

export interface TimeSlot {
  time: string;
  available: boolean;
}

export interface PricingPlan {
  id: string;
  title: string;
  price: string;
  description: string;
  features: string[];
  buttonText: string;
}

export interface ProcessStep {
  id: string;
  number: string;
  title: string;
  description: string;
}
